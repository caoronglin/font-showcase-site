import type { FontItem } from '../data/fonts';

export type ImportFormat = 'html' | 'css' | 'js' | 'react' | 'tailwind';
export type MirrorKey = 'google' | 'loli' | 'jsdelivr' | 'fastly' | 'unpkg';

export const IMPORT_MIRRORS: Record<MirrorKey, { label: string; cssBase: string; npmBase: string }> = {
  google: { label: 'Google Fonts', cssBase: 'https://fonts.googleapis.com/css2', npmBase: 'https://cdn.jsdelivr.net/npm' },
  loli: { label: 'Loli 国内镜像', cssBase: 'https://fonts.loli.net/css2', npmBase: 'https://fastly.jsdelivr.net/npm' },
  jsdelivr: { label: 'jsDelivr', cssBase: 'https://fonts.googleapis.com/css2', npmBase: 'https://cdn.jsdelivr.net/npm' },
  fastly: { label: 'Fastly 镜像', cssBase: 'https://fonts.loli.net/css2', npmBase: 'https://fastly.jsdelivr.net/npm' },
  unpkg: { label: 'UNPKG', cssBase: 'https://fonts.googleapis.com/css2', npmBase: 'https://unpkg.com' },
};

export function generateFontImportSnippets(font: FontItem, mirrorKey: MirrorKey = 'loli'): Record<ImportFormat, string> {
  const mirror = IMPORT_MIRRORS[mirrorKey] ?? IMPORT_MIRRORS.loli;
  const primary = font.cssFamily.match(/'([^']+)'/)?.[1] ?? font.name;
  const wList = font.weights.filter((w) => w >= 300 && w <= 700);
  const query = encodeURIComponent(primary).replace(/%20/g, '+') + (wList.length > 1 ? `:wght@${wList.join(';')}` : '');
  const cssUrl = `${mirror.cssBase}?family=${query}&display=swap`;
  const slug = font.id.toLowerCase();

  return {
    html: `<link rel="stylesheet" href="${cssUrl}" />
<style>
  .font-${slug} { font-family: ${font.cssFamily}; }
</style>`,
    css: `@import url('${cssUrl}');
:root { --font-${slug}: ${font.cssFamily}; }`,
    js: `(function () {
  const mirrors = [
    'https://fonts.googleapis.com/css2?family=${query}&display=swap',
    'https://fonts.loli.net/css2?family=${query}&display=swap'
  ];
  let i = 0;
  const load = () => {
    if (i >= mirrors.length) return;
    const l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = mirrors[i++];
    l.onerror = () => { l.remove(); load(); };
    document.head.appendChild(l);
  };
  load();
})();`,
    react: `// npm i @fontsource/${slug}
export const antdFontTheme = { token: { fontFamily: "${font.cssFamily}" } };`,
    tailwind: `export default {
  theme: { extend: { fontFamily: { '${slug}': [${font.cssFamily}] } } },
};`,
  };
}
