// Single source of truth for externally-hosted media (Cloudflare R2).
// Videos, heavy images and brand assets no longer live in this repository —
// they are served from the R2 bucket `xennials-media` via MEDIA_BASE_URL.
// Override per-environment with REACT_APP_MEDIA_BASE_URL (.env).
export const MEDIA_BASE_URL =
  process.env.REACT_APP_MEDIA_BASE_URL || 'https://media.techstarz101.com';

/**
 * Build an absolute URL for a media asset.
 * Accepts repo-style public paths ('/videos/x.mp4', 'assets/images/y.png')
 * and passes through absolute URLs untouched.
 */
export function mediaUrl(path) {
  if (!path) return path;
  if (/^https?:\/\//i.test(path)) return path;
  return `${MEDIA_BASE_URL}${path.startsWith('/') ? '' : '/'}${path}`;
}
