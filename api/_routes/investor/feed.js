const { getSessionFromRequest, sendJson } = require('../../_lib/crypto');
const { getStore, isTenantReadyToPublish } = require('../../_lib/store');

module.exports = async function handler(req, res) {
    if (req.method !== 'GET') {
        return sendJson(res, 405, { ok: false, error: 'Method not allowed' });
    }

    const session = getSessionFromRequest(req);
    if (!session) {
        return sendJson(res, 401, { ok: false, error: 'Authentication required.' });
    }
    if (session.role !== 'investor' && session.role !== 'admin') {
        return sendJson(res, 403, { ok: false, error: 'Forbidden: Investor role required.' });
    }

    const store = getStore();
    const userRecord = store.users && store.users[session.email];
    const isVerifiedViewer = session.role === 'admin' || (userRecord && userRecord.kycStatus === 'verified');
    const liveStartups = [];

    for (const tenant of Object.values(store.tenants || {})) {
        // Strictly publish only KYC-verified founders who reached 100% readiness, uploaded pitch, and are actively fundraising
        const inactiveAvailability = new Set(['Funding round closed', 'Not currently fundraising', 'Temporarily paused']);
        if (!tenant || !tenant.kycVerified || !tenant.published || !isTenantReadyToPublish(tenant) || inactiveAvailability.has(tenant.availabilityStatus)) {
            continue;
        }
        const company = tenant.company || {};
        const financials = tenant.financials || {};
        const raise = tenant.raise || {};
        const leadFounder = (Array.isArray(company.team) && company.team[0] && company.team[0].name) || 'Verified Founder';

        liveStartups.push({
            id: `live-${tenant.tenantId}`,
            tenantId: tenant.tenantId,
            name: company.name || 'Startup',
            founder: leadFounder,
            location: company.hq || 'India',
            sector: company.sector || 'Technology',
            stage: company.stage || 'Seed',
            ask: `${raise.target || '$1.5M'} ${raise.roundType || 'Seed'}`,
            revenue: financials.mrr || 'Pre-revenue',
            match: 93,
            kyc: 'KYC Verified',
            thesis: company.tagline || company.usp || 'Verified founder pitch.',
            evidence: company.usp || financials.traction || '',
            thumb: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
            dur: '02:00',
            viewed: 'Pitch Uploaded',
            status: 'discover',
            updates: [],
            whyMatch: {
                mandateFit: 'KYC & 100% Readiness Verified',
                thesis: company.tagline || 'Verified startup thesis',
                stage: `${company.stage || 'Seed'} round active`,
                geography: company.hq || 'India',
                ticketSize: raise.target || '$1.5M',
                traction: financials.traction || 'Verified metrics'
            },
            growth: 'Live',
            roundTarget: `${raise.target || '$1.5M'} (${raise.equity || 'Equity'})`,
            verification: 'Founder Verified',
            videoStats: `Pitch Live (${(tenant.pitch && tenant.pitch.videoFile && tenant.pitch.videoFile.name) || '9:16 Video'})`,
            vaultState: 'locked',
            vdrFiles: isVerifiedViewer ? (tenant.documents || []).map(d => ({
                name: d.name,
                size: d.size,
                uploaded: d.date,
                state: 'locked'
            })) : [],
            responsiveness: 'Verified Active',
            diligenceBlockers: [],
            decisionTimeline: 'Active Round',
            crmActivity: [{ event: 'Pitch verified & published live', user: 'System', date: 'Just now' }],
            nextAction: 'Request Intro & Vault Access',
            businessModel: company.sector || 'B2B',
            pilots: financials.traction || '',
            diligenceMetrics: {
                completedReviews: (tenant.documents || []).filter(d => d.status === 'Approved').length,
                missingFiles: [],
                staleDocs: [],
                totalExpected: Math.max(1, (tenant.documents || []).length)
            },
            convictionScore: 7,
            stageHistory: [
                { stage: 'Verified Live Pitch', timestamp: 'Just now', done: true }
            ]
        });
    }

    return sendJson(res, 200, { ok: true, startups: liveStartups });
};
