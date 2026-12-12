const crypto = require('crypto');

const SESSION_COOKIE = 'fe_session';
const SESSION_TTL_SECONDS = 60 * 60 * 2; // 2 hours
const CHALLENGE_TTL_SECONDS = 60 * 5; // 5 minutes
const SECRET = process.env.SESSION_SECRET || 'fe_dev_hmac_secret_change_in_production_2026';

// In-memory JTI revocation list for warm serverless containers (use Vercel KV/Redis for global persistence)
if (!globalThis.__feRevokedJtis) {
    globalThis.__feRevokedJtis = new Map();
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
    const now = Math.floor(Date.now() / 1000);
    const fullPayload = {
        ...payload,
        jti: payload.jti || crypto.randomBytes(16).toString('hex'),
        iat: now,
        exp: now + ttlSeconds
    };
    const body = base64UrlEncode(JSON.stringify(fullPayload));
    const sig = crypto.createHmac('sha256', SECRET).update(body).digest('base64url');
    return `${body}.${sig}`;
}

function verifyToken(token) {
    if (!token || typeof token !== 'string' || !token.includes('.')) return null;
    const parts = token.split('.');
    if (parts.length !== 2) return null;
    const [body, sig] = parts;
    const expectedSig = crypto.createHmac('sha256', SECRET).update(body).digest('base64url');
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

function setSessionCookie(res, token, req) {
    const secureAttr = isHttpsRequest(req) ? '; Secure' : '';
    res.setHeader(
        'Set-Cookie',
        `${SESSION_COOKIE}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${SESSION_TTL_SECONDS}${secureAttr}`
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

async function readJsonBody(req) {
    if (req.body && typeof req.body === 'object') return req.body;
    return new Promise((resolve, reject) => {
        let data = '';
        let bytes = 0;
        req.on('data', chunk => {
            bytes += chunk.length;
            if (bytes > 2 * 1024 * 1024) {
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
    res.setHeader('Cache-Control', 'no-store');
    res.end(JSON.stringify(data));
}

module.exports = {
    SESSION_COOKIE,
    SESSION_TTL_SECONDS,
    CHALLENGE_TTL_SECONDS,
    hashPasswordScrypt,
    verifyPasswordScrypt,
    signToken,
    verifyToken,
    revokeJti,
    isJtiRevoked,
    setSessionCookie,
    clearSessionCookie,
    getSessionFromRequest,
    readJsonBody,
    sendJson
};
