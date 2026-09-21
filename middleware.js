/**
 * Maintenance gate (Vercel Edge Middleware).
 *
 * Runs ahead of the rewrites in vercel.json, so when maintenance is on it
 * catches every request — pages, the SPA bundle, and /api alike. There is no
 * half-down state where the shell renders but its API calls fail, which is
 * what makes a site look broken rather than deliberately paused.
 *
 * Off by default in the sense that `enabled: false` makes this a no-op; the
 * switch lives in maintenance/config.js.
 */
import { MAINTENANCE, BYPASS_COOKIE } from './maintenance/config.js';
import { maintenancePage } from './maintenance/page.js';

export const config = {
  // Everything. The page is fully self-contained, so it has no assets of its
  // own to exempt, and letting /assets through would only serve fragments of
  // an app nobody can reach.
  matcher: '/(.*)',
};

/**
 * Compares without leaking the answer through timing. The edge runtime has no
 * timingSafeEqual, so this is the hand-rolled equivalent: always walk the full
 * length, accumulate differences, never return early.
 */
function safeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export default function middleware(request) {
  if (!MAINTENANCE.enabled) return;

  const url = new URL(request.url);

  // An unset key means bypass is unavailable, never that bypass is open. A
  // missing secret must fail closed.
  const key = (process.env.MAINTENANCE_BYPASS_KEY || '').trim();
  const hasBypass = key.length > 0;

  if (hasBypass) {
    // ?unlock=<key> lets the team in and remembers the device, so the query
    // string is needed once rather than on every link.
    const offered = url.searchParams.get('unlock');
    if (offered !== null && safeEqual(offered, key)) {
      url.searchParams.delete('unlock'); // don't leave the key in the address bar
      return new Response(null, {
        status: 302,
        headers: {
          Location: url.toString(),
          'Set-Cookie': `${BYPASS_COOKIE}=${encodeURIComponent(key)}; Path=/; Max-Age=86400; HttpOnly; Secure; SameSite=Lax`,
          'Cache-Control': 'no-store',
        },
      });
    }

    const cookie = request.headers.get('cookie') || '';
    const match = cookie.match(new RegExp(`(?:^|;\\s*)${BYPASS_COOKIE}=([^;]*)`));
    if (match && safeEqual(decodeURIComponent(match[1]), key)) return;
  }

  // 503 rather than a 200 that happens to say "maintenance": it tells crawlers
  // this is temporary, so the maintenance copy is never indexed in place of
  // the real pages, and it is the honest answer to a monitor asking if the
  // service is up.
  const html = maintenancePage({ eta: MAINTENANCE.eta, etaAr: MAINTENANCE.etaAr });

  return new Response(html, {
    status: 503,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Retry-After': String(MAINTENANCE.retryAfterSeconds || 3600),
      // Without this the CDN or a browser can hold the 503 and keep showing it
      // after the site is back — the failure mode where turning maintenance
      // off appears not to work.
      'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0',
    },
  });
}
