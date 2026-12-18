const { getSessionFromRequest, verifySameOriginRequest, readJsonBody, sendJson } = require('../../_lib/crypto');
const { getStore, saveStore, isTenantReadyToPublish, ensureVerifiedKycDocs, appendAuditLog } = require('../../_lib/store');

module.exports = async function handler(req, res) {
    if (req.method !== 'POST') {
        return sendJson(res, 405, { ok: false, error: 'Method not allowed' });
    }

    const session = getSessionFromRequest(req);
    if (!session) {
        return sendJson(res, 401, { ok: false, error: 'Authentication required.' });
    }

    const originCheck = verifySameOriginRequest(req);
    if (!originCheck.ok) {
        return sendJson(res, 403, { ok: false, error: originCheck.error });
    }

    let body;
    try {
        body = await readJsonBody(req);
    } catch (err) {
        return sendJson(res, 400, { ok: false, error: err.message });
    }

    const allowedStatuses = ['pending', 'pending_review', 'verified'];
    const status = allowedStatuses.includes(body.status) ? body.status : 'pending';

    const store = getStore();
    if (store.users && store.users[session.email]) {
        store.users[session.email].kycStatus = status;
    }

    const tenant = session.tenantId ? store.tenants[session.tenantId] : null;
    if (tenant && session.role === 'entrepreneur') {
        tenant.kycVerified = status === 'verified';
        if (tenant.kycVerified) {
            ensureVerifiedKycDocs(tenant, session.email);
            if (isTenantReadyToPublish(tenant) && tenant.pitch && tenant.pitch.videoFile) {
                tenant.published = true;
            }
        } else {
            tenant.published = false;
        }
    }

    saveStore();
    appendAuditLog('KYC_STATUS_UPDATED', session.email, status, 'allowed');

    return sendJson(res, 200, {
        ok: true,
        kycStatus: status,
        kycVerified: status === 'verified',
        published: tenant ? Boolean(tenant.published) : false
    });
};
