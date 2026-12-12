const { getSessionFromRequest, readJsonBody, sendJson } = require('../_lib/crypto');
const { getStore, saveStore, isTenantReadyToPublish, appendAuditLog } = require('../_lib/store');

module.exports = async function handler(req, res) {
    const session = getSessionFromRequest(req);
    if (!session) {
        return sendJson(res, 401, { ok: false, error: 'Authentication required.' });
    }

    if (session.role !== 'entrepreneur' && session.role !== 'admin') {
        appendAuditLog('SEC_EVENT_ROLE_DENIED', session.email, 'founder_workspace', 'denied');
        return sendJson(res, 403, { ok: false, error: 'Forbidden: Founder role required.' });
    }

    const url = new URL(req.url, 'http://localhost');
    const requestedTenant = url.searchParams.get('tenantId');
    if (requestedTenant && requestedTenant !== session.tenantId && session.role !== 'admin') {
        appendAuditLog('SEC_EVENT_CROSS_TENANT_DENIED', session.email, requestedTenant, 'denied');
        return sendJson(res, 403, { ok: false, error: 'Forbidden: Cross-tenant workspace access denied.' });
    }

    const tenantId = session.role === 'admin' && requestedTenant ? requestedTenant : session.tenantId;
    const store = getStore();
    const tenant = store.tenants[tenantId];
    if (!tenant) {
        return sendJson(res, 404, { ok: false, error: 'Founder workspace not found.' });
    }

    if (req.method === 'GET') {
        return sendJson(res, 200, { ok: true, workspace: tenant });
    }

    if (req.method === 'PUT') {
        let body;
        try {
            body = await readJsonBody(req);
        } catch (err) {
            return sendJson(res, 400, { ok: false, error: err.message });
        }

        if (body.tenantId && body.tenantId !== tenantId && session.role !== 'admin') {
            appendAuditLog('SEC_EVENT_CROSS_TENANT_WRITE_DENIED', session.email, body.tenantId, 'denied');
            return sendJson(res, 403, { ok: false, error: 'Forbidden: Cross-tenant write denied.' });
        }

        if (body.company && typeof body.company === 'object') {
            tenant.company = {
                ...tenant.company,
                ...body.company,
                team: Array.isArray(body.company.team) ? body.company.team : tenant.company.team
            };
        }
        if (body.financials && typeof body.financials === 'object') {
            tenant.financials = { ...tenant.financials, ...body.financials };
        }
        if (body.raise && typeof body.raise === 'object') {
            tenant.raise = { ...tenant.raise, ...body.raise };
        }
        if (body.pitch && typeof body.pitch === 'object') {
            // Pitch videoFile can only be set via /api/founder/pitch validation endpoint; allow transcript/thumbnail updates
            if (typeof body.pitch.thumbnail === 'string') tenant.pitch.thumbnail = body.pitch.thumbnail;
            if (typeof body.pitch.transcript === 'string') tenant.pitch.transcript = body.pitch.transcript;
        }
        if (Array.isArray(body.pipeline)) tenant.pipeline = body.pipeline;
        if (Array.isArray(body.meetings)) tenant.meetings = body.meetings;
        if (Array.isArray(body.alerts)) tenant.alerts = body.alerts;

        ['identityMasking', 'requireNDA', 'emailNotifs', 'smsNotifs', 'matchNotifs'].forEach(flag => {
            if (typeof body[flag] === 'boolean') tenant[flag] = body[flag];
        });

        if (typeof body.published === 'boolean') {
            if (body.published && !isTenantReadyToPublish(tenant)) {
                return sendJson(res, 400, {
                    ok: false,
                    error: 'Workspace cannot be published until all mandatory readiness checks and pitch video are complete.'
                });
            }
            tenant.published = body.published;
        }

        saveStore();
        appendAuditLog('WORKSPACE_UPDATED', session.email, tenantId, 'allowed');
        return sendJson(res, 200, { ok: true, workspace: tenant });
    }

    return sendJson(res, 405, { ok: false, error: 'Method not allowed' });
};
