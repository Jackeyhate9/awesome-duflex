/**
 * Prevents javascript:/data:text/html protocol XSS when rendering user-edited JSON links or media URLs,
 * and normalizes leading `/images/...` or `/videos/...` to `./images/...` for GitHub Pages subpath compatibility.
 */
export function sanitizeUrl(rawUrl, fallback = '') {
  if (typeof rawUrl !== 'string') return fallback;
  const trimmed = rawUrl.trim();
  if (!trimmed) return fallback;
  if (/^\s*(javascript|vbscript|data:text\/html):/i.test(trimmed)) {
    return fallback;
  }
  if (/^\/(images|videos)\//i.test(trimmed)) {
    return `.${trimmed}`;
  }
  return trimmed;
}
