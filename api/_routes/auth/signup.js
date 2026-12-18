const crypto = require('crypto');
const {
    hashPasswordScrypt,
    signToken,
    setSessionCookie,
    getClientIp,
    verifySameOriginRequest,
    readJsonBody,
    sendJson
} = require('../../_lib/crypto');
const { getStore, saveStore, sanitizeText, checkRateLimit, createBlankTenantForUser, appendAuditLog } = require('../../_lib/store');

module.exports = async function handler(req, res) {
    if (req.method !== 'POST') {
        return sendJson(res, 405, { ok: false, error: 'Method not allowed' });
    }

    const originCheck = verifySameOriginRequest(req);
    if (!originCheck.ok) {
        return sendJson(res, 403, { ok: false, error: originCheck.error });
    }

    const ipLimit = checkRateLimit('signup_ip', getClientIp(req), 10, 15 * 60 * 1000);
    if (!ipLimit.allowed) {
        return sendJson(res, 429, { ok: false, error: 'Too many signup attempts. Please try again later.' });
    }

    let body;
    try {
        body = await readJsonBody(req);
    } catch (err) {
        return sendJson(res, 400, { ok: false, error: err.message });
    }

    const email = sanitizeText(body.email, 160).toLowerCase();
    const password = String(body.password || '');
    const name = sanitizeText(body.name, 100);
    const company = sanitizeText(body.company, 120);
    const legalEntityName = sanitizeText(body.legalEntityName, 140);
    const linkedinUrl = sanitizeText(body.linkedinUrl, 240);
    const phone = sanitizeText(body.phone, 40);
    const requestedRole = body.role === 'investor' ? 'investor' : 'entrepreneur';

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return sendJson(res, 400, { ok: false, error: 'Valid email address is required.' });
    }
    if (password.length < 12 || password.length > 256) {
        return sendJson(res, 400, { ok: false, error: 'Password must be between 12 and 256 characters.' });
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
        name: name || (requestedRole === 'investor' ? 'Investor User' : 'Founder User'),
        phone: phone || '',
        legalEntityName: legalEntityName || company || '',
        linkedinUrl: linkedinUrl || '',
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
