/**
 * Normalize hero video URLs for background playback (YouTube / Vimeo / file).
 */

const YOUTUBE_ID_RE =
  /(?:youtube\.com\/watch\?v=|youtube\.com\/embed\/|youtu\.be\/)([a-zA-Z0-9_-]{11})/;

export function getYouTubeVideoId(url: string): string | null {
  const match = url.trim().match(YOUTUBE_ID_RE);
  return match ? match[1] : null;
}

export function heroEmbedAutoplayUrl(url: string): string {
  const trimmed = url.trim();
  const ytId = getYouTubeVideoId(trimmed);
  if (ytId) {
    const params = new URLSearchParams({
      autoplay: "1",
      mute: "1",
      loop: "1",
      controls: "0",
      playsinline: "1",
      playlist: ytId,
      rel: "0",
      modestbranding: "1",
    });
    return `https://www.youtube.com/embed/${ytId}?${params.toString()}`;
  }

  if (/vimeo\.com/i.test(trimmed)) {
    try {
      const u = new URL(trimmed);
      const parts = u.pathname.split("/").filter(Boolean);
      const id = parts[parts.length - 1];
      if (id) {
        const params = new URLSearchParams({
          background: "1",
          autoplay: "1",
          loop: "1",
          muted: "1",
          autopause: "0",
        });
        return `https://player.vimeo.com/video/${id}?${params.toString()}`;
      }
    } catch {
      /* fall through */
    }
  }

  return trimmed;
}
