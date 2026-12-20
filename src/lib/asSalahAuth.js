import { createHash, createHmac, timingSafeEqual } from 'node:crypto';

export const SESSION_COOKIE_NAME = 'as_salah_admin_session';
export const SESSION_TTL_SECONDS = 60 * 60 * 12; // 12 hours

export const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'no-referrer',
};

function safeEqual(aStr, bStr) {
  if (typeof aStr !== 'string' || typeof bStr !== 'string') return false;
  const a = Buffer.from(aStr);
  const b = Buffer.from(bStr);
  if (a.length !== b.length || a.length === 0) return false;
  return timingSafeEqual(a, b);
}

export function isValidApiKey(provided, expected = process.env.AS_SALAH_API_KEY) {
  if (!provided || !expected) return false;
  return safeEqual(provided, expected);
}

export function hashSha256(value) {
  return createHash('sha256').update(String(value)).digest('hex');
}

export function verifyAdminKey(rawKey) {
  const expectedHash = (process.env.AS_SALAH_ADMIN_KEY_SHA256 || '').trim().toLowerCase();
  if (!expectedHash || typeof rawKey !== 'string' || rawKey.trim().length === 0) {
    return false;
  }
  const actualHash = hashSha256(rawKey.trim()).toLowerCase();
  return safeEqual(actualHash, expectedHash);
}

function getSessionSecret() {
  return process.env.AS_SALAH_SESSION_SECRET || '';
}

export function createSessionToken() {
  const secret = getSessionSecret();
  if (!secret) {
    throw new Error('AS_SALAH_SESSION_SECRET is not configured');
  }
  const nowSec = Math.floor(Date.now() / 1000);
  const payload = Buffer.from(
    JSON.stringify({ role: 'admin', iat: nowSec, exp: nowSec + SESSION_TTL_SECONDS })
  ).toString('base64url');
  const sig = createHmac('sha256', secret).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

export function verifySessionToken(token) {
  const secret = getSessionSecret();
  if (!secret || !token || typeof token !== 'string') return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const expectedSig = createHmac('sha256', secret).update(payload).digest('base64url');
  if (!safeEqual(sig, expectedSig)) return false;

  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (decoded?.role !== 'admin') return false;
    const nowSec = Math.floor(Date.now() / 1000);
    return typeof decoded.exp === 'number' && decoded.exp > nowSec;
  } catch {
    return false;
  }
}

export function getCookieValue(request, name) {
  const raw = request.headers.get('cookie') || '';
  for (const part of raw.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    if (key === name) {
      return decodeURIComponent(part.slice(idx + 1).trim());
    }
  }
  return null;
}

export function isAdminAuthenticated(request) {
  const token = getCookieValue(request, SESSION_COOKIE_NAME);
  return verifySessionToken(token);
}

export function buildSessionCookieHeader(token, maxAge = SESSION_TTL_SECONDS) {
  const secureFlag = process.env.NODE_ENV === 'production' ? '; Secure' : '';
  return `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${maxAge}${secureFlag}`;
}

export function buildClearSessionCookieHeader() {
  const secureFlag = process.env.NODE_ENV === 'production' ? '; Secure' : '';
  return `${SESSION_COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0${secureFlag}`;
}
