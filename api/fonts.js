import { fonts, categories } from './_fonts-catalog.js';

export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'GET') return res.status(405).json({ success: false, error: 'Method Not Allowed' });

  const { category, q, featured, license } = req.query || {};
  let list = [...fonts];

  if (category && category !== 'all') {
    list = list.filter((f) => f.category === category);
  }
  if (featured === 'true') {
    list = list.filter((f) => f.featured);
  }
  if (license) {
    list = list.filter((f) => f.license.toLowerCase().includes(String(license).toLowerCase()));
  }
  if (q) {
    const kw = String(q).toLowerCase();
    list = list.filter(
      (f) =>
        f.name.toLowerCase().includes(kw) ||
        f.nameEn.toLowerCase().includes(kw) ||
        f.designer.toLowerCase().includes(kw) ||
        f.tags.some((t) => t.toLowerCase().includes(kw))
    );
  }

  return res.status(200).json({
    success: true,
    data: list,
    categories,
    meta: { total: fonts.length, matched: list.length, timestamp: new Date().toISOString() }
  });
}
