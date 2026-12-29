import { useState, type FormEvent } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { Plus, Trash2, Youtube } from "lucide-react";
import { PageHeader } from "@/components/page-header";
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
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
      <PageHeader
        eyebrow="On this device"
        title="Your YouTube channels"
        subtitle="Add a live or video from YouTube. It shows at the top of the guide and plays in the YouTube player. Nothing here is uploaded to a server."
      />

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <form onSubmit={onSubmit} className="rounded-card border border-line/80 bg-surface p-5 sm:p-6">
          <h2 className="flex items-center gap-2 text-xl text-fg">
            <Plus className="size-5 text-brass" />
            Add a channel
          </h2>
          <div className="mt-5 space-y-4">
            <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-muted">
              Name
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="field mt-1.5 font-normal normal-case tracking-normal"
                placeholder="Big Boss Live"
              />
            </label>
            <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-muted">
              YouTube URL or ID
              <input
                value={youtube}
                onChange={(event) => setYoutube(event.target.value)}
                className="field mt-1.5 font-normal normal-case tracking-normal"
                placeholder="https://www.youtube.com/watch?v=…"
              />
            </label>
            <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-muted">
              Logo URL (optional)
              <input
                value={logo}
                onChange={(event) => setLogo(event.target.value)}
                className="field mt-1.5 font-normal normal-case tracking-normal"
                placeholder="https://"
              />
            </label>
            {error ? <p className="rounded-xl border border-signal/30 bg-signal/10 px-3 py-2 text-sm text-signal">{error}</p> : null}
            {saved ? <p className="rounded-xl border border-brass/30 bg-brass/10 px-3 py-2 text-sm text-brass">{saved} added.</p> : null}
            <button
              type="submit"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-brass px-5 text-sm font-semibold text-brass-fg transition hover:brightness-110"
            >
              <Plus className="size-4" />
              Add channel
            </button>
          </div>
        </form>

        <div>
          <h2 className="text-xl text-fg">Saved by you</h2>
          {custom.length === 0 ? (
            <div className="mt-4 flex flex-col items-center rounded-card border border-dashed border-line bg-surface/50 px-6 py-12 text-center">
              <span className="grid size-12 place-items-center rounded-2xl bg-signal/15 text-signal">
                <Youtube className="size-5" />
              </span>
              <p className="mt-3 max-w-xs text-sm text-muted">
                No extra channels yet. Big Boss lives already sit on the home page.
              </p>
            </div>
          ) : (
            <ul className="mt-4 space-y-2.5">
              {custom.map((channel) => (
                <li
                  key={channel.id}
                  className="flex items-center justify-between gap-3 rounded-card border border-line/80 bg-surface px-4 py-3 transition-colors hover:border-brass/40"
                >
                  <Link to="/channel/$id" params={{ id: channel.id }} className="min-w-0">
                    <span className="block truncate font-semibold text-fg">{channel.name}</span>
                    <span className="text-xs text-muted">YouTube</span>
                  </Link>
                  <button
                    type="button"
                    aria-label={`Remove ${channel.name}`}
                    onClick={() => removeCustom(channel.id)}
                    className="grid size-10 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-signal/15 hover:text-signal"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
