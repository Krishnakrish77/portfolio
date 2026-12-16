const rawBase = import.meta.env.BASE_URL || '/';
const base = rawBase === '/' ? '' : `/${rawBase.replace(/^\/+|\/+$/g, '')}`;

/** Prefix an internal path with the configured Astro base path. */
export function url(path = '/'): string {
  if (!path || path === '/') return `${base}/`;
  if (
    /^(?:[a-z][a-z\d+.-]*:)?\/\//i.test(path) ||
    path.startsWith('#') ||
    path.startsWith('mailto:') ||
    path.startsWith('tel:')
  ) {
    return path;
  }
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${base}${normalized}`;
}

/** Build an absolute URL for canonical and social metadata. */
export function absoluteUrl(path: string, site: URL | string | undefined): string {
  return new URL(url(path), site ?? 'https://krishnakrish77.github.io').toString();
}

/** Check whether a route is active for navigation highlighting. */
export function isActivePath(pathname: string, target: string): boolean {
  const normalized = pathname.endsWith('/') ? pathname : `${pathname}/`;
  const targetPath = url(target);
  return normalized === targetPath || (targetPath !== url('/') && normalized.startsWith(targetPath));
}
