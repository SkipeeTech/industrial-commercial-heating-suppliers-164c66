const IMAGE_PATH_EXT_RE = /\.(avif|webp|png|jpe?g|gif|svg)(\?.*)?$/i;

function isAbsoluteHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export function isLikelyImageUrl(value: unknown): boolean {
  if (typeof value !== "string") return false;
  const url = value.trim();
  if (!url) return false;

  if (url.startsWith("data:image/")) return true;
  if (url.startsWith("blob:")) return true;
  if (isAbsoluteHttpUrl(url)) return true;

  // For local/root-relative URLs, require an image file extension
  if (url.startsWith("/")) {
    return IMAGE_PATH_EXT_RE.test(url);
  }

  return false;
}

export function sanitizeImageUrl(value: unknown): string {
  return isLikelyImageUrl(value) ? String(value).trim() : "";
}

