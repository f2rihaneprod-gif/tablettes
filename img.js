const db = require('./_db');
module.exports = async (req, res) => {
  if (req.method === 'POST') {
    if (!db.ok(req)) return res.status(401).end();
    const n = String(Date.now());
    await db.set('img:' + n, req.body.data);
    return res.json({ n });
  }
  const d = await db.get('img:' + req.query.n);
  const m = d && /^data:(.+?);base64,(.*)$/.exec(d);
  if (!m) return res.status(404).end();
  res.setHeader('Content-Type', m[1]);
  res.setHeader('Cache-Control', 'public, max-age=86400, immutable');
  res.send(Buffer.from(m[2], 'base64'));
};
