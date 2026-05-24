/**
 * Template copy — keep in sync with lib/scrapers/import-pipeline/address-utils.ts
 */

const UK_POSTCODE_RE = /\b([A-Z]{1,2}\d[\dA-Z]?\s*\d[A-Z]{2})\b/i;

const MARKETING_PHRASE_RE =
  /\b(?:your home|get in touch|free consultation|contact us(?:\s+today)?|call us(?:\s+today)?|reach out(?:\s+to us)?)[^.!?]{0,160}[.!?]?\s*/gi;

const ADDRESS_START_RES = [
  /\bAddress\s*:\s*/i,
  /\b(?:Unit|Suite|Flat|Office)\s+\d+[A-Z]?\b/i,
  /\bE\d+[A-Z]?\s+/i,
  /\b\d{1,4}[A-Z]?\s+[A-Z]/i,
];

function stripLeadingCompanyName(s: string): string {
  return s
    .replace(/^[A-Z0-9][^,]{2,}?\s+(?:Ltd|Limited|PLC|LLP)\.?\s*,\s*/i, "")
    .trim();
}

function stripContactNoise(s: string): string {
  let out = s;
  out = out.replace(/\b(?:telephone|freephone|phone|tel|email|call us)\s*:\s*/gi, "");
  out = out.replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, "");
  out = out.replace(/\b(?:0\d{2,4}[\s-]?\d{3,4}[\s-]?\d{3,4}|\+44[\d\s]{9,14})\b/g, "");
  out = out.replace(/\b\d{2,4}(?=(?:Email|Address|Tel|Phone):)/gi, "");
  out = out.replace(/\b(?:Email|Address|Tel|Phone)\s*:/gi, "");
  return out.replace(/\s+/g, " ").trim();
}

function stripMarketingCopy(s: string): string {
  return s.replace(MARKETING_PHRASE_RE, "").replace(/\s+/g, " ").trim();
}

function findAddressStartIndex(text: string, postcodeIndex: number): number {
  const before = text.slice(0, postcodeIndex);
  let last = Math.max(0, postcodeIndex - 100);
  for (const re of ADDRESS_START_RES) {
    const flags = re.flags.includes("g") ? re.flags : `${re.flags}g`;
    const r = new RegExp(re.source, flags);
    let m: RegExpExecArray | null;
    while ((m = r.exec(before)) !== null) {
      if (m.index === undefined) continue;
      const pos = /^Address\s*:/i.test(m[0]) ? m.index + m[0].length : m.index;
      if (pos >= last) last = pos;
    }
  }
  return last;
}

function formatGluedAddressParts(s: string): string {
  let out = s;
  out = out.replace(
    /\b(Business Centre|Industrial Estate|Trading Estate|Retail Park|Business Park)(?=[A-Z])/gi,
    "$1, "
  );
  out = out.replace(
    /\b(Road|Street|Lane|Way|Avenue|Drive|Close|Court|Place|Terrace|Gardens|Hill|Park|Square|Grove|Crescent)(?=[A-Z][a-z])/gi,
    "$1, "
  );
  return out.replace(/,\s*,/g, ", ").replace(/\s+/g, " ").trim();
}

function normalizeUkPostcodeInString(s: string): string {
  return s.replace(UK_POSTCODE_RE, (m) => {
    const parts = m.trim().toUpperCase().split(/\s+/);
    if (parts.length >= 2) {
      return `${parts.slice(0, -1).join(" ")} ${parts[parts.length - 1]}`;
    }
    return m.toUpperCase();
  });
}

function extractAroundPostcode(s: string): string {
  const match = s.match(UK_POSTCODE_RE);
  if (!match || match.index === undefined) return s;
  const end = match.index + match[0].length;
  const start = findAddressStartIndex(s, match.index);
  let core = s.slice(start, end).trim();
  core = core.replace(/^address\s*:\s*/i, "").trim();
  return core;
}

function sanitizeBusinessAddress(raw?: string): string | undefined {
  if (!raw?.trim()) return undefined;

  let s = raw.replace(/\s+/g, " ").trim();
  s = stripContactNoise(s);
  s = stripMarketingCopy(s);

  const afterLabel = s.match(/\baddress\s*:\s*(.+)$/i);
  if (afterLabel) s = afterLabel[1].trim();

  s = s.replace(/\s+[A-Z][^,]{4,40},\s*registered\s+as\s+a\s+limited.*$/i, "").trim();
  s = stripLeadingCompanyName(s);
  s = stripContactNoise(s);
  s = stripMarketingCopy(s);

  if (UK_POSTCODE_RE.test(s)) {
    s = extractAroundPostcode(s);
  }

  s = formatGluedAddressParts(s);
  s = normalizeUkPostcodeInString(s);
  s = s.replace(/([A-Za-z]{2,})(\d{3,})/g, "$1 $2").trim();
  s = stripLeadingCompanyName(s);

  return s.length >= 8 ? s : undefined;
}

export function resolveRawBusinessAddress(siteData: {
  businessAddress?: unknown;
  business_address?: unknown;
  location?: unknown;
  businessDetails?: { businessAddress?: unknown };
}): string {
  const candidates = [
    siteData.businessAddress,
    siteData.business_address,
    siteData.location,
    siteData.businessDetails?.businessAddress,
  ];
  for (const c of candidates) {
    if (typeof c === "string" && c.trim()) return c.trim();
  }
  return "";
}

/** Readable multi-line address for contact/footer UI. Never drops non-empty input. */
export function formatBusinessAddressForDisplay(address?: string): string {
  const raw = typeof address === "string" ? address.replace(/\s+/g, " ").trim() : "";
  if (!raw) return "";

  const cleaned = sanitizeBusinessAddress(raw);
  const source = cleaned || raw;
  const parts = source.split(/\s*,\s*/).filter(Boolean);
  if (parts.length >= 2 && UK_POSTCODE_RE.test(parts[parts.length - 1] ?? "")) {
    const postcode = parts.pop()!;
    const town = parts.pop()!;
    parts.push(`${town}, ${postcode}`);
  }
  const formatted = parts.join("\n").trim();
  return formatted || raw;
}
