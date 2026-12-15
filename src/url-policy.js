/**
 * URLs the app may hand to the OS (shell.openExternal) or let a window open.
 * Only https links to Twitch and GitHub are allowed: anything else (file:, custom
 * protocols like ms-settings:, javascript:, other hosts) is refused.
 */

const ALLOWED_EXTERNAL_DOMAINS = ['twitch.tv', 'github.com'];

function isAllowedExternalUrl(raw) {
  if (typeof raw !== 'string' || raw.length > 2048) return false;
  let url;
  try {
    url = new URL(raw);
  } catch (e) {
    return false;
  }
  if (url.protocol !== 'https:') return false;
  if (url.username || url.password) return false;
  const host = url.hostname.toLowerCase();
  return ALLOWED_EXTERNAL_DOMAINS.some(domain => host === domain || host.endsWith(`.${domain}`));
}

module.exports = { isAllowedExternalUrl, ALLOWED_EXTERNAL_DOMAINS };
