const { getSessionFromRequest, verifySameOriginRequest, readJsonBody, sendJson } = require('../../_lib/crypto');
const {
    getStore,
    saveStore,
    sanitizeText,
    sanitizeHttpsUrl,
    pickAllowedCompany,
    pickAllowedFinancials,
    pickAllowedRaise,
    isTenantReadyToPublish,
    appendAuditLog
} = require('../../_lib/store');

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
        const ownerUser = Object.values(store.users || {}).find(u => u.tenantId === tenantId && u.role === 'entrepreneur') || store.users[session.email] || null;
        const founderProfile = ownerUser ? {
            name: ownerUser.name || '',
            email: ownerUser.email || '',
            phone: ownerUser.phone || '',
            legalEntityName: ownerUser.legalEntityName || '',
            linkedinUrl: ownerUser.linkedinUrl || '',
            kycStatus: ownerUser.kycStatus || 'pending',
            kycReason: ownerUser.kycReason || null,
            provenance: {
                personal: 'registration',
                identity: 'kyc_verification',
                company: tenant.company && tenant.company.name ? 'entrepreneur_provided' : 'not_provided',
                financials: tenant.financials && (tenant.financials.mrr || tenant.financials.burn || tenant.financials.traction) ? 'entrepreneur_provided' : 'not_provided',
                raise: tenant.raise && (tenant.raise.target || tenant.raise.valuation) ? 'entrepreneur_provided' : 'not_provided'
            }
        } : null;
        return sendJson(res, 200, { ok: true, workspace: tenant, founderProfile });
    }

    if (req.method === 'PUT') {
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

        if (body.tenantId && body.tenantId !== tenantId && session.role !== 'admin') {
            appendAuditLog('SEC_EVENT_CROSS_TENANT_WRITE_DENIED', session.email, body.tenantId, 'denied');
            return sendJson(res, 403, { ok: false, error: 'Forbidden: Cross-tenant write denied.' });
        }

        if (body.company && typeof body.company === 'object' && !Array.isArray(body.company)) {
            tenant.company = pickAllowedCompany(body.company, tenant.company);
        }
        if (body.financials && typeof body.financials === 'object' && !Array.isArray(body.financials)) {
            tenant.financials = pickAllowedFinancials(body.financials, tenant.financials);
        }
        if (body.raise && typeof body.raise === 'object' && !Array.isArray(body.raise)) {
            tenant.raise = pickAllowedRaise(body.raise, tenant.raise);
        }
        if (body.pitch && typeof body.pitch === 'object' && !Array.isArray(body.pitch)) {
            const allowedThumbs = ['mock_cover_1.jpg', 'mock_cover_2.jpg', 'mock_cover_3.jpg'];
            if (typeof body.pitch.thumbnail === 'string' && allowedThumbs.includes(body.pitch.thumbnail)) {
                tenant.pitch.thumbnail = body.pitch.thumbnail;
            }
            if (typeof body.pitch.transcript === 'string') {
                tenant.pitch.transcript = sanitizeText(body.pitch.transcript, 5000);
            }
        }
        if (Array.isArray(body.pipeline)) {
            tenant.pipeline = body.pipeline.slice(0, 50).map(d => ({
                id: sanitizeText(d && d.id, 60),
                investor: sanitizeText(d && d.investor, 120),
                firmType: sanitizeText(d && d.firmType, 80),
                score: Math.max(0, Math.min(100, parseInt(d && d.score, 10) || 0)),
                stage: sanitizeText(d && d.stage, 60),
                notes: sanitizeText(d && d.notes, 500),
                potentialAmount: sanitizeText(d && d.potentialAmount, 40),
                owner: sanitizeText(d && d.owner, 100),
                lastUpdated: sanitizeText(d && d.lastUpdated, 60),
                nextAction: sanitizeText(d && d.nextAction, 120),
                urgency: ['high', 'medium', 'low'].includes(d && d.urgency) ? d.urgency : 'medium',
                history: Array.isArray(d && d.history) ? d.history.slice(0, 30).map(h => ({
                    time: sanitizeText(h && h.time, 60),
                    action: sanitizeText(h && h.action, 200)
                })) : []
            })).filter(d => d.id && d.investor);
        }
        if (Array.isArray(body.meetings)) {
            tenant.meetings = body.meetings.slice(0, 30).map(m => ({
                id: sanitizeText(m && m.id, 60),
                title: sanitizeText(m && m.title, 160),
                date: sanitizeText(m && m.date, 80),
                status: sanitizeText(m && m.status, 40),
                agenda: Array.isArray(m && m.agenda) ? m.agenda.slice(0, 10).map(a => sanitizeText(a, 120)) : [],
                zoomUrl: sanitizeHttpsUrl(m && m.zoomUrl) || 'https://zoom.us/',
                notes: sanitizeText(m && m.notes, 1000),
                deliverables: Array.isArray(m && m.deliverables) ? m.deliverables.slice(0, 20).map(dv => ({
                    id: sanitizeText(dv && dv.id, 40),
                    task: sanitizeText(dv && dv.task, 160),
                    done: Boolean(dv && dv.done)
                })) : []
            })).filter(m => m.id && m.title);
        }
        if (Array.isArray(body.alerts)) {
            tenant.alerts = body.alerts.slice(0, 30).map(a => ({
                id: sanitizeText(a && a.id, 40),
                text: sanitizeText(a && a.text, 300),
                time: sanitizeText(a && a.time, 60),
                count: Math.max(0, Math.min(999, parseInt(a && a.count, 10) || 1)),
                actionTab: sanitizeText(a && a.actionTab, 40)
            })).filter(a => a.id && a.text);
        }

        if (Array.isArray(body.offers)) {
            const allowedOfferStatuses = ['Under Review', 'Negotiation', 'Agreement Pending', 'Accepted', 'Declined'];
            tenant.offers = body.offers.slice(0, 30).map(o => ({
                id: sanitizeText(o && o.id, 60),
                investor: sanitizeText(o && o.investor, 120),
                amount: sanitizeText(o && o.amount, 60),
                valuation: sanitizeText(o && o.valuation, 60),
                status: allowedOfferStatuses.includes(o && o.status) ? o.status : 'Under Review',
                date: sanitizeText(o && o.date, 40)
            })).filter(o => o.id && o.investor && o.amount);
        }

        ['identityMasking', 'requireNDA', 'emailNotifs', 'smsNotifs', 'matchNotifs'].forEach(flag => {
            if (typeof body[flag] === 'boolean') tenant[flag] = body[flag];
        });

        const allowedAvailability = [
            'Actively fundraising',
            'Exploring fundraising',
            'Funding round in progress',
            'Funding round closed',
            'Not currently fundraising',
            'Temporarily paused'
        ];
        if (typeof body.availabilityStatus === 'string' && allowedAvailability.includes(body.availabilityStatus)) {
            tenant.availabilityStatus = body.availabilityStatus;
            const inactiveStatuses = new Set(['Funding round closed', 'Not currently fundraising', 'Temporarily paused']);
            if (inactiveStatuses.has(body.availabilityStatus)) {
                tenant.published = false;
            }
        }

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
