const { getSessionFromRequest, sendJson } = require('../../_lib/crypto');
const { getStore } = require('../../_lib/store');

module.exports = async function handler(req, res) {
    if (req.method !== 'GET') {
        return sendJson(res, 405, { ok: false, error: 'Method not allowed' });
    }
    const session = getSessionFromRequest(req);
    if (!session) return sendJson(res, 401, { ok: false, error: 'Authentication required.' });
    if (session.role !== 'admin') return sendJson(res, 403, { ok: false, error: 'Forbidden: Admin role required.' });

    const store = getStore();
    const users = Object.values(store.users || {}).map(u => ({
        id: u.id,
        email: u.email,
        name: u.name,
        role: u.role,
        tenantId: u.tenantId || null,
        kycStatus: u.kycStatus || 'pending'
    }));

    return sendJson(res, 200, { ok: true, users });
};
