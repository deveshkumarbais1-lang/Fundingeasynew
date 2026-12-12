const crypto = require('crypto');
const { readJsonBody, sendJson } = require('./_lib/crypto');
const { getStore, saveStore, appendAuditLog } = require('./_lib/store');

module.exports = async function handler(req, res) {
    if (req.method !== 'POST') {
        return sendJson(res, 405, { ok: false, error: 'Method not allowed' });
    }

    let body;
    try {
        body = await readJsonBody(req);
    } catch (err) {
        return sendJson(res, 400, { ok: false, error: err.message });
    }

    const firstName = String(body.firstName || '').trim();
    const lastName = String(body.lastName || '').trim();
    const email = String(body.email || '').trim();
    const subject = String(body.subject || 'General Inquiry').trim();
    const message = String(body.message || '').trim();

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
