#!/usr/bin/env node
/**
 * 字境 CLI 字体导入与自由搭配脚本生成器
 * 用法:
 *   node scripts/import-font.mjs --list
 *   node scripts/import-font.mjs jetbrains-mono --format js
 *   node scripts/import-font.mjs harmony-sans,lxgwwenkais,jetbrains-mono --format html --mirror loli
 */
import fs from 'node:fs';
import path from 'node:path';
import { FONTS_CATALOG } from '../api/_fonts-catalog.js';

const MIRRORS = {
  google: 'https://fonts.googleapis.com/css2',
  loli: 'https://fonts.loli.net/css2',
  jsdelivr: 'https://fonts.googleapis.com/css2',
  fastly: 'https://fonts.loli.net/css2',
  unpkg: 'https://fonts.googleapis.com/css2',
};

const args = process.argv.slice(2);
if (args.includes('--list') || args.length === 0) {
  console.log(`可用字体 (${FONTS_CATALOG.length} 款):`);
  for (const f of FONTS_CATALOG) {
    console.log(`  [${f.category.padEnd(7)}] ${f.id.padEnd(20)} ${f.nameZh} (${f.license})`);
  }
  process.exit(0);
}

const ids = args[0].split(',').map((s) => s.trim()).filter(Boolean);
const getArg = (flag, fallback) => {
  const idx = args.indexOf(flag);
  return idx >= 0 && args[idx + 1] ? args[idx + 1] : fallback;
};

const format = getArg('--format', 'html');
const mirror = getArg('--mirror', 'loli');
const outFile = getArg('--out', '');

const selected = ids.map((id) => {
  const f = FONTS_CATALOG.find((x) => x.id === id);
  if (!f) {
    console.error(`未找到字体: ${id}，请使用 --list 查看全部字体 ID。`);
    process.exit(1);
  }
  return f;
});

const unique = Array.from(new Map(selected.map((f) => [f.id, f])).values());
const queries = unique.map((f) => {
  const primary = f.cssFamily.match(/'([^']+)'/)?.[1] ?? f.name;
  const w = f.weights.filter((x) => x >= 300 && x <= 700);
  return `family=${encodeURIComponent(primary).replace(/%20/g, '+')}${w.length > 1 ? `:wght@${w.join(';')}` : ''}`;
});

const cssUrl = `${MIRRORS[mirror] || MIRRORS.loli}?${queries.join('&')}&display=swap`;
const cssVars = unique.map((f, i) => `  --font-${i + 1}: ${f.cssFamily}; /* ${f.nameZh} */`).join('\n');
const cssClasses = unique.map((f, i) => `.font-${f.id} { font-family: var(--font-${i + 1}); }`).join('\n');

const outputs = {
  html: `<link rel="stylesheet" href="${cssUrl}" />\n<style>\n:root {\n${cssVars}\n}\n${cssClasses}\n</style>`,
  css: `@import url('${cssUrl}');\n:root {\n${cssVars}\n}\n${cssClasses}`,
  js: `(function () {\n  const urls = [\n    'https://fonts.googleapis.com/css2?${queries.join('&')}&display=swap',\n    'https://fonts.loli.net/css2?${queries.join('&')}&display=swap'\n  ];\n  let i = 0;\n  const next = () => {\n    if (i >= urls.length) return;\n    const link = document.createElement('link');\n    link.rel = 'stylesheet'; link.href = urls[i++];\n    link.onerror = () => { link.remove(); next(); };\n    document.head.appendChild(link);\n  };\n  next();\n})();`,
  react: `export const fontStyles = {\n${unique.map((f) => `  '${f.id}': { fontFamily: "${f.cssFamily}" },`).join('\n')}\n};`,
  tailwind: `export default { theme: { extend: { fontFamily: {\n${unique.map((f) => `  '${f.id}': [${f.cssFamily}],`).join('\n')}\n} } } };`,
};

const result = outputs[format] || outputs.html;
if (outFile) {
  fs.writeFileSync(path.resolve(outFile), result + '\n', 'utf-8');
  console.log(`已写入 ${outFile}`);
} else {
  console.log(result);
}
