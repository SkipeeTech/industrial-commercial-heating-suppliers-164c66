type GenericSection = {
  id?: string;
  title?: string;
};

function slugifyTitle(title: string): string {
  return title
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function makeUnique(base: string, seen: Set<string>): string {
  if (!seen.has(base)) {
    seen.add(base);
    return base;
  }
  let idx = 2;
  while (seen.has(`${base}-${idx}`)) {
    idx += 1;
  }
  const unique = `${base}-${idx}`;
  seen.add(unique);
  return unique;
}

export function resolveGenericAnchorIds(genericSections: GenericSection[] = []): string[] {
  const seen = new Set<string>();
  return genericSections.map((section, index) => {
    const existing = typeof section.id === "string" ? section.id.trim() : "";
    if (existing) {
      return makeUnique(existing, seen);
    }
    const title = typeof section.title === "string" ? section.title : "";
    const slug = slugifyTitle(title);
    return makeUnique(slug || `generic-${index + 1}`, seen);
  });
}
