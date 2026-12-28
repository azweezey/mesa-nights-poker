// URL-driven table branding: ?table=<slug> or /t/<slug> loads /tables/<slug>/config.json from the branding API.
// Any failure (no slug, offline, timeout, bad JSON) falls back to the default Mesa Nights Poker table,
// so the offline PWA keeps working unchanged.

export interface TableConfig {
  slug?: string;
  active: boolean;
  tier?: 'default' | 'party' | 'whitelabel';
  brandName?: string;
  feltColor?: string;       // strictly validated /^#[0-9a-fA-F]{6}$/
  feltLogoUrl?: string;     // https:// only
  cardBackUrl?: string;     // https:// only
  ctaLabel?: string;        // rendered with textContent only
  ctaUrl?: string;          // strictly validated https:// URL
  paytablePreset?: string;
  allowEmbed?: boolean;
  allowedModes?: string[];  // optional subset of GameModeId
}

export const DEFAULT_TABLE: TableConfig = { active: true, tier: 'default', brandName: 'Mesa Nights Poker' };
export const DEFAULT_API_BASE = 'https://poker.mesanights.vip';
const SLUG_RE = /^[a-z0-9-]{1,64}$/;
const HEX_RE = /^#[0-9a-fA-F]{6}$/;

export function sanitizeSlug(v: unknown): string | null {
  if (typeof v !== 'string') return null;
  const s = v.trim();
  return SLUG_RE.test(s) ? s : null;
}

// ?table=<slug> wins; otherwise a /t/<slug> path segment (also under a base path like /mesa-nights-poker/t/<slug>)
export function tableSlugFromUrl(search: string, pathname: string): string | null {
  try {
    const q = new URLSearchParams(search).get('table');
    if (q !== null) return sanitizeSlug(q);
  } catch { /* ignore */ }
  const m = /(?:^|\/)t\/([^/?#]+)\/?$/.exec(pathname || '');
  if (!m) return null;
  try { return sanitizeSlug(decodeURIComponent(m[1])); } catch { return null; }
}

export function sanitizeHexColor(v: unknown): string | undefined {
  return typeof v === 'string' && HEX_RE.test(v.trim()) ? v.trim().toLowerCase() : undefined;
}

export function sanitizeHttpsUrl(v: unknown): string | undefined {
  if (typeof v !== 'string') return undefined;
  const s = v.trim();
  if (!/^https:\/\//i.test(s) || s.length > 2048) return undefined;
  try {
    const u = new URL(s);
    if (u.protocol !== 'https:' || u.username || u.password) return undefined;
    return u.href;
  } catch { return undefined; }
}

const cleanText = (v: unknown, max: number): string | undefined => {
  if (typeof v !== 'string') return undefined;
  const s = v.replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, max);
  return s || undefined;
};

// Turn an untrusted config object into a safe TableConfig. Bad fields are dropped, never thrown on.
export function sanitizeTableConfig(raw: unknown, slug?: string): TableConfig {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return { ...DEFAULT_TABLE, slug };
  const r = raw as Record<string, unknown>;
  const out: TableConfig = { active: r.active !== false };
  if (slug) out.slug = slug;
  else { const s = sanitizeSlug(r.slug); if (s) out.slug = s; }
  if (r.tier === 'default' || r.tier === 'party' || r.tier === 'whitelabel') out.tier = r.tier;
  const brand = cleanText(r.brandName, 60); if (brand) out.brandName = brand;
  const felt = sanitizeHexColor(r.feltColor); if (felt) out.feltColor = felt;
  const logo = sanitizeHttpsUrl(r.feltLogoUrl); if (logo) out.feltLogoUrl = logo;
  const back = sanitizeHttpsUrl(r.cardBackUrl); if (back) out.cardBackUrl = back;
  const label = cleanText(r.ctaLabel, 40); if (label) out.ctaLabel = label;
  const cta = sanitizeHttpsUrl(r.ctaUrl); if (cta) out.ctaUrl = cta;
  const preset = cleanText(r.paytablePreset, 40); if (preset) out.paytablePreset = preset;
  if (typeof r.allowEmbed === 'boolean') out.allowEmbed = r.allowEmbed;
  if (Array.isArray(r.allowedModes)) {
    const modes = r.allowedModes.filter((m): m is string => typeof m === 'string').map((m) => m.trim()).slice(0, 16);
    if (modes.length) out.allowedModes = modes;
  }
  return out;
}

// Modes the switcher may offer: ready modes, narrowed to allowedModes when the table sets a non-empty list.
// If nothing in allowedModes is a ready mode, the restriction is ignored (never leave the player with no game).
export function allowedReadyModes<T extends { id: string }>(ready: T[], allowed?: string[]): T[] {
  if (!allowed || !allowed.length) return ready;
  const picked = ready.filter((m) => allowed.includes(m.id));
  return picked.length ? picked : ready;
}

export function configUrl(apiBase: string, slug: string): string {
  return apiBase.replace(/\/+$/, '') + '/tables/' + encodeURIComponent(slug) + '/config.json';
}

export async function fetchTableConfig(slug: string, apiBase = DEFAULT_API_BASE, timeoutMs = 3000, fetchFn: typeof fetch = fetch): Promise<TableConfig> {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), timeoutMs);
  try {
    const res = await fetchFn(configUrl(apiBase, slug), { cache: 'no-store', signal: ctl.signal, credentials: 'omit' });
    if (!res.ok) return { ...DEFAULT_TABLE };
    return sanitizeTableConfig(await res.json(), slug);
  } catch {
    return { ...DEFAULT_TABLE };
  } finally {
    clearTimeout(timer);
  }
}

// Resolve the table for the current page. Never rejects.
export async function loadTableConfig(loc: { search: string; pathname: string } = location, apiBase?: string): Promise<TableConfig> {
  const slug = tableSlugFromUrl(loc.search, loc.pathname);
  if (!slug) return { ...DEFAULT_TABLE };
  const base = apiBase || DEFAULT_API_BASE;
  return fetchTableConfig(slug, base);
}

// Load a branding image CORS-safe so it can be drawn onto a canvas texture. Resolves null on any failure.
export function loadBrandImage(url: string, timeoutMs = 6000): Promise<HTMLImageElement | null> {
  const safe = sanitizeHttpsUrl(url);
  if (!safe || typeof Image === 'undefined') return Promise.resolve(null);
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    const done = (v: HTMLImageElement | null) => { clearTimeout(t); resolve(v); };
    const t = setTimeout(() => done(null), timeoutMs);
    img.onload = () => done(img);
    img.onerror = () => done(null);
    img.src = safe;
  });
}
