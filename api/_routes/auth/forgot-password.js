const crypto = require('crypto');
const { getClientIp, verifySameOriginRequest, readJsonBody, sendJson } = require('../../_lib/crypto');
const { getStore, saveStore, checkRateLimit, appendAuditLog } = require('../../_lib/store');

module.exports = async function handler(req, res) {
    if (req.method !== 'POST') {
        return sendJson(res, 405, { ok: false, error: 'Method not allowed' });
    }

    const originCheck = verifySameOriginRequest(req);
    if (!originCheck.ok) {
        return sendJson(res, 403, { ok: false, error: originCheck.error });
    }

    const ipLimit = checkRateLimit('forgot_ip', getClientIp(req), 15, 15 * 60 * 1000);
    if (!ipLimit.allowed) {
        return sendJson(res, 429, { ok: false, error: 'Too many reset requests. Please wait before trying again.' });
    }

    let body;
    try {
        body = await readJsonBody(req);
    } catch (err) {
        return sendJson(res, 400, { ok: false, error: err.message });
    }

    const email = String(body.email || '').toLowerCase().trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return sendJson(res, 400, { ok: false, error: 'Please provide a valid email address.' });
    }

    const store = getStore();
    const now = Date.now();
    const rate = store.resetRateLimits[email] || { count: 0, windowStart: now };
    if (now - rate.windowStart > 15 * 60 * 1000) {
        rate.count = 0;
        rate.windowStart = now;
    }
    rate.count += 1;
    store.resetRateLimits[email] = rate;

    if (rate.count > 5) {
        saveStore();
        appendAuditLog('SEC_EVENT_RESET_RATE_LIMITED', email, 'password_reset', 'denied');
        return sendJson(res, 429, {
            ok: false,
            error: 'Too many reset requests. Please wait before trying again.'
        });
    }

    if (store.users[email]) {
        const rawToken = crypto.randomBytes(24).toString('hex');
        const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex');
        store.resetTokens[tokenHash] = {
            email,
            expiresAt: now + 15 * 60 * 1000,
            used: false
        };
    }

    saveStore();
    appendAuditLog('SEC_EVENT_PASSWORD_RESET_REQUESTED', email, 'password_reset', 'neutral_ok');

    return sendJson(res, 200, {
        ok: true,
        message: "If an account exists for this email, you'll receive reset instructions shortly."
    });
};
