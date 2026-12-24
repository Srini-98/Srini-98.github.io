export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (!path || path === '/') {
    return base ? `${base}/` : '/';
  }
  if (path.startsWith('#')) {
    return `${base}/${path}`;
  }
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}
