const { getSessionFromRequest, verifySameOriginRequest, readJsonBody, sendJson } = require('../../_lib/crypto');
const { getStore, saveStore, isTenantReadyToPublish, ensureVerifiedKycDocs, appendAuditLog } = require('../../_lib/store');

module.exports = async function handler(req, res) {
    if (req.method !== 'POST') {
        return sendJson(res, 405, { ok: false, error: 'Method not allowed' });
    }
    const session = getSessionFromRequest(req);
    if (!session) return sendJson(res, 401, { ok: false, error: 'Authentication required.' });
    if (session.role !== 'admin') return sendJson(res, 403, { ok: false, error: 'Forbidden: Admin role required.' });

    const originCheck = verifySameOriginRequest(req);
    if (!originCheck.ok) return sendJson(res, 403, { ok: false, error: originCheck.error });

    let body;
    try {
        body = await readJsonBody(req);
    } catch (err) {
        return sendJson(res, 400, { ok: false, error: err.message });
    }

    const email = String(body.email || '').toLowerCase().trim();
    const status = ['verified', 'rejected', 'pending_review', 'pending'].includes(body.status) ? body.status : null;
    if (!email || !status) {
        return sendJson(res, 400, { ok: false, error: 'Valid email and status are required.' });
    }

    const store = getStore();
    const user = store.users && store.users[email];
    if (!user) return sendJson(res, 404, { ok: false, error: 'User not found.' });

    user.kycStatus = status;
    user.kycReason = body.reason ? String(body.reason).slice(0, 400) : null;

    const tenant = user.tenantId ? store.tenants[user.tenantId] : null;
    if (tenant && user.role === 'entrepreneur') {
        tenant.kycVerified = status === 'verified';
        if (tenant.kycVerified) {
            ensureVerifiedKycDocs(tenant, email);
            if (isTenantReadyToPublish(tenant) && tenant.pitch && tenant.pitch.videoFile) {
                tenant.published = true;
            }
        } else {
            tenant.published = false;
        }
    }

    saveStore();
    appendAuditLog('ADMIN_KYC_DECISION', session.email, `${email} -> ${status}`, status === 'verified' ? 'allowed' : 'flagged');

    return sendJson(res, 200, {
        ok: true,
        email,
        kycStatus: status,
        kycVerified: status === 'verified',
        published: tenant ? Boolean(tenant.published) : false
    });
};
