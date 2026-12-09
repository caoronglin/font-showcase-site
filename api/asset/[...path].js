import { getFontById } from '../_fonts-catalog.js';

const CSS_FORMAT_MAP = { woff2: 'woff2', woff: 'woff', ttf: 'truetype', otf: 'opentype' };

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'GET') return res.status(405).json({ success: false, error: 'Method Not Allowed' });

  const parts = Array.isArray(req.query?.path) ? req.query.path : [];
  if (parts.length < 2) {
    return res.status(400).json({ success: false, error: '路径格式: /api/asset/[fontId]/index.css' });
  }

  const [fontId, resource] = parts;
  const font = getFontById(fontId);
  if (!font) {
    return res.status(404).json({ success: false, error: `未找到字体: ${fontId}` });
  }

  const format = String(req.query?.format || 'woff2');
  const display = String(req.query?.display || 'swap');

  if (resource === 'index.css') {
    const cssFmt = CSS_FORMAT_MAP[format] || 'woff2';
    const blocks = font.weights.map(
      (w) => `@font-face {
  font-family: '${font.nameEn}';
  font-weight: ${w};
  font-style: normal;
  font-display: ${display};
  src: url('${font.downloads[0]?.url || ''}') format('${cssFmt}');
}`
    );
    res.setHeader('Content-Type', 'text/css; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=86400, immutable');
    return res.status(200).send(blocks.join('\n\n'));
  }

  return res.status(400).json({ success: false, error: `暂不支持的资源: ${resource}` });
}
