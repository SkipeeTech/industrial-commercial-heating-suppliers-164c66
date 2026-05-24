/**
 * Trust line items formatted as "Value | Label" (first pipe splits; remainder is label).
 */
export function parseTrustStatItem(item: string): { value: string; label: string } {
  const t = item.trim();
  if (!t) return { value: "", label: "" };
  const parts = t.split("|", 2);
  if (parts.length === 1) {
    return { value: parts[0] ?? "", label: "" };
  }
  return {
    value: (parts[0] ?? "").trim(),
    label: (parts[1] ?? "").trim(),
  };
}

export function trustItemsToStatRows(
  trustItems: string[] | undefined,
  maxCount = 3,
): { value: string; label: string }[] {
  return (trustItems ?? []).slice(0, maxCount).map(parseTrustStatItem);
}
