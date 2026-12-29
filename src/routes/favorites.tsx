import { useEffect, useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { ChannelCard } from "@/components/channel-card";
import { PageHeader } from "@/components/page-header";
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
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
      <PageHeader
        eyebrow="Saved on this device"
        title="Favorites"
        subtitle={
          channels.length > 0
            ? `${channels.length} saved ${channels.length === 1 ? "channel" : "channels"} on this browser.`
            : "Your saved channels appear here. They stay in this browser."
        }
      />
      {channels.length === 0 ? (
        <div className="mt-8 flex flex-col items-center rounded-card border border-dashed border-line bg-surface/50 px-6 py-14 text-center">
          <span className="grid size-14 place-items-center rounded-2xl bg-signal/15 text-signal">
            <Heart className="size-6" />
          </span>
          <h2 className="mt-4 text-2xl text-fg">No favorites yet</h2>
          <p className="mt-2 max-w-sm text-muted">Open a channel and tap Save. The list stays in this browser.</p>
          <Link
            to="/"
            className="mt-6 inline-flex h-11 items-center rounded-full bg-brass px-5 text-sm font-semibold text-brass-fg transition hover:brightness-110"
          >
            Browse channels
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
          {channels.map((channel) => (
            <ChannelCard key={channel.id} channel={channel} className="w-auto" />
          ))}
        </div>
      )}
    </div>
  );
}
