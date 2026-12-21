/**
 * YouTube link helpers for the creator sign-up (client-side checks only; the
 * team opens every link by hand, so this just catches typos and non-video links).
 */

const ID = /^[A-Za-z0-9_-]{11}$/;
const HOSTS = new Set([
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
  "music.youtube.com",
  "youtu.be",
]);

/** The 11-character video id from a watch, youtu.be, shorts, live or embed link; `null` if it isn't one. */
export function youtubeVideoId(value: string): string | null {
  const raw = value.trim();
  if (!raw) return null;
  let url: URL;
  try {
    url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
  } catch {
    return null;
  }
  if (!HOSTS.has(url.hostname.toLowerCase())) return null;
  const parts = url.pathname.split("/").filter(Boolean);
  const id =
    url.hostname === "youtu.be"
      ? parts[0]
      : parts[0] === "watch"
        ? url.searchParams.get("v")
        : ["shorts", "live", "embed"].includes(parts[0] ?? "")
          ? parts[1]
          : null;
  return id && ID.test(id) ? id : null;
}

/** Form message for a YouTube video link ("" when it's fine). */
export function youtubeUrlError(value: string): string {
  if (!value.trim()) return "Paste a link to one of your videos";
  return youtubeVideoId(value)
    ? ""
    : "Paste the link to one video, like youtube.com/watch?v=… or youtu.be/…";
}

/** A clean watch link for the lead sheet, or the trimmed input if it can't be parsed. */
export function youtubeWatchUrl(value: string): string {
  const id = youtubeVideoId(value);
  return id ? `https://www.youtube.com/watch?v=${id}` : value.trim();
}

/**
 * A channel the creator owns: `@handle`, `youtube.com/@handle`,
 * `youtube.com/channel/UC…`, `/c/name` or `/user/name`. Returns a clean
 * channel URL, or `null` if it isn't one.
 */
export function youtubeChannelUrl(value: string): string | null {
  const raw = value.trim();
  if (!raw) return null;
  const handle = /^@([A-Za-z0-9._-]{3,30})$/.exec(raw);
  if (handle) return `https://www.youtube.com/@${handle[1]}`;
  let url: URL;
  try {
    url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
  } catch {
    return null;
  }
  if (!HOSTS.has(url.hostname.toLowerCase()) || url.hostname === "youtu.be")
    return null;
  const [first, second] = url.pathname.split("/").filter(Boolean);
  if (first?.startsWith("@") && /^@[A-Za-z0-9._-]{3,30}$/.test(first))
    return `https://www.youtube.com/${first}`;
  if (first === "channel" && second && /^UC[A-Za-z0-9_-]{22}$/.test(second))
    return `https://www.youtube.com/channel/${second}`;
  if ((first === "c" || first === "user") && second)
    return `https://www.youtube.com/${first}/${second}`;
  return null;
}

/** Form message for the channel field ("" when it's fine). */
export function youtubeChannelError(value: string): string {
  if (!value.trim())
    return "Add your channel so we can check the video is yours";
  return youtubeChannelUrl(value)
    ? ""
    : "Paste your channel link or handle, like youtube.com/@yourchannel or @yourchannel";
}
