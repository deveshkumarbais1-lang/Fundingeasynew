const crypto = require('crypto');
const { getSessionFromRequest, verifySameOriginRequest, readJsonBody, sendJson } = require('../_lib/crypto');
const { getStore, saveStore, sanitizeText, appendAuditLog } = require('../_lib/store');

const ALLOWED_CATEGORIES = [
    'Fake Investor',
    'Fake Entrepreneur',
    'Misrepresentation',
    'Unauthorized Document Access',
    'Impersonation',
    'Harassment',
    'Spam',
    'Confidentiality Breach',
    'Other'
];

module.exports = async function handler(req, res) {
    const session = getSessionFromRequest(req);
    if (!session) {
        return sendJson(res, 401, { ok: false, error: 'Authentication required.' });
    }

    const store = getStore();
    if (!Array.isArray(store.reports)) store.reports = [];

    if (req.method === 'GET') {
        if (session.role !== 'admin') {
            const own = store.reports.filter(r => r.reporterEmail === session.email);
            return sendJson(res, 200, { ok: true, reports: own });
        }
        return sendJson(res, 200, { ok: true, reports: store.reports });
    }

    if (req.method === 'POST') {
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

        const category = ALLOWED_CATEGORIES.includes(body.category) ? body.category : 'Other';
        const target = sanitizeText(body.target, 160);
        const description = sanitizeText(body.description, 1500);
        if (!target || description.length < 10) {
            return sendJson(res, 400, { ok: false, error: 'Please specify the account/item and describe the issue (min 10 characters).' });
        }

        const highRiskCategories = new Set(['Fake Investor', 'Fake Entrepreneur', 'Impersonation', 'Unauthorized Document Access', 'Confidentiality Breach']);
        const severity = highRiskCategories.has(category) ? 'High' : 'Medium';
        const report = {
            id: `rpt-${Date.now()}-${crypto.randomBytes(2).toString('hex')}`,
            reference: `FE-RPT-${String(store.reports.length + 1001)}`,
            reporterEmail: session.email,
            reporterRole: session.role,
            category,
            target,
            description,
            severity,
            status: 'Open',
            createdAt: new Date().toISOString()
        };

        store.reports.unshift(report);
        if (store.reports.length > 200) store.reports.length = 200;
        saveStore();
        appendAuditLog('USER_REPORT_SUBMITTED', session.email, `${report.reference} (${category}: ${target})`, 'flagged');

        return sendJson(res, 201, { ok: true, report });
    }

    return sendJson(res, 405, { ok: false, error: 'Method not allowed' });
};
