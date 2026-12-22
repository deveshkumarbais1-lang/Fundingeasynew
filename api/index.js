const { sendJson } = require('./_lib/crypto');
const healthHandler = require('./_routes/health');
const contactHandler = require('./_routes/contact');
const newsletterHandler = require('./_routes/newsletter');
const loginHandler = require('./_routes/auth/login');
const signupHandler = require('./_routes/auth/signup');
const logoutHandler = require('./_routes/auth/logout');
const meHandler = require('./_routes/auth/me');
const forgotPasswordHandler = require('./_routes/auth/forgot-password');
const workspaceHandler = require('./_routes/founder/workspace');
const pitchHandler = require('./_routes/founder/pitch');
const founderKycHandler = require('./_routes/founder/kyc');
const founderDocsHandler = require('./_routes/founder/documents');
const investorFeedHandler = require('./_routes/investor/feed');
const investorInterestHandler = require('./_routes/investor/interest');
const reportsHandler = require('./_routes/reports');
const docByIdHandler = require('./_routes/documents/id');
const adminOverviewHandler = require('./_routes/admin/overview');
const adminKycHandler = require('./_routes/admin/kyc');
const adminUsersHandler = require('./_routes/admin/users');

const EXACT_ROUTES = {
    '/api/health': healthHandler,
    '/api/contact': contactHandler,
    '/api/newsletter': newsletterHandler,
    '/api/reports': reportsHandler,
    '/api/auth/login': loginHandler,
    '/api/auth/signup': signupHandler,
    '/api/auth/logout': logoutHandler,
    '/api/auth/me': meHandler,
    '/api/auth/forgot-password': forgotPasswordHandler,
    '/api/founder/workspace': workspaceHandler,
    '/api/founder/pitch': pitchHandler,
    '/api/founder/kyc': founderKycHandler,
    '/api/founder/documents': founderDocsHandler,
    '/api/investor/feed': investorFeedHandler,
    '/api/investor/interest': investorInterestHandler,
    '/api/admin/overview': adminOverviewHandler,
    '/api/admin/kyc': adminKycHandler,
    '/api/admin/users': adminUsersHandler
};

module.exports = async function handler(req, res) {
    const parsedUrl = new URL(req.url || '/', 'http://localhost');
    const pathname = parsedUrl.pathname.replace(/\/+$/, '') || '/';

    if (EXACT_ROUTES[pathname]) {
        return EXACT_ROUTES[pathname](req, res);
    }

    if (pathname.startsWith('/api/documents/')) {
        const id = decodeURIComponent(pathname.slice('/api/documents/'.length));
        if (id && !id.includes('/')) {
            req.query = { ...(req.query || {}), id };
            return docByIdHandler(req, res);
        }
    }

    return sendJson(res, 404, { ok: false, error: 'API endpoint not found.' });
};
