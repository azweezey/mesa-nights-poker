// Offline Pro license check. A license is a JWT signed with Ed25519 (alg "EdDSA"), with ECDSA P-256 (alg "ES256")
// as a fallback. Verified in the browser with WebCrypto against the public key in VITE_LICENSE_PUBLIC_KEY.
// A license counts as Pro when the signature is valid, exp (if present) is in the future, and it carries
// pro: true (or tier: "pro", which is what the Mesa Nights license signer writes).

export const LICENSE_KEY = 'mnp-license-v1';

export interface LicenseCheck { ok: boolean; reason?: string; claims?: Record<string, unknown> }

const envStr = (k: 'VITE_LICENSE_PUBLIC_KEY' | 'VITE_BUILD_TARGET' | 'VITE_API_BASE'): string => {
  try { const v = (import.meta.env as Record<string, string | undefined> | undefined)?.[k]; return typeof v === 'string' ? v.trim() : ''; } catch { return ''; }
};
export const licensePublicKey = () => envStr('VITE_LICENSE_PUBLIC_KEY');
export const licenseEnforced = () => licensePublicKey() !== '';

export function b64urlToBytes(s: string): Uint8Array {
  const b64 = s.replace(/-/g, '+').replace(/_/g, '/').replace(/\s+/g, '');
  const pad = b64 + '='.repeat((4 - (b64.length % 4)) % 4);
  const bin = atob(pad);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

type Imported = { key: CryptoKey; alg: 'EdDSA' | 'ES256' };

async function tryImport(fn: () => Promise<CryptoKey>, alg: Imported['alg']): Promise<Imported | null> {
  try { return { key: await fn(), alg }; } catch { return null; }
}

// Accepts a base64url (or base64) raw key (32-byte Ed25519 or 65-byte uncompressed P-256), an SPKI DER key,
// or a JSON JWK ({kty:"OKP",crv:"Ed25519",x} or {kty:"EC",crv:"P-256",x,y}).
export async function importLicensePublicKey(pub: string): Promise<Imported | null> {
  const s = pub.trim();
  if (!s) return null;
  if (s.startsWith('{')) {
    try {
      const jwk = JSON.parse(s) as JsonWebKey;
      if (jwk.kty === 'OKP') return tryImport(() => crypto.subtle.importKey('jwk', { kty: 'OKP', crv: 'Ed25519', x: jwk.x, ext: true }, { name: 'Ed25519' }, false, ['verify']), 'EdDSA');
      if (jwk.kty === 'EC') return tryImport(() => crypto.subtle.importKey('jwk', { kty: 'EC', crv: 'P-256', x: jwk.x, y: jwk.y, ext: true }, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']), 'ES256');
    } catch { /* fall through */ }
    return null;
  }
  let bytes: Uint8Array;
  try { bytes = b64urlToBytes(s.replace(/-----[^-]+-----/g, '')); } catch { return null; }
  const buf = bytes as unknown as ArrayBuffer;
  if (bytes.length === 32) {
    const ed = await tryImport(() => crypto.subtle.importKey('raw', buf, { name: 'Ed25519' }, false, ['verify']), 'EdDSA');
    if (ed) return ed;
  }
  if (bytes.length === 65 && bytes[0] === 4) {
    const ec = await tryImport(() => crypto.subtle.importKey('raw', buf, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']), 'ES256');
    if (ec) return ec;
  }
  return (await tryImport(() => crypto.subtle.importKey('spki', buf, { name: 'Ed25519' }, false, ['verify']), 'EdDSA'))
    ?? (await tryImport(() => crypto.subtle.importKey('spki', buf, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']), 'ES256'));
}

export async function verifyLicenseToken(token: string, publicKey = licensePublicKey(), now = Date.now()): Promise<LicenseCheck> {
  if (typeof token !== 'string' || !token || token.length > 4096) return { ok: false, reason: 'malformed' };
  const parts = token.split('.');
  if (parts.length !== 3) return { ok: false, reason: 'malformed' };
  const [h, p, s] = parts;
  let header: Record<string, unknown>, claims: Record<string, unknown>, sig: Uint8Array;
  try {
    const dec = new TextDecoder();
    header = JSON.parse(dec.decode(b64urlToBytes(h)));
    claims = JSON.parse(dec.decode(b64urlToBytes(p)));
    sig = b64urlToBytes(s);
  } catch { return { ok: false, reason: 'malformed' }; }
  if (!header || typeof header !== 'object' || (header.alg !== 'EdDSA' && header.alg !== 'ES256')) return { ok: false, reason: 'bad_header' };
  if (!claims || typeof claims !== 'object') return { ok: false, reason: 'bad_claims' };
  const imported = await importLicensePublicKey(publicKey);
  if (!imported) return { ok: false, reason: 'no_public_key' };
  if (imported.alg !== header.alg) return { ok: false, reason: 'alg_mismatch' };
  const data = new TextEncoder().encode(h + '.' + p);
  let valid = false;
  try {
    const params = header.alg === 'EdDSA' ? { name: 'Ed25519' } : { name: 'ECDSA', hash: 'SHA-256' };
    valid = await crypto.subtle.verify(params, imported.key, sig as unknown as ArrayBuffer, data);
  } catch { valid = false; }
  if (!valid) return { ok: false, reason: 'bad_signature' };
  if (claims.exp !== undefined) {
    if (typeof claims.exp !== 'number' || claims.exp * 1000 <= now) return { ok: false, reason: 'expired' };
  }
  if (typeof claims.nbf === 'number' && claims.nbf * 1000 > now + 60_000) return { ok: false, reason: 'not_yet_valid' };
  if (!(claims.pro === true || claims.tier === 'pro')) return { ok: false, reason: 'not_pro' };
  return { ok: true, claims };
}

const lsGet = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } };
const lsSet = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* ignore */ } };
const lsDel = (k: string) => { try { localStorage.removeItem(k); } catch { /* ignore */ } };

// Reads ?license=<jwt>, strips it from the address bar right away, and returns whether this browser holds a valid Pro license.
// Only meaningful when a public key is configured.
export async function resolveLicense(loc: Location = location, hist: History = history): Promise<{ licensed: boolean; reason?: string }> {
  const url = new URL(loc.href);
  const fromUrl = url.searchParams.get('license');
  if (fromUrl !== null) {
    url.searchParams.delete('license');
    try { hist.replaceState(hist.state, '', url.pathname + url.search + url.hash); } catch { /* ignore */ }
  }
  if (!licenseEnforced()) return { licensed: false, reason: 'not_enforced' };
  if (fromUrl) {
    const r = await verifyLicenseToken(fromUrl);
    if (r.ok) { lsSet(LICENSE_KEY, fromUrl); return { licensed: true }; }
    // a bad link doesn't wipe a previously valid stored license
    const stored = lsGet(LICENSE_KEY);
    if (stored && (await verifyLicenseToken(stored)).ok) return { licensed: true };
    return { licensed: false, reason: r.reason };
  }
  const stored = lsGet(LICENSE_KEY);
  if (!stored) return { licensed: false, reason: 'none' };
  const r = await verifyLicenseToken(stored);
  if (!r.ok && r.reason !== 'no_public_key') lsDel(LICENSE_KEY);
  return { licensed: r.ok, reason: r.reason };
}
