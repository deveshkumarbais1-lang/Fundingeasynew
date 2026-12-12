const crypto = require('crypto');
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

    const ipLimit = checkRateLimit('contact_ip', getClientIp(req), 10, 15 * 60 * 1000);
    if (!ipLimit.allowed) {
        return sendJson(res, 429, { ok: false, error: 'Too many messages sent. Please wait before submitting again.' });
    }

    let body;
    try {
        body = await readJsonBody(req);
    } catch (err) {
        return sendJson(res, 400, { ok: false, error: err.message });
    }

    const firstName = sanitizeText(body.firstName, 80);
    const lastName = sanitizeText(body.lastName, 80);
    const email = sanitizeText(body.email, 160);
    const subject = sanitizeText(body.subject || 'General Inquiry', 120);
    const message = sanitizeText(body.message, 3000);

    if (!firstName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message) {
        return sendJson(res, 400, { ok: false, error: 'First name, valid email, and message are required.' });
    }

    const store = getStore();
    const ticketId = `FE-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    store.contactTickets.unshift({
        ticketId,
        firstName,
        lastName,
        email,
        subject,
        message,
        createdAt: new Date().toISOString()
    });
    if (store.contactTickets.length > 100) store.contactTickets.length = 100;
    saveStore();
    appendAuditLog('CONTACT_SUPPORT_SUBMITTED', email, ticketId, 'allowed');

    return sendJson(res, 201, { ok: true, ticketId });
};
