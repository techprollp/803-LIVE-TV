import { useEffect, useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { ChannelCard } from "@/components/channel-card";
import { FEATURED } from "@/data/featured";
import { findCatalogChannel, seed, type Channel } from "@/lib/catalog";
import { usePrefs } from "@/lib/prefs";

export const Route = createFileRoute("/favorites")({
  head: () => ({
    meta: [{ title: "Favorites — 803 Live Streem" }],
  }),
  component: FavoritesPage,
});

const seedMap = new Map<string, Channel>();
for (const shelf of Object.values(seed.shelves)) {
  for (const channel of shelf) seedMap.set(channel.id, channel);
}
for (const channel of FEATURED) seedMap.set(channel.id, channel);

function FavoritesPage() {
  const ids = usePrefs((s) => s.favorites);
  const custom = usePrefs((s) => s.custom);
  const [extra, setExtra] = useState<Record<string, Channel>>({});

  useEffect(() => {
    let cancel = false;
    const missing = ids.filter((id) => !seedMap.has(id) && !custom.some((item) => item.id === id));
    void Promise.all(missing.map((id) => findCatalogChannel(id))).then((found) => {
      if (cancel) return;
      const next: Record<string, Channel> = {};
      for (const channel of found) {
        if (channel) next[channel.id] = channel;
      }
      setExtra(next);
    });
    return () => {
      cancel = true;
    };
  }, [ids, custom]);

  const channels = ids
    .map((id) => custom.find((item) => item.id === id) ?? seedMap.get(id) ?? extra[id])
    .filter((channel): channel is Channel => Boolean(channel));

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <p className="text-sm tracking-wide text-brass uppercase">Saved on this device</p>
      <h1 className="mt-1 text-4xl text-fg">Favorites</h1>
      {channels.length === 0 ? (
        <div className="mt-8 rounded-card border border-line bg-surface px-6 py-12 text-center">
          <h2 className="text-2xl text-fg">No favorites yet</h2>
          <p className="mt-2 text-muted">Open a channel and tap Save. The list stays in this browser.</p>
          <Link
            to="/"
            className="mt-6 inline-flex h-11 items-center rounded-full bg-brass px-4 text-sm font-semibold text-brass-fg"
          >
            Browse channels
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {channels.map((channel) => (
            <ChannelCard key={channel.id} channel={channel} className="w-auto" />
          ))}
        </div>
      )}
    </div>
  );
}
