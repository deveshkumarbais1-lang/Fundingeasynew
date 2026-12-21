const {
    CHALLENGE_TTL_SECONDS,
    DEMO_SESSION_TTL_SECONDS,
    SESSION_TTL_SECONDS,
    verifyPasswordScrypt,
    signToken,
    verifyToken,
    revokeJti,
    recordChallengeFailure,
    setSessionCookie,
    getClientIp,
    verifySameOriginRequest,
    readJsonBody,
    sendJson
} = require('../../_lib/crypto');
const { getStore, saveStore, checkRateLimit, appendAuditLog } = require('../../_lib/store');

const DEMO_EMAILS = new Set([
    'founder@fundingeasy.in',
    'founder-b@fundingeasy.in',
    'investor@fundingeasy.in',
    'admin@fundingeasy.in'
]);

module.exports = async function handler(req, res) {
    if (req.method !== 'POST') {
        return sendJson(res, 405, { ok: false, error: 'Method not allowed' });
    }

    const originCheck = verifySameOriginRequest(req);
    if (!originCheck.ok) {
        return sendJson(res, 403, { ok: false, error: originCheck.error });
    }

    const clientIp = getClientIp(req);
    const ipLimit = checkRateLimit('login_ip', clientIp, 30, 5 * 60 * 1000);
    if (!ipLimit.allowed) {
        return sendJson(res, 429, { ok: false, error: 'Too many authentication attempts. Please wait before retrying.' });
    }

    let body;
    try {
        body = await readJsonBody(req);
    } catch (err) {
        return sendJson(res, 400, { ok: false, error: err.message });
    }

    const step = body.step || 'credentials';
    const store = getStore();

    if (step === 'credentials') {
        const email = String(body.email || '').toLowerCase().trim();
        const password = String(body.password || '');

        if (!email || !password) {
            return sendJson(res, 400, { ok: false, error: 'Email and password are required.' });
        }

        const lockRecord = store.lockouts[email] || { attempts: 0, lockedUntil: 0 };
        const now = Date.now();
        if (lockRecord.lockedUntil && lockRecord.lockedUntil > now) {
            const secondsRemaining = Math.ceil((lockRecord.lockedUntil - now) / 1000);
            appendAuditLog('SEC_EVENT_LOGIN_BLOCKED_LOCKOUT', email, 'auth', 'denied');
            return sendJson(res, 423, {
                ok: false,
                locked: true,
                secondsRemaining,
                error: `Too many failed attempts. Account locked for ${secondsRemaining} seconds.`
            });
        }

        const user = store.users[email];
        const valid = user && verifyPasswordScrypt(password, user.salt, user.hash);
        if (!valid) {
            lockRecord.attempts = (lockRecord.attempts || 0) + 1;
            if (lockRecord.attempts >= 3) {
                lockRecord.lockedUntil = now + 60000;
                store.lockouts[email] = lockRecord;
                saveStore();
                appendAuditLog('SEC_EVENT_LOCKOUT_TRIGGERED', email, 'auth', 'denied');
                return sendJson(res, 423, {
                    ok: false,
                    locked: true,
                    attempts: lockRecord.attempts,
                    secondsRemaining: 60,
                    error: 'Too many failed attempts. Account locked for 60 seconds.'
                });
            }
            store.lockouts[email] = lockRecord;
            saveStore();
            appendAuditLog('SEC_EVENT_LOGIN_FAILED', email, 'auth', 'denied');
            return sendJson(res, 401, {
                ok: false,
                attempts: lockRecord.attempts,
                error: `Invalid email or password. Attempt ${lockRecord.attempts} of 3 before account lockout.`
            });
        }

        delete store.lockouts[email];
        saveStore();
        appendAuditLog('SEC_EVENT_CREDENTIALS_VERIFIED', email, 'auth', 'allowed');

        const cookieHeader = (req.headers && req.headers.cookie) || '';
        const trustMatch = cookieHeader.match(/(?:^|;\s*)fe_device_trust=([^;]+)/);
        const trustToken = trustMatch ? verifyToken(decodeURIComponent(trustMatch[1])) : null;
        const hasValidServerDeviceTrust = Boolean(
            trustToken &&
            trustToken.type === 'device_trust' &&
            String(trustToken.email || '').toLowerCase() === email
        );
        const nextStep = hasValidServerDeviceTrust ? 'TWO_FACTOR' : 'DEVICE_VERIFICATION';
        const challengeToken = signToken({
            type: nextStep === 'DEVICE_VERIFICATION' ? 'device_pending' : 'mfa_pending',
            sub: user.id,
            email: user.email,
            role: user.role,
            tenantId: user.tenantId,
            investorOrg: user.investorOrg || null,
            name: user.name
        }, CHALLENGE_TTL_SECONDS);

        return sendJson(res, 200, {
            ok: true,
            nextStep,
            challengeToken
        });
    }

    if (step === 'device') {
        const challenge = verifyToken(body.challengeToken);
        if (!challenge || challenge.type !== 'device_pending') {
            return sendJson(res, 401, { ok: false, error: 'Verification session expired. Please sign in again.' });
        }
        const code = String(body.code || '').trim().toUpperCase();
        const expectedCode = process.env.SANDBOX_DEVICE_CODE || 'FE8899';
        if (code !== expectedCode) {
            const failState = recordChallengeFailure(challenge.jti, challenge.exp, 5);
            appendAuditLog('SEC_EVENT_DEVICE_VERIFICATION_FAILED', challenge.email, 'auth', 'denied');
            if (failState.revoked) {
                return sendJson(res, 429, { ok: false, error: 'Too many invalid verification attempts. Please sign in again.' });
            }
            return sendJson(res, 401, { ok: false, error: 'Invalid verification code. Please check your email or resend code.' });
        }

        revokeJti(challenge.jti, challenge.exp);
        appendAuditLog('SEC_EVENT_DEVICE_APPROVED', challenge.email, 'auth', 'allowed');
        const deviceTrustToken = signToken({
            type: 'device_trust',
            email: challenge.email
        }, 30 * 24 * 60 * 60);
        const isHttps = (req.headers && req.headers['x-forwarded-proto'] === 'https') || process.env.NODE_ENV === 'production';
        res.setHeader('Set-Cookie', `fe_device_trust=${encodeURIComponent(deviceTrustToken)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${30 * 24 * 60 * 60}${isHttps ? '; Secure' : ''}`);
        const nextChallenge = signToken({
            type: 'mfa_pending',
            sub: challenge.sub,
            email: challenge.email,
            role: challenge.role,
            tenantId: challenge.tenantId,
            investorOrg: challenge.investorOrg || null,
            name: challenge.name
        }, CHALLENGE_TTL_SECONDS);

        return sendJson(res, 200, {
            ok: true,
            nextStep: 'TWO_FACTOR',
            challengeToken: nextChallenge
        });
    }

    if (step === 'mfa') {
        const challenge = verifyToken(body.challengeToken);
        if (!challenge || challenge.type !== 'mfa_pending') {
            return sendJson(res, 401, { ok: false, error: 'MFA session expired. Please sign in again.' });
        }
        const code = String(body.code || '').trim();
        const expectedMfa = process.env.SANDBOX_TOTP_CODE || '123456';
        if (code !== expectedMfa) {
            const failState = recordChallengeFailure(challenge.jti, challenge.exp, 5);
            appendAuditLog('SEC_EVENT_MFA_FAILED', challenge.email, 'auth', 'denied');
            if (failState.revoked) {
                return sendJson(res, 429, { ok: false, error: 'Too many invalid MFA attempts. Please sign in again.' });
            }
            return sendJson(res, 401, { ok: false, error: 'Invalid authenticator code. Please check your authenticator application.' });
        }

        revokeJti(challenge.jti, challenge.exp);
        const isDemoAccount = DEMO_EMAILS.has(String(challenge.email || '').toLowerCase());
        const ttl = isDemoAccount ? DEMO_SESSION_TTL_SECONDS : SESSION_TTL_SECONDS;
        const sessionToken = signToken({
            type: 'session',
            sub: challenge.sub,
            email: challenge.email,
            role: challenge.role,
            tenantId: challenge.tenantId,
            investorOrg: challenge.investorOrg || null,
            name: challenge.name
        }, ttl);
        setSessionCookie(res, sessionToken, req, ttl);
        appendAuditLog('SEC_EVENT_MFA_SUCCESS', challenge.email, 'auth', 'allowed');

        const store = getStore();
        const userRecord = store.users && store.users[challenge.email];
        return sendJson(res, 200, {
            ok: true,
            user: {
                id: challenge.sub,
                email: challenge.email,
                role: challenge.role,
                tenantId: challenge.tenantId,
                investorOrg: challenge.investorOrg || null,
                name: challenge.name,
                kycStatus: (userRecord && userRecord.kycStatus) || 'pending'
            }
        });
    }

    return sendJson(res, 400, { ok: false, error: 'Invalid authentication step.' });
};
