/** Open in new tab for external URLs and PDF downloads. */
export function isExternalGenericCtaLink(link: string): boolean {
  const t = link.trim();
  if (!t) return false;
  return /^https?:\/\//i.test(t) || /\.pdf(\?|#|$)/i.test(t);
}
