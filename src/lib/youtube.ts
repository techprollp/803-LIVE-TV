export type YoutubeRef = { type: "video" | "channel"; id: string };

const EMBED_QUERY =
  "autoplay=1&rel=0&modestbranding=1&playsinline=1&fs=1&controls=1&iv_load_policy=3";

export function parseYoutube(input: string): YoutubeRef | null {
  const value = input.trim();
  if (!value) return null;
  if (/^[a-zA-Z0-9_-]{11}$/.test(value)) return { type: "video", id: value };
  if (/^UC[a-zA-Z0-9_-]{22}$/.test(value)) return { type: "channel", id: value };
  const channelLive = value.match(/youtube\.com\/embed\/live_stream\?channel=(UC[a-zA-Z0-9_-]{22})/i);
  if (channelLive) return { type: "channel", id: channelLive[1] };
  const channelParam = value.match(/[?&]channel=(UC[a-zA-Z0-9_-]{22})/i);
  if (channelParam) return { type: "channel", id: channelParam[1] };
  const channelPage = value.match(/youtube\.com\/channel\/(UC[a-zA-Z0-9_-]{22})/i);
  if (channelPage) return { type: "channel", id: channelPage[1] };
  const video = value.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/live\/)([a-zA-Z0-9_-]{11})/i,
  );
  if (video) return { type: "video", id: video[1] };
  return null;
}

export function youtubeEmbed(yt: YoutubeRef): string {
  if (yt.type === "channel") {
    return `https://www.youtube.com/embed/live_stream?channel=${encodeURIComponent(yt.id)}&${EMBED_QUERY}`;
  }
  return `https://www.youtube.com/embed/${encodeURIComponent(yt.id)}?${EMBED_QUERY}`;
}

export function safeHttps(url: string): string {
  try {
    const parsed = new URL(url);
    if (parsed.protocol === "https:") return url;
  } catch {
    return "";
  }
  return "";
}
