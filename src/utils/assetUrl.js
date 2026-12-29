/**
 * Resolves a public asset path against Vite's configured BASE_URL
 * so images load on both root routes and sub-routes (e.g. /works).
 */
export function resolveAssetUrl(path) {
  if (!path) return path;
  if (/^(https?:)?\/\//.test(path) || path.startsWith('data:')) {
    return path;
  }
  const base = import.meta.env.BASE_URL || '/';
  return `${base}${path.replace(/^\.?\//, '')}`;
}
