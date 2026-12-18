const { getSessionFromRequest, sendJson } = require('../../_lib/crypto');
const { findDocumentById, appendAuditLog } = require('../../_lib/store');

module.exports = async function handler(req, res) {
    if (req.method !== 'GET') {
        return sendJson(res, 405, { ok: false, error: 'Method not allowed' });
    }

    const session = getSessionFromRequest(req);
    if (!session) {
        return sendJson(res, 401, { ok: false, error: 'Authentication required.' });
    }

    const url = new URL(req.url, 'http://localhost');
    const docId = (req.query && req.query.id) || url.pathname.split('/').pop();
    const found = findDocumentById(docId);
    if (!found) {
        return sendJson(res, 404, { ok: false, error: 'Document not found.' });
    }

    const { tenantId, tenant, doc } = found;
    let allowed = false;

    if (session.role === 'admin') {
        allowed = true;
    } else if (session.role === 'entrepreneur') {
        allowed = (tenantId === session.tenantId);
    } else if (session.role === 'investor') {
        const org = session.investorOrg || session.name;
        const isExpired = doc.expiresAt ? (new Date(doc.expiresAt).getTime() <= Date.now()) : false;
        allowed = !isExpired && Array.isArray(doc.sharedWith) && doc.sharedWith.includes(org);
    }

    if (!allowed) {
        appendAuditLog('SEC_EVENT_CROSS_TENANT_DOC_READ_DENIED', session.email, `${docId} (${tenantId})`, 'denied');
        return sendJson(res, 403, { ok: false, error: 'Forbidden: You do not have access to this document or your access has expired.' });
    }

    appendAuditLog('DOCUMENT_RETRIEVED', session.email, `${docId} (${tenantId})`, 'allowed');
    return sendJson(res, 200, {
        ok: true,
        document: {
            id: doc.id,
            tenantId: doc.tenantId,
            companyName: tenant.company ? tenant.company.name : tenantId,
            name: doc.name,
            category: doc.category,
            type: doc.type,
            status: doc.status,
            size: doc.size,
            date: doc.date,
            expiresAt: doc.expiresAt || null,
            allowDownload: doc.allowDownload !== false,
            contentSummary: doc.contentSummary || ''
        }
    });
};
