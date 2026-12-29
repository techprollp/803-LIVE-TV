import { useState, type FormEvent } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { Trash2 } from "lucide-react";
import type { Channel } from "@/lib/catalog";
import { usePrefs } from "@/lib/prefs";
import { parseYoutube, safeHttps, youtubeEmbed } from "@/lib/youtube";

export const Route = createFileRoute("/studio")({
  head: () => ({
    meta: [{ title: "Your channels — 803 Live Streem" }],
  }),
  component: StudioPage,
});

function StudioPage() {
  const custom = usePrefs((s) => s.custom);
  const addCustom = usePrefs((s) => s.addCustom);
  const removeCustom = usePrefs((s) => s.removeCustom);
  const [name, setName] = useState("");
  const [youtube, setYoutube] = useState("");
  const [logo, setLogo] = useState("");
  const [error, setError] = useState("");
  const [saved, setSaved] = useState("");

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    setSaved("");
    const parsed = parseYoutube(youtube);
    if (!name.trim()) {
      setError("Give the channel a name.");
      return;
    }
    if (!parsed) {
      setError("Paste a YouTube watch link, live link, video ID, or channel ID.");
      return;
    }
    const channel: Channel = {
      id: `yt_${parsed.type === "channel" ? "ch_" : ""}${parsed.id}`,
      name: name.trim(),
      country: "IN",
      categories: ["youtube"],
      quality: "YouTube",
      logo: logo.trim() ? safeHttps(logo.trim()) : "",
      url: youtubeEmbed(parsed),
      youtube: parsed,
    };
    if (logo.trim() && !channel.logo) {
      setError("Logo must be an https link, or leave it blank.");
      return;
    }
    addCustom(channel);
    setError("");
    setSaved(channel.name);
    setName("");
    setYoutube("");
    setLogo("");
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-6 lg:grid-cols-2">
      <div>
        <p className="text-sm tracking-wide text-brass uppercase">On this device</p>
        <h1 className="mt-1 text-4xl text-fg">Your YouTube channels</h1>
        <p className="mt-2 text-muted">
          Add a live or video from YouTube. It shows at the top of the guide and plays in the YouTube player. Nothing here is uploaded to a server.
        </p>
        <form onSubmit={onSubmit} className="mt-6 space-y-3">
          <label className="block text-sm text-muted">
            Name
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="mt-1 h-11 w-full rounded-xl border border-line bg-surface px-3 text-fg"
              placeholder="Big Boss Live"
            />
          </label>
          <label className="block text-sm text-muted">
            YouTube URL or ID
            <input
              value={youtube}
              onChange={(event) => setYoutube(event.target.value)}
              className="mt-1 h-11 w-full rounded-xl border border-line bg-surface px-3 text-fg"
              placeholder="https://www.youtube.com/watch?v=…"
            />
          </label>
          <label className="block text-sm text-muted">
            Logo URL (optional)
            <input
              value={logo}
              onChange={(event) => setLogo(event.target.value)}
              className="mt-1 h-11 w-full rounded-xl border border-line bg-surface px-3 text-fg"
              placeholder="https://"
            />
          </label>
          {error ? <p className="text-sm text-signal">{error}</p> : null}
          {saved ? <p className="text-sm text-brass">{saved} added.</p> : null}
          <button type="submit" className="h-11 rounded-full bg-brass px-5 text-sm font-semibold text-brass-fg">
            Add channel
          </button>
        </form>
      </div>
      <div>
        <h2 className="text-2xl text-fg">Saved by you</h2>
        {custom.length === 0 ? (
          <p className="mt-3 text-muted">No extra channels yet. Big Boss lives already sit on the home page.</p>
        ) : (
          <ul className="mt-4 space-y-2">
            {custom.map((channel) => (
              <li key={channel.id} className="flex items-center justify-between gap-3 rounded-card border border-line bg-surface px-4 py-3">
                <Link to="/channel/$id" params={{ id: channel.id }} className="min-w-0">
                  <span className="block truncate text-fg">{channel.name}</span>
                  <span className="text-sm text-muted">YouTube</span>
                </Link>
                <button
                  type="button"
                  aria-label={`Remove ${channel.name}`}
                  onClick={() => removeCustom(channel.id)}
                  className="grid size-11 shrink-0 place-items-center text-muted"
                >
                  <Trash2 className="size-4" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
