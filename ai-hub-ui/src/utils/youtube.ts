/**
 * Converts a YouTube link from the catalog into a safe embed URL, or returns null when the link
 * is not a recognisable YouTube video (the caller then falls back to a normal link).
 *
 * Supported: https://youtu.be/<id>, https://www.youtube.com/watch?v=<id>,
 *            https://www.youtube.com/shorts/<id>, /embed/<id>, /live/<id>
 * A start time (?t=78, ?t=1m18s, ?start=78) is kept. The embed uses the youtube-nocookie.com
 * domain, which sets no cookies until the visitor presses play.
 */

const VIDEO_ID = /^[A-Za-z0-9_-]{11}$/;

// "78" -> 78, "1m18s" -> 78, "1h2m3s" -> 3723
const parseStartSeconds = (value: string | null): number => {
  if (!value) return 0;
  if (/^\d+$/.test(value)) return Number(value);
  const match = /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/.exec(value);
  if (!match) return 0;
  const [, h = '0', m = '0', s = '0'] = match;
  return Number(h) * 3600 + Number(m) * 60 + Number(s);
};

export const getYouTubeEmbedUrl = (link?: string): string | null => {
  if (!link) return null;

  let url: URL;
  try {
    url = new URL(link.trim());
  } catch {
    return null;
  }
  if (url.protocol !== 'https:') return null;

  const host = url.hostname.toLowerCase().replace(/^(www\.|m\.)/, '');
  const parts = url.pathname.split('/').filter(Boolean);

  let id: string | null = null;
  if (host === 'youtu.be') {
    id = parts[0] ?? null;
  } else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    if (parts[0] === 'watch') id = url.searchParams.get('v');
    else if (['shorts', 'embed', 'live', 'v'].includes(parts[0])) id = parts[1] ?? null;
  }

  if (!id || !VIDEO_ID.test(id)) return null;

  const params = new URLSearchParams({ rel: '0' }); // rel=0: related videos come from the same channel
  const start = parseStartSeconds(url.searchParams.get('t') ?? url.searchParams.get('start'));
  if (start > 0) params.set('start', String(start));

  return `https://www.youtube-nocookie.com/embed/${id}?${params.toString()}`;
};
