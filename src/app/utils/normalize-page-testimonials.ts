export type PageTestimonial = {
  quote: string;
  author?: string;
  role?: string;
};

export function normalizePageTestimonials(
  raw: unknown
): Record<string, PageTestimonial> {
  if (raw == null) return {};

  if (Array.isArray(raw)) {
    const out: Record<string, PageTestimonial> = {};
    for (const item of raw) {
      if (!item || typeof item !== "object") continue;
      const row = item as Record<string, unknown>;
      const pageId = typeof row.pageId === "string" ? row.pageId.trim() : "";
      const quote = typeof row.quote === "string" ? row.quote.trim() : "";
      if (!pageId || !quote) continue;
      out[pageId] = {
        quote,
        author:
          typeof row.author === "string" && row.author.trim()
            ? row.author.trim()
            : undefined,
        role:
          typeof row.role === "string" && row.role.trim() ? row.role.trim() : undefined,
      };
    }
    return out;
  }

  if (typeof raw === "object") {
    const out: Record<string, PageTestimonial> = {};
    for (const [key, val] of Object.entries(raw as Record<string, unknown>)) {
      if (!val || typeof val !== "object") continue;
      const row = val as Record<string, unknown>;
      const nestedPageId = typeof row.pageId === "string" ? row.pageId.trim() : "";
      const pageId = nestedPageId || key.trim();
      const quote = typeof row.quote === "string" ? row.quote.trim() : "";
      if (!pageId || !quote) continue;
      out[pageId] = {
        quote,
        author:
          typeof row.author === "string" && row.author.trim()
            ? row.author.trim()
            : undefined,
        role:
          typeof row.role === "string" && row.role.trim() ? row.role.trim() : undefined,
      };
    }
    return out;
  }

  return {};
}

type PageRow = { id?: string; path?: string };

export function resolvePageTestimonial(
  raw: unknown,
  pageId: string,
  pages?: PageRow[]
): PageTestimonial | undefined {
  const map = normalizePageTestimonials(raw);
  const direct = map[pageId];
  if (direct?.quote) return direct;

  const lower = pageId.toLowerCase();
  for (const [key, value] of Object.entries(map)) {
    if (key.toLowerCase() === lower && value.quote) return value;
  }

  const page = pages?.find((p) => p.id === pageId);
  if (page?.path) {
    const fromPath =
      page.path === "/" || page.path === ""
        ? "home"
        : page.path.replace(/^\//, "").replace(/\//g, "-");
    if (map[fromPath]?.quote) return map[fromPath];
  }

  return undefined;
}
