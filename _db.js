const U = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const T = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const cmd = async a => (await (await fetch(U, { method: 'POST', headers: { Authorization: 'Bearer ' + T }, body: JSON.stringify(a) })).json()).result;
exports.get = k => cmd(['GET', k]);
exports.set = (k, v) => cmd(['SET', k, v]);
exports.ok = req => !!process.env.ADMIN_PASSWORD && req.headers['x-admin'] === process.env.ADMIN_PASSWORD;
exports.DEF = { tablets: [{ id: 1, name: 'Tablet 1' }], next: 2, sessions: [{ id: 1, name: 'Session 1', data: {} }], active: 1, nexts: 2, font: 'sans-serif' };
