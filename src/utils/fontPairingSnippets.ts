import type { FontItem } from '../data/fonts';
import { IMPORT_MIRRORS, type ImportFormat, type MirrorKey } from './fontImportSnippets';

export interface PairingSlot {
  role: string;
  font: FontItem;
  size: number;
  weight: number;
  text: string;
}

export function generatePairingImportScripts(
  slots: PairingSlot[],
  mirrorKey: MirrorKey = 'loli'
): Record<ImportFormat, string> {
  const mirror = IMPORT_MIRRORS[mirrorKey] ?? IMPORT_MIRRORS.loli;
  const uniqueFonts = Array.from(new Map(slots.map((s) => [s.font.id, s.font])).values());
  const queries = uniqueFonts.map((f) => {
    const primary = f.cssFamily.match(/'([^']+)'/)?.[1] ?? f.name;
    const wList = f.weights.filter((w) => w >= 300 && w <= 700);
    return `family=${encodeURIComponent(primary).replace(/%20/g, '+')}${wList.length > 1 ? `:wght@${wList.join(';')}` : ''}`;
  });

  const combinedUrl = `${mirror.cssBase}?${queries.join('&')}&display=swap`;
  const cssVars = slots.map((s, i) => `  --font-slot-${i + 1}: ${s.font.cssFamily}; /* ${s.role} */`).join('\n');
  const cssRules = slots.map((s, i) => `.slot-${i + 1} { font-family: var(--font-slot-${i + 1}); font-size: ${s.size}px; font-weight: ${s.weight}; }`).join('\n');

  return {
    html: `<link rel="stylesheet" href="${combinedUrl}" />\n<style>\n:root {\n${cssVars}\n}\n${cssRules}\n</style>`,
    css: `@import url('${combinedUrl}');\n:root {\n${cssVars}\n}\n${cssRules}`,
    js: `(function () {\n  const urls = [\n    'https://fonts.googleapis.com/css2?${queries.join('&')}&display=swap',\n    'https://fonts.loli.net/css2?${queries.join('&')}&display=swap'\n  ];\n  let i = 0;\n  const next = () => {\n    if (i >= urls.length) return;\n    const l = document.createElement('link');\n    l.rel = 'stylesheet'; l.href = urls[i++];\n    l.onerror = () => { l.remove(); next(); };\n    document.head.appendChild(l);\n  };\n  next();\n})();`,
    react: `export const slotStyles = {\n${slots.map((s, i) => `  slot${i + 1}: { fontFamily: "${s.font.cssFamily}", fontSize: ${s.size}, fontWeight: ${s.weight} },`).join('\n')}\n};`,
    tailwind: `export default { theme: { extend: { fontFamily: {\n${slots.map((s, i) => `  'slot-${i + 1}': [${s.font.cssFamily}],`).join('\n')}\n} } } };`,
  };
}
