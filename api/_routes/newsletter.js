const { getClientIp, verifySameOriginRequest, readJsonBody, sendJson } = require('../_lib/crypto');
const { getStore, saveStore, sanitizeText, checkRateLimit, appendAuditLog } = require('../_lib/store');

module.exports = async function handler(req, res) {
    if (req.method !== 'POST') {
        return sendJson(res, 405, { ok: false, error: 'Method not allowed' });
    }

    const originCheck = verifySameOriginRequest(req);
    if (!originCheck.ok) {
        return sendJson(res, 403, { ok: false, error: originCheck.error });
    }

    const ipLimit = checkRateLimit('newsletter_ip', getClientIp(req), 10, 15 * 60 * 1000);
    if (!ipLimit.allowed) {
        return sendJson(res, 429, { ok: false, error: 'Too many subscription attempts. Please wait a few minutes.' });
    }

    let body;
    try {
        body = await readJsonBody(req);
    } catch (err) {
        return sendJson(res, 400, { ok: false, error: err.message });
    }

    const email = sanitizeText(body.email, 160).toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(email)) {
        return sendJson(res, 400, { ok: false, error: 'Please enter a valid work email address (including domain, e.g. name@company.com).' });
    }

    const store = getStore();
    if (!Array.isArray(store.newsletterSubscribers)) {
        store.newsletterSubscribers = [];
    }
    if (!store.newsletterSubscribers.some(s => s.email === email)) {
        store.newsletterSubscribers.unshift({
            email,
            subscribedAt: new Date().toISOString()
        });
        if (store.newsletterSubscribers.length > 500) store.newsletterSubscribers.length = 500;
        saveStore();
    }
    appendAuditLog('NEWSLETTER_SUBSCRIBED', email, 'monthly_brief', 'allowed');

    return sendJson(res, 201, { ok: true, subscribed: true });
};
