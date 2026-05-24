/**
 * Template copy — keep parsing aligned with lib/scrapers/import-pipeline/hours-extractor.ts
 */

export type BusinessHoursRow = { label: string; value: string };

const DAY_RANGE_RE =
  /(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun)(?:\s*[-–]\s*(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun))?/i;

const DAY_LABEL_SPLIT_RE =
  /((?:Mon|Tue|Wed|Thu|Fri|Sat|Sun)(?:\s*[-–]\s*(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun))?)\s*:\s*/gi;

function isDayLabelLine(line: string): boolean {
  return DAY_RANGE_RE.test(line) && !/\d{1,2}(?::\d{2})?\s*(?:am|pm|a\.m\.|p\.m\.)/i.test(line);
}

function parseSingleLineHours(text: string): BusinessHoursRow[] {
  const normalized = text.replace(/\s+/g, " ").trim();
  if (!normalized) return [];

  if (normalized.includes(";")) {
    const rows: BusinessHoursRow[] = [];
    for (const part of normalized.split(/\s*;\s*/).filter(Boolean)) {
      rows.push(...parseSingleLineHours(part));
    }
    if (rows.length > 0) return rows;
  }

  const matches = [...normalized.matchAll(DAY_LABEL_SPLIT_RE)];
  if (matches.length >= 1) {
    return matches.map((match, index) => {
      const start = match.index! + match[0].length;
      const end =
        index + 1 < matches.length ? matches[index + 1].index! : normalized.length;
      return {
        label: match[1].trim(),
        value: normalized.slice(start, end).trim().replace(/\s*;\s*$/, ""),
      };
    });
  }

  return [{ label: "Hours", value: normalized }];
}

function parseMultilineHours(text: string): BusinessHoursRow[] {
  const lines = text.split(/\n+/).map((line) => line.trim()).filter(Boolean);
  const rows: BusinessHoursRow[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const colonMatch = line.match(/^(.+?):\s*(.+)$/);
    if (colonMatch && DAY_RANGE_RE.test(colonMatch[1])) {
      rows.push({ label: colonMatch[1].trim(), value: colonMatch[2].trim() });
      continue;
    }
    if (isDayLabelLine(line) && i + 1 < lines.length) {
      rows.push({ label: line, value: lines[i + 1] });
      i += 1;
      continue;
    }
    if (line) rows.push({ label: "", value: line });
  }

  return rows.filter((row) => row.label || row.value);
}

const DEFAULT_ROWS: BusinessHoursRow[] = [
  { label: "Mon - Fri", value: "8:30 am - 1:00 pm, 2:00 pm - 5:00 pm" },
  { label: "Sat - Sun", value: "Closed" },
];

export function formatBusinessHoursRows(raw: unknown): BusinessHoursRow[] {
  if (Array.isArray(raw)) {
    const rows = raw
      .map((entry) => {
        if (entry && typeof entry === "object" && "dayLabel" in entry) {
          const e = entry as { dayLabel?: string; hours?: string };
          const label = e.dayLabel?.trim() || "";
          const value = e.hours?.trim() || "";
          if (!label && !value) return null;
          return { label, value };
        }
        return null;
      })
      .filter((row): row is BusinessHoursRow => Boolean(row));
    if (rows.length > 0) return rows;
  }

  if (typeof raw === "string" && raw.trim()) {
    const text = raw.trim();
    let rows = text.includes("\n") ? parseMultilineHours(text) : parseSingleLineHours(text);
    if (
      rows.length === 1 &&
      /(?:Sat|Sun)\s*[-–]/i.test(rows[0].value) &&
      rows[0].label
    ) {
      const reparsed = parseSingleLineHours(`${rows[0].label}: ${rows[0].value}`);
      if (reparsed.length > 1) rows = reparsed;
    }
    if (rows.length > 0) return rows;
  }

  return DEFAULT_ROWS;
}
