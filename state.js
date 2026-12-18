const db = require('./_db');
module.exports = async (req, res) => {
  if (req.method === 'POST') {
    if (!db.ok(req)) return res.status(401).end();
    await db.set('state', JSON.stringify(req.body));
    return res.json({ ok: 1 });
  }
  const s = JSON.parse((await db.get('state')) || 'null') || db.DEF;
  if (req.query.all) {                       // admin: full state
    if (!db.ok(req)) return res.status(401).end();
    res.setHeader('Cache-Control', 'no-store');
    return res.json(s);
  }
  res.setHeader('Cache-Control', 's-maxage=2, stale-while-revalidate=5'); // many tablets share one DB read
  const t = req.query.t;
  if (!t) return res.json({ tablets: s.tablets.map(x => ({ id: x.id, name: x.name })) });
  const tb = s.tablets.find(x => String(x.id) === t);
  if (!tb) return res.json({});
  const a = s.sessions.find(x => x.id === s.active) || s.sessions[0];
  res.json({ ...(a.data[t] || {}), id: tb.id, name: tb.name, font: s.font });
};
