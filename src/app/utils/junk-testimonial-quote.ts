/** Runtime guard for scraped Duda JS / script blobs stored as testimonials. */
export function isJunkTestimonialQuote(quote: string | undefined): boolean {
  const q = (quote || "").trim();
  if (!q || q.length < 12) return true;
  if (
    /window\._currentDevice|window\.Parameters|SiteAlias|PublicationDate|ExternalUid|InitialPageUuid|UseGallery|SystemID|IsSiteMultilingual/i.test(
      q
    )
  ) {
    return true;
  }
  if (/^\s*(var|let|const|function)\s/.test(q)) return true;
  if (/atob\s*\(|DUDAONE|data-binding|<script/i.test(q)) return true;
  if (/Highbourne Group Ltd\s*\(the/i.test(q) && q.length < 120) return true;
  return false;
}
