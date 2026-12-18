const crypto = require('crypto');
const fs = require('fs');

const SESSION_COOKIE = 'fe_session';
const SESSION_TTL_SECONDS = 60 * 60 * 2; // 2 hours
const DEMO_SESSION_TTL_SECONDS = 60 * 60 * 24 * 365; // Non-expiring (1 year) for demo logins
const CHALLENGE_TTL_SECONDS = 60 * 5; // 5 minutes
const EPHEMERAL_SECRET_PATH = '/tmp/.fe_hmac_key';

function resolveSigningSecret() {
    if (process.env.SESSION_SECRET && process.env.SESSION_SECRET.length >= 16) {
        return process.env.SESSION_SECRET;
    }
    if (globalThis.__feRuntimeHmacSecret) {
        return globalThis.__feRuntimeHmacSecret;
    }
    try {
        if (fs.existsSync(EPHEMERAL_SECRET_PATH)) {
            const existing = fs.readFileSync(EPHEMERAL_SECRET_PATH, 'utf8').trim();
            if (existing.length >= 32) {
                globalThis.__feRuntimeHmacSecret = existing;
                return existing;
            }
        }
    } catch {
        // Ignore read error and generate new ephemeral secret
    }
    const generated = crypto.randomBytes(32).toString('hex');
    globalThis.__feRuntimeHmacSecret = generated;
    try {
        fs.writeFileSync(EPHEMERAL_SECRET_PATH, generated, { encoding: 'utf8', mode: 0o600 });
    } catch {
        // Ignore non-writable filesystem edge cases
    }
    return generated;
}

if (!globalThis.__feRevokedJtis) {
    globalThis.__feRevokedJtis = new Map();
}
if (!globalThis.__feChallengeFailures) {
    globalThis.__feChallengeFailures = new Map();
}

function base64UrlEncode(input) {
    return Buffer.from(input).toString('base64url');
}

function base64UrlDecode(input) {
    return Buffer.from(input, 'base64url').toString('utf8');
}

function hashPasswordScrypt(password, salt) {
    return crypto.scryptSync(String(password), String(salt), 32).toString('hex');
}

function verifyPasswordScrypt(password, salt, expectedHex) {
    if (!password || !salt || !expectedHex) return false;
    const actual = crypto.scryptSync(String(password), String(salt), 32);
    const expected = Buffer.from(expectedHex, 'hex');
    if (actual.length !== expected.length) return false;
    return crypto.timingSafeEqual(actual, expected);
}

function signToken(payload, ttlSeconds = SESSION_TTL_SECONDS) {
    const secret = resolveSigningSecret();
    const now = Math.floor(Date.now() / 1000);
    const fullPayload = {
        ...payload,
        jti: payload.jti || crypto.randomBytes(16).toString('hex'),
        iat: now,
        exp: now + ttlSeconds
    };
    const body = base64UrlEncode(JSON.stringify(fullPayload));
    const sig = crypto.createHmac('sha256', secret).update(body).digest('base64url');
    return `${body}.${sig}`;
}

function verifyToken(token) {
    if (!token || typeof token !== 'string' || !token.includes('.')) return null;
    const parts = token.split('.');
    if (parts.length !== 2) return null;
    const [body, sig] = parts;
    const secret = resolveSigningSecret();
    const expectedSig = crypto.createHmac('sha256', secret).update(body).digest('base64url');
    const sigBuf = Buffer.from(sig);
    const expBuf = Buffer.from(expectedSig);
    if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
        return null;
    }
    try {
        const decoded = JSON.parse(base64UrlDecode(body));
        const now = Math.floor(Date.now() / 1000);
        if (!decoded.exp || decoded.exp < now) return null;
        if (decoded.jti && isJtiRevoked(decoded.jti)) return null;
        return decoded;
    } catch {
        return null;
    }
}

function revokeJti(jti, exp) {
    if (!jti) return;
    const now = Math.floor(Date.now() / 1000);
    for (const [key, expiresAt] of globalThis.__feRevokedJtis.entries()) {
        if (expiresAt < now) globalThis.__feRevokedJtis.delete(key);
    }
    globalThis.__feRevokedJtis.set(jti, exp || now + SESSION_TTL_SECONDS);
}

function isJtiRevoked(jti) {
    const exp = globalThis.__feRevokedJtis.get(jti);
    if (!exp) return false;
    if (exp < Math.floor(Date.now() / 1000)) {
        globalThis.__feRevokedJtis.delete(jti);
        return false;
    }
    return true;
}

function recordChallengeFailure(jti, exp, maxAttempts = 5) {
    if (!jti) return { revoked: true, attempts: maxAttempts };
    const now = Math.floor(Date.now() / 1000);
    for (const [k, v] of globalThis.__feChallengeFailures.entries()) {
        if (v.exp < now) globalThis.__feChallengeFailures.delete(k);
    }
    const entry = globalThis.__feChallengeFailures.get(jti) || { count: 0, exp: exp || now + CHALLENGE_TTL_SECONDS };
    entry.count += 1;
    globalThis.__feChallengeFailures.set(jti, entry);
    if (entry.count >= maxAttempts) {
        revokeJti(jti, entry.exp);
        globalThis.__feChallengeFailures.delete(jti);
        return { revoked: true, attempts: entry.count };
    }
    return { revoked: false, attempts: entry.count };
}

function parseCookies(req) {
    const header = req.headers && req.headers.cookie;
    const out = {};
    if (!header) return out;
    header.split(';').forEach(part => {
        const idx = part.indexOf('=');
        if (idx > 0) {
            const k = part.slice(0, idx).trim();
            const v = decodeURIComponent(part.slice(idx + 1).trim());
            out[k] = v;
        }
    });
    return out;
}

function isHttpsRequest(req) {
    const proto = req.headers && (req.headers['x-forwarded-proto'] || req.headers['x-forwarded-protocol']);
    if (proto) return String(proto).toLowerCase().includes('https');
    const host = (req.headers && req.headers.host) || '';
    return !host.startsWith('localhost') && !host.startsWith('127.0.0.1');
}

function setSessionCookie(res, token, req, maxAgeSeconds = SESSION_TTL_SECONDS) {
    const secureAttr = isHttpsRequest(req) ? '; Secure' : '';
    res.setHeader(
        'Set-Cookie',
        `${SESSION_COOKIE}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAgeSeconds}${secureAttr}`
    );
}

function clearSessionCookie(res, req) {
    const secureAttr = isHttpsRequest(req) ? '; Secure' : '';
    res.setHeader(
        'Set-Cookie',
        `${SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secureAttr}`
    );
}

function getSessionFromRequest(req) {
    const cookies = parseCookies(req);
    const token = cookies[SESSION_COOKIE];
    const session = verifyToken(token);
    if (!session || session.type !== 'session') return null;
    return session;
}

function getClientIp(req) {
    const xff = req.headers && req.headers['x-forwarded-for'];
    if (xff) return String(xff).split(',')[0].trim();
    return (req.socket && req.socket.remoteAddress) || 'unknown';
}

function verifySameOriginRequest(req) {
    const headers = req.headers || {};
    const origin = headers.origin;
    const referer = headers.referer;
    const host = String(headers.host || '').toLowerCase();
    const allowedHosts = new Set(['www.fundingeasy.in', 'fundingeasy.in', 'localhost:8083', '127.0.0.1:8083']);
    if (host) allowedHosts.add(host);

    if (origin) {
        try {
            const parsed = new URL(origin);
            if (!allowedHosts.has(parsed.host.toLowerCase())) {
                return { ok: false, error: 'Forbidden: Cross-origin request blocked.' };
            }
        } catch {
            return { ok: false, error: 'Forbidden: Malformed Origin header.' };
        }
        // Require custom header on browser cross-check to mitigate simple CORS form CSRF
        const xrw = String(headers['x-requested-with'] || '');
        if (xrw !== 'FundingEasy-SPA') {
            return { ok: false, error: 'Forbidden: Missing anti-CSRF request header.' };
        }
    } else if (referer) {
        try {
            const parsed = new URL(referer);
            if (!allowedHosts.has(parsed.host.toLowerCase())) {
                return { ok: false, error: 'Forbidden: Cross-origin referer blocked.' };
            }
        } catch {
            return { ok: false, error: 'Forbidden: Malformed Referer header.' };
        }
    }
    return { ok: true };
}

async function readJsonBody(req) {
    if (req.body && typeof req.body === 'object') return req.body;
    return new Promise((resolve, reject) => {
        let data = '';
        let bytes = 0;
        req.on('data', chunk => {
            bytes += chunk.length;
            if (bytes > 256 * 1024) {
                reject(new Error('PAYLOAD_TOO_LARGE'));
                return;
            }
            data += chunk.toString('utf8');
        });
        req.on('end', () => {
            if (!data) return resolve({});
            try {
                resolve(JSON.parse(data));
            } catch {
                reject(new Error('INVALID_JSON'));
            }
        });
        req.on('error', reject);
    });
}

function sendJson(res, statusCode, data) {
    res.statusCode = statusCode;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store, private');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.end(JSON.stringify(data));
}

module.exports = {
    SESSION_COOKIE,
    SESSION_TTL_SECONDS,
    DEMO_SESSION_TTL_SECONDS,
    CHALLENGE_TTL_SECONDS,
    hashPasswordScrypt,
    verifyPasswordScrypt,
    signToken,
    verifyToken,
    revokeJti,
    isJtiRevoked,
    recordChallengeFailure,
    setSessionCookie,
    clearSessionCookie,
    getSessionFromRequest,
    getClientIp,
    verifySameOriginRequest,
    readJsonBody,
    sendJson
};
