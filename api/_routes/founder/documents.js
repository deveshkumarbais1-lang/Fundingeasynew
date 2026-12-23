const crypto = require('crypto');
const { getSessionFromRequest, verifySameOriginRequest, readJsonBody, sendJson } = require('../../_lib/crypto');
const { getStore, saveStore, sanitizeText, validateDocumentUpload, findDocumentById, appendAuditLog } = require('../../_lib/store');

module.exports = async function handler(req, res) {
    const session = getSessionFromRequest(req);
    if (!session) {
        return sendJson(res, 401, { ok: false, error: 'Authentication required.' });
    }

    const store = getStore();

    if (req.method === 'GET') {
        if (session.role === 'entrepreneur') {
            const tenant = store.tenants[session.tenantId];
            return sendJson(res, 200, { ok: true, documents: tenant ? tenant.documents : [] });
        }

        if (session.role === 'investor') {
            const org = session.investorOrg || session.name;
            const nowMs = Date.now();
            const sharedDocs = [];
            for (const tenant of Object.values(store.tenants)) {
                for (const doc of tenant.documents || []) {
                    const isExpired = doc.expiresAt ? (new Date(doc.expiresAt).getTime() <= nowMs) : false;
                    if (!isExpired && Array.isArray(doc.sharedWith) && doc.sharedWith.includes(org)) {
                        sharedDocs.push({
                            id: doc.id,
                            tenantId: doc.tenantId,
                            companyName: tenant.company ? tenant.company.name : tenant.tenantId,
                            name: doc.name,
                            category: doc.category,
                            type: doc.type,
                            status: doc.status,
                            size: doc.size,
                            date: doc.date,
                            expiresAt: doc.expiresAt || null,
                            allowDownload: doc.allowDownload !== false
                        });
                    }
                }
            }
            return sendJson(res, 200, { ok: true, documents: sharedDocs });
        }

        if (session.role === 'admin') {
            const allDocs = Object.values(store.tenants).flatMap(t => t.documents || []);
            return sendJson(res, 200, { ok: true, documents: allDocs });
        }

        return sendJson(res, 403, { ok: false, error: 'Forbidden.' });
    }

    if (session.role !== 'entrepreneur' && session.role !== 'admin') {
        return sendJson(res, 403, { ok: false, error: 'Forbidden: Founder role required to modify documents.' });
    }

    const originCheck = verifySameOriginRequest(req);
    if (!originCheck.ok) {
        return sendJson(res, 403, { ok: false, error: originCheck.error });
    }

    const tenant = store.tenants[session.tenantId];
    if (!tenant) {
        return sendJson(res, 404, { ok: false, error: 'Founder workspace not found.' });
    }

    let body;
    try {
        body = await readJsonBody(req);
    } catch (err) {
        return sendJson(res, 400, { ok: false, error: err.message });
    }

    if (req.method === 'POST') {
        const check = validateDocumentUpload(body);
        if (!check.ok) {
            return sendJson(res, 400, { ok: false, error: check.error });
        }

        const ALLOWED_CATEGORIES = [
            'Company Registration',
            'Financial Documents',
            'Pitch Documents',
            'Business Operations',
            'Legal Documents',
            'Other'
        ];
        const requestedCategory = sanitizeText(body.category, 60);
        if (!requestedCategory || !ALLOWED_CATEGORIES.includes(requestedCategory)) {
            return sendJson(res, 400, {
                ok: false,
                error: 'Valid document category is required.'
            });
        }
        const doc = {
            id: `doc-${crypto.randomBytes(4).toString('hex')}`,
            tenantId: session.tenantId,
            name: check.safeName,
            category: requestedCategory,
            type: 'Optional',
            status: 'Pending',
            size: Math.max(1, Math.round(Number(body.size) / 1024)) + 'KB',
            date: 'Just now',
            sharedWith: [],
            contentSummary: `Uploaded by ${session.email} (${session.tenantId})`
        };
        tenant.documents.push(doc);
        saveStore();
        appendAuditLog('DOCUMENT_UPLOADED', session.email, doc.id, 'allowed');
        return sendJson(res, 201, { ok: true, document: doc });
    }

    if (req.method === 'PATCH') {
        const docId = sanitizeText(body.docId, 80);
        const found = findDocumentById(docId);
        if (!found) {
            return sendJson(res, 404, { ok: false, error: 'Document not found.' });
        }
        if (found.tenantId !== session.tenantId && session.role !== 'admin') {
            appendAuditLog('SEC_EVENT_CROSS_TENANT_DOC_MODIFY_DENIED', session.email, docId, 'denied');
            return sendJson(res, 403, { ok: false, error: 'Forbidden: Cannot modify another tenant document.' });
        }
        if (Array.isArray(body.sharedWith)) {
            found.doc.sharedWith = body.sharedWith
                .slice(0, 20)
                .map(s => sanitizeText(s, 100))
                .filter(Boolean);
        }
        if (body.expiresAt !== undefined) {
            if (!body.expiresAt) {
                found.doc.expiresAt = null;
            } else {
                const parsed = new Date(body.expiresAt);
                if (Number.isFinite(parsed.getTime())) {
                    found.doc.expiresAt = parsed.toISOString();
                }
            }
        }
        if (typeof body.allowDownload === 'boolean') {
            found.doc.allowDownload = body.allowDownload;
        }
        saveStore();
        appendAuditLog('DOCUMENT_ACL_UPDATED', session.email, docId, 'allowed');
        return sendJson(res, 200, { ok: true, document: found.doc });
    }

    return sendJson(res, 405, { ok: false, error: 'Method not allowed' });
};
