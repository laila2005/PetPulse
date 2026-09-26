/**
 * Maintenance mode switch.
 *
 * Flip `enabled` and push — Vercel redeploys on push, so that is the whole
 * procedure. `npm run maintenance:on` / `npm run maintenance:off` edit this
 * file for you and print the commit to run.
 *
 * Deliberately a file in the repo rather than a Vercel environment variable:
 * an env var change needs the dashboard and a redeploy anyway, and this way
 * the state of the site is visible in git history — you can see when it went
 * down, when it came back, and who did it.
 */
export const MAINTENANCE = {
  enabled: false,

  // Shown under the headline. Keep it short and honest; an empty string just
  // omits the line rather than leaving a gap.
  eta: 'We expect to be back shortly.',
  etaAr: 'نتوقع العودة قريبًا.',

  // How long before a crawler or browser should try again, in seconds.
  // Sent as the Retry-After header alongside the 503.
  retryAfterSeconds: 3600,
};

/**
 * Anyone holding this key can browse the real site while maintenance is on:
 *   https://www.petpluse.com/?unlock=<key>
 * The key is stored in a cookie afterwards, so it is entered once per device.
 *
 * Set MAINTENANCE_BYPASS_KEY in the Vercel environment. Left unset, bypass is
 * off entirely — an unset secret must never mean "everyone gets in".
 */
export const BYPASS_COOKIE = 'pp_maint_bypass';
