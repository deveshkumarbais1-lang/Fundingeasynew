const { sendJson } = require('../_lib/crypto');
const { getStore } = require('../_lib/store');

module.exports = async function handler(req, res) {
    const store = getStore();
    return sendJson(res, 200, {
        ok: true,
        runtime: 'vercel-serverless',
        secretConfigured: Boolean(process.env.SESSION_SECRET && process.env.SESSION_SECRET.length >= 16),
        tenantsProvisioned: Object.keys(store.tenants)
    });
};
