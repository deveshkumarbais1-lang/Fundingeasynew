const {
    getSessionFromRequest,
    revokeJti,
    clearSessionCookie,
    verifySameOriginRequest,
    sendJson
} = require('../../_lib/crypto');
const { appendAuditLog } = require('../../_lib/store');

module.exports = async function handler(req, res) {
    if (req.method !== 'POST') {
        return sendJson(res, 405, { ok: false, error: 'Method not allowed' });
    }

    const originCheck = verifySameOriginRequest(req);
    if (!originCheck.ok) {
        return sendJson(res, 403, { ok: false, error: originCheck.error });
    }

    const session = getSessionFromRequest(req);
    if (session) {
        revokeJti(session.jti, session.exp);
        appendAuditLog('SEC_EVENT_LOGOUT', session.email, session.tenantId, 'allowed');
    }
    clearSessionCookie(res, req);

    return sendJson(res, 200, { ok: true });
};
