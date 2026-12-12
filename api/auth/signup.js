const crypto = require('crypto');
const {
    hashPasswordScrypt,
    signToken,
    setSessionCookie,
    readJsonBody,
    sendJson
} = require('../_lib/crypto');
const { getStore, saveStore, createBlankTenantForUser, appendAuditLog } = require('../_lib/store');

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

    const email = String(body.email || '').toLowerCase().trim();
    const password = String(body.password || '');
    const name = String(body.name || '').trim();
    const company = String(body.company || '').trim();
    const requestedRole = body.role === 'investor' ? 'investor' : 'entrepreneur';

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return sendJson(res, 400, { ok: false, error: 'Valid email address is required.' });
    }
    if (password.length < 12) {
        return sendJson(res, 400, { ok: false, error: 'Password must be at least 12 characters.' });
    }

    const store = getStore();
    if (store.users[email]) {
        return sendJson(res, 409, { ok: false, error: 'An account with this email already exists.' });
    }

    const userId = `usr-${crypto.randomBytes(6).toString('hex')}`;
    const tenantId = `tenant-${crypto.randomBytes(6).toString('hex')}`;
    const salt = `fe_srv_${crypto.randomBytes(8).toString('hex')}`;
    const hash = hashPasswordScrypt(password, salt);

    store.users[email] = {
        id: userId,
        email,
        name: name || 'Founder User',
        role: requestedRole,
        tenantId,
        investorOrg: requestedRole === 'investor' ? (company || name || 'Private Investor') : null,
        kycStatus: 'pending',
        salt,
        hash
    };

    if (requestedRole === 'entrepreneur') {
        store.tenants[tenantId] = createBlankTenantForUser(tenantId, company, name);
    }

    saveStore();
    appendAuditLog('SEC_EVENT_USER_SIGNUP', email, tenantId, 'allowed');

    const sessionToken = signToken({
        type: 'session',
        sub: userId,
        email,
        role: requestedRole,
        tenantId,
        investorOrg: store.users[email].investorOrg,
        name: store.users[email].name
    });
    setSessionCookie(res, sessionToken, req);

    return sendJson(res, 201, {
        ok: true,
        user: {
            id: userId,
            email,
            name: store.users[email].name,
            role: requestedRole,
            tenantId,
            kycStatus: 'pending'
        }
    });
};
