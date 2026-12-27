/**
 * Prevents javascript:/data:text/html protocol XSS when rendering user-edited JSON links or media URLs.
 */
export function sanitizeUrl(rawUrl, fallback = '') {
  if (typeof rawUrl !== 'string') return fallback;
  const trimmed = rawUrl.trim();
  if (!trimmed) return fallback;
  if (/^\s*(javascript|vbscript|data:text\/html):/i.test(trimmed)) {
    return fallback;
  }
  return trimmed;
}
