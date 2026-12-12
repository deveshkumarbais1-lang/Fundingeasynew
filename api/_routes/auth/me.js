const { getSessionFromRequest, sendJson } = require('../../_lib/crypto');
const { getStore } = require('../../_lib/store');

module.exports = async function handler(req, res) {
    if (req.method !== 'GET') {
        return sendJson(res, 405, { ok: false, error: 'Method not allowed' });
    }

    const session = getSessionFromRequest(req);
    if (!session) {
        return sendJson(res, 401, { authenticated: false, error: 'Authentication required.' });
    }

    const store = getStore();
    const user = store.users[session.email];

    return sendJson(res, 200, {
        authenticated: true,
        user: {
            id: session.sub,
            email: session.email,
            role: session.role,
            tenantId: session.tenantId,
            investorOrg: session.investorOrg || null,
            name: session.name,
            kycStatus: user ? user.kycStatus : 'verified'
        }
    });
};
