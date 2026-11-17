/** Prefix an internal path with the configured `base`, so links never break. */
export function href(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, "");
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Normalised pathname without base or trailing slash, for active-link checks. */
export function routeOf(pathname: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, "");
  let p = pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
  p = p.replace(/index\.html$/, "").replace(/\/+$/, "");
  return p === "" ? "/" : p;
}
