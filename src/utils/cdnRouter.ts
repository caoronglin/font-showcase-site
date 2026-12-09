export interface CdnNode {
  id: string;
  name: string;
  region: 'Global' | 'China' | 'Edge';
  npmBase: string;
  googleFontsBase: string;
  probeUrl: string;
  mirrorHost: string;
}

export interface NodeHealth {
  id: string;
  latencyMs: number | null;
  ok: boolean;
  checkedAt: string;
}

export const CDN_NODES: CdnNode[] = [
  {
    id: 'jsdelivr-global',
    name: 'jsDelivr Global',
    region: 'Global',
    npmBase: 'https://cdn.jsdelivr.net/npm',
    googleFontsBase: 'https://fonts.googleapis.com/css2',
    probeUrl: 'https://cdn.jsdelivr.net/npm/antd@5.24.0/package.json',
    mirrorHost: 'cdn.jsdelivr.net',
  },
  {
    id: 'jsdelivr-fastly',
    name: 'jsDelivr Fastly 镜像',
    region: 'Edge',
    npmBase: 'https://fastly.jsdelivr.net/npm',
    googleFontsBase: 'https://fonts.loli.net/css2',
    probeUrl: 'https://fastly.jsdelivr.net/npm/antd@5.24.0/package.json',
    mirrorHost: 'fastly.jsdelivr.net',
  },
  {
    id: 'jsdelivr-gcore',
    name: 'jsDelivr Gcore 镜像',
    region: 'Edge',
    npmBase: 'https://gcore.jsdelivr.net/npm',
    googleFontsBase: 'https://fonts.loli.net/css2',
    probeUrl: 'https://gcore.jsdelivr.net/npm/antd@5.24.0/package.json',
    mirrorHost: 'gcore.jsdelivr.net',
  },
  {
    id: 'npmmirror-cn',
    name: 'NPMMirror 中国镜像',
    region: 'China',
    npmBase: 'https://registry.npmmirror.com',
    googleFontsBase: 'https://fonts.loli.net/css2',
    probeUrl: 'https://registry.npmmirror.com/antd/latest',
    mirrorHost: 'registry.npmmirror.com',
  },
  {
    id: 'unpkg-cf',
    name: 'UNPKG Cloudflare Edge',
    region: 'Global',
    npmBase: 'https://unpkg.com',
    googleFontsBase: 'https://fonts.googleapis.com/css2',
    probeUrl: 'https://unpkg.com/antd@5.24.0/package.json',
    mirrorHost: 'unpkg.com',
  },
];

export const MIRROR_SITES = [
  { platform: 'Cloudflare Pages', env: 'Global Anycast', url: 'https://fonts.pages.dev', note: '免费不限流量，支持 Functions API' },
  { platform: 'Vercel', env: 'Global Edge', url: 'https://font-showcase-site.vercel.app', note: '自动 Git 部署，原生支持 /api Serverless' },
  { platform: 'EdgeOne Pages (EGO)', env: 'China + Global', url: 'https://fonts.edgeone.app', note: '腾讯云 EdgeOne 边缘加速，国内直连低延迟' },
  { platform: 'GitHub Pages', env: 'Fastly CDN', url: 'https://caoronglin.github.io/font-showcase-site/', note: '纯静态托管，Actions 自动构建发布' },
];

export async function probeNode(node: CdnNode, timeoutMs = 4000): Promise<NodeHealth> {
  const start = performance.now();
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    await fetch(node.probeUrl, { mode: 'no-cors', cache: 'no-store', signal: controller.signal });
    const latencyMs = Math.max(1, Math.round(performance.now() - start));
    return { id: node.id, latencyMs, ok: true, checkedAt: new Date().toLocaleTimeString() };
  } catch {
    return { id: node.id, latencyMs: null, ok: false, checkedAt: new Date().toLocaleTimeString() };
  } finally {
    window.clearTimeout(timer);
  }
}

export async function probeAllNodes(): Promise<{ results: Record<string, NodeHealth>; fastest: CdnNode }> {
  const settled = await Promise.all(CDN_NODES.map((n) => probeNode(n)));
  const results: Record<string, NodeHealth> = {};
  for (const r of settled) results[r.id] = r;

  const healthy = settled
    .filter((r) => r.ok && r.latencyMs !== null)
    .sort((a, b) => (a.latencyMs ?? 99999) - (b.latencyMs ?? 99999));

  const fastestId = healthy[0]?.id ?? CDN_NODES[0].id;
  const fastest = CDN_NODES.find((n) => n.id === fastestId) ?? CDN_NODES[0];
  return { results, fastest };
}

export function buildFontCssUrl(googleFontQuery: string, node: CdnNode): string {
  return `${node.googleFontsBase}?family=${googleFontQuery}&display=swap`;
}

export function applyActiveFontMirror(node: CdnNode): void {
  const links = document.querySelectorAll<HTMLLinkElement>('link[data-font-mirror="true"]');
  links.forEach((link) => {
    const query = link.dataset.fontQuery;
    if (query) {
      link.href = buildFontCssUrl(query, node);
    }
  });
}
