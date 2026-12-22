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
    const tenants = Object.values(store.tenants || {}).map(t => ({
        tenantId: t.tenantId,
        companyName: (t.company && t.company.name) || t.tenantId,
        kycVerified: Boolean(t.kycVerified),
        published: Boolean(t.published),
        hasPitchVideo: Boolean(t.pitch && t.pitch.videoFile),
        documentsCount: Array.isArray(t.documents) ? t.documents.length : 0
    }));

    return sendJson(res, 200, {
        ok: true,
        summary: {
            totalUsers: users.length,
            totalStartups: tenants.length,
            pendingKyc: users.filter(u => u.kycStatus !== 'verified').length,
            publishedPitches: tenants.filter(t => t.published).length,
            openReports: Array.isArray(store.reports) ? store.reports.filter(r => r.status === 'Open').length : 0
        },
        users,
        tenants,
        reports: store.reports || [],
        auditLogs: (store.auditLogs || []).slice(0, 100)
    });
};
