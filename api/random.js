import { fonts } from './_fonts-catalog.js';

export function getRandomFont() {
  return fonts[Math.floor(Math.random() * fonts.length)];
}

export function getRandomFonts(count = 1) {
  return [...fonts].sort(() => Math.random() - 0.5).slice(0, Math.min(count, fonts.length));
}

export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();

  try {
    const count = Math.max(1, Math.min(10, parseInt(req.query?.count, 10) || 1));
    const category = req.query?.category;
    const pool = category && category !== 'all' ? fonts.filter((f) => f.category === category) : fonts;

    if (!pool.length) {
      return res.status(404).json({ success: false, error: `No fonts found for category: ${category}` });
    }

    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    const data = count === 1 ? shuffled[0] : shuffled.slice(0, Math.min(count, pool.length));

    return res.status(200).json({
      success: true,
      data,
      meta: { count: Array.isArray(data) ? data.length : 1, total: pool.length, timestamp: new Date().toISOString() }
    });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
}
