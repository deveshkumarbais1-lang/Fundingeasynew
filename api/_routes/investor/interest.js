const { getSessionFromRequest, verifySameOriginRequest, readJsonBody, sendJson } = require('../../_lib/crypto');
const { getStore, saveStore, isTenantReadyToPublish, appendAuditLog } = require('../../_lib/store');

module.exports = async function handler(req, res) {
    if (req.method !== 'POST') {
        return sendJson(res, 405, { ok: false, error: 'Method not allowed' });
    }

    const session = getSessionFromRequest(req);
    if (!session) {
        return sendJson(res, 401, { ok: false, error: 'Authentication required.' });
    }
    if (session.role !== 'investor' && session.role !== 'admin') {
        return sendJson(res, 403, { ok: false, error: 'Forbidden: Investor role required.' });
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

    const store = getStore();
    const userRecord = store.users && store.users[session.email];
    if (session.role === 'investor' && (!userRecord || userRecord.kycStatus !== 'verified')) {
        appendAuditLog('SEC_EVENT_UNVERIFIED_INVESTOR_INTEREST_BLOCKED', session.email, 'interest', 'denied');
        return sendJson(res, 403, {
            ok: false,
            error: 'KYC verification is required before expressing interest in a startup or requesting vault access.'
        });
    }

    const tenantId = String(body.tenantId || '').trim();
    const action = body.action === 'request_vdr' ? 'request_vdr' : 'request_intro';
    const tenant = store.tenants && store.tenants[tenantId];
    if (!tenant) {
        return sendJson(res, 404, { ok: false, error: 'Startup workspace not found.' });
    }

    if (!tenant.kycVerified || !tenant.published || !isTenantReadyToPublish(tenant)) {
        return sendJson(res, 400, {
            ok: false,
            error: 'Cannot express interest: startup pitch is not KYC verified and live at 100% readiness.'
        });
    }

    const investorOrg = session.investorOrg || session.name || 'Verified Investor';
    if (!Array.isArray(tenant.pipeline)) tenant.pipeline = [];
    if (!Array.isArray(tenant.alerts)) tenant.alerts = [];

    const existing = tenant.pipeline.find(d => d.investor === investorOrg);
    const stage = action === 'request_vdr' ? 'Diligence' : 'Requested Intro';
    if (!existing) {
        tenant.pipeline.unshift({
            id: `deal-${Date.now()}`,
            investor: investorOrg,
            firmType: 'Verified Investor',
            score: 92,
            stage,
            notes: action === 'request_vdr' ? 'Requested access to Diligence Vault.' : 'Investor watched pitch video and requested an introduction.',
            potentialAmount: '$500,000',
            owner: 'Platform Admin',
            lastUpdated: 'Just now',
            nextAction: action === 'request_vdr' ? 'Grant Diligence Vault Access' : 'Approve Introduction Request',
            urgency: 'high',
            history: [
                { time: 'Just now', action: action === 'request_vdr' ? `${investorOrg} requested VDR access` : `${investorOrg} requested introduction` }
            ]
        });
        tenant.alerts.unshift({
            id: `a-${Date.now()}`,
            text: `${investorOrg} ${action === 'request_vdr' ? 'requested diligence vault access' : 'expressed interest and requested an introduction'}.`,
            time: 'Just now',
            count: 1,
            actionTab: 'pipeline'
        });
    } else if (action === 'request_vdr' && existing.stage !== 'Diligence') {
        existing.stage = 'Diligence';
        existing.lastUpdated = 'Just now';
        existing.nextAction = 'Grant Diligence Vault Access';
        existing.history.push({ time: 'Just now', action: `${investorOrg} requested VDR access` });
    }

    saveStore();
    appendAuditLog('INVESTOR_INTEREST_RECORDED', session.email, `${tenantId}:${action}`, 'allowed');
    return sendJson(res, 200, { ok: true, tenantId, stage });
};
