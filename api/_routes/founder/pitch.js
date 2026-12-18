const { getSessionFromRequest, verifySameOriginRequest, readJsonBody, sendJson } = require('../../_lib/crypto');
const { getStore, saveStore, validatePitchUpload, appendAuditLog } = require('../../_lib/store');

module.exports = async function handler(req, res) {
    const session = getSessionFromRequest(req);
    if (!session) {
        return sendJson(res, 401, { ok: false, error: 'Authentication required.' });
    }
    if (session.role !== 'entrepreneur' && session.role !== 'admin') {
        return sendJson(res, 403, { ok: false, error: 'Forbidden: Founder role required.' });
    }

    const originCheck = verifySameOriginRequest(req);
    if (!originCheck.ok) {
        return sendJson(res, 403, { ok: false, error: originCheck.error });
    }

    const store = getStore();
    const tenant = store.tenants[session.tenantId];
    if (!tenant) {
        return sendJson(res, 404, { ok: false, error: 'Founder workspace not found.' });
    }

    if (req.method === 'POST') {
        let body;
        try {
            body = await readJsonBody(req);
        } catch (err) {
            return sendJson(res, 400, { ok: false, error: err.message });
        }

        const check = validatePitchUpload(body);
        if (!check.ok) {
            appendAuditLog('PITCH_UPLOAD_REJECTED', session.email, `${String(body.name || 'unknown').slice(0, 80)} (${check.error})`, 'denied');
            return sendJson(res, 400, { ok: false, error: check.error });
        }

        const sizeMb = (Number(body.size) / (1024 * 1024)).toFixed(1) + 'MB';
        tenant.pitch.videoFile = {
            name: check.safeName,
            type: String(body.type || 'video/mp4'),
            size: sizeMb,
            date: 'Just now'
        };
        if (tenant.kycVerified && require('../../_lib/store').isTenantReadyToPublish(tenant)) {
            tenant.published = true;
        } else {
            tenant.published = false;
        }
        saveStore();
        appendAuditLog('PITCH_UPLOADED', session.email, tenant.pitch.videoFile.name, 'allowed');

        return sendJson(res, 200, {
            ok: true,
            videoFile: tenant.pitch.videoFile,
            published: Boolean(tenant.published),
            kycVerified: Boolean(tenant.kycVerified)
        });
    }

    if (req.method === 'DELETE') {
        tenant.pitch.videoFile = null;
        tenant.published = false;
        saveStore();
        appendAuditLog('PITCH_DELETED', session.email, session.tenantId, 'allowed');
        return sendJson(res, 200, { ok: true, videoFile: null });
    }

    return sendJson(res, 405, { ok: false, error: 'Method not allowed' });
};
