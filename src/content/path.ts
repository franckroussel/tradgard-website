/** Normalise a URL path so "/mentor", "/mentor/", "/mentor.html" and "/index.html" compare equal to nav hrefs. */
export function normalisePath(pathname: string): string {
  const p = pathname.replace(/\.html$/, '').replace(/\/index$/, '/').replace(/\/$/, '');
  return p || '/';
}
