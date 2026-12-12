const { sendJson } = require('./_lib/crypto');
const { getStore } = require('./_lib/store');

module.exports = async function handler(req, res) {
    const store = getStore();
    return sendJson(res, 200, {
        ok: true,
        runtime: 'vercel-serverless',
        tenantsProvisioned: Object.keys(store.tenants)
    });
};
