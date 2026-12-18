const { sendJson } = require('../_lib/crypto');

module.exports = async function handler(req, res) {
    return sendJson(res, 200, {
        ok: true,
        status: 'healthy'
    });
};
