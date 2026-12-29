import { useEffect, useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { ChannelCard } from "@/components/channel-card";
import { Player } from "@/components/player";
import { FEATURED } from "@/data/featured";
import {
  categoryName,
  countryFlag,
  countryName,
  emptySearch,
  findCatalogChannel,
  seed,
  type Channel,
} from "@/lib/catalog";
import { listListings } from "@/lib/listings";
import { cn } from "@/lib/cn";
import { usePrefs } from "@/lib/prefs";
import { parseYoutube, youtubeEmbed } from "@/lib/youtube";

export const Route = createFileRoute("/channel/$id")({
  head: ({ params }) => ({
    meta: [{ title: `${decodeURIComponent(params.id)} — 803 Live Streem` }],
  }),
  component: ChannelPage,
});

function ChannelPage() {
  const { id: raw } = Route.useParams();
  const id = decodeURIComponent(raw);
  const custom = usePrefs((s) => s.custom);
  const favorites = usePrefs((s) => s.favorites);
  const toggleFavorite = usePrefs((s) => s.toggleFavorite);
  const local = custom.find((item) => item.id === id) ?? FEATURED.find((item) => item.id === id) ?? null;
  const [remote, setRemote] = useState<Channel | null>(null);
  const [checked, setChecked] = useState(Boolean(local));
  const [related, setRelated] = useState<Channel[]>([]);

  useEffect(() => {
    if (local) {
      setRemote(null);
      setChecked(true);
      const cat = local.categories[0];
      const seen = new Set<string>();
      const shelf = Object.values(seed.shelves)
        .flat()
        .filter((item) => {
          if (item.id === id || seen.has(item.id)) return false;
          if (cat && !item.categories.includes(cat)) return false;
          seen.add(item.id);
          return true;
        });
      setRelated(shelf.slice(0, 12));
      document.title = `${local.name} Live — 803 Live Streem`;
      return;
    }
    let cancel = false;
    setChecked(false);
    const listingId = id.startsWith("ytb-") ? Number(id.slice(4)) : NaN;
    const load = Number.isInteger(listingId)
      ? listListings().then((rows) => {
          const row = rows.find((item) => item.id === listingId && item.kind === "youtube");
          if (!row) return null;
          const yt = parseYoutube(row.url);
          if (!yt) return null;
          const channel: Channel = {
            id,
            name: row.name,
            country: "IN",
            categories: ["youtube"],
            quality: "YouTube",
            logo: row.poster,
            url: youtubeEmbed(yt),
            youtube: yt,
          };
          return channel;
        })
      : findCatalogChannel(id);
    void load.then((found) => {
      if (cancel) return;
      setRemote(found);
      setChecked(true);
      if (found) {
        document.title = `${found.name} Live — 803 Live Streem`;
        const cat = found.categories[0];
        const seen = new Set<string>();
        const shelf = Object.values(seed.shelves)
          .flat()
          .filter((item) => {
            if (item.id === id || seen.has(item.id)) return false;
            const match = cat ? item.categories.includes(cat) : item.country === found.country;
            if (!match) return false;
            seen.add(item.id);
            return true;
          });
        setRelated(shelf.slice(0, 12));
      }
    });
    return () => {
      cancel = true;
    };
  }, [id, local]);

  const channel = local ?? remote;
  const saved = favorites.includes(id);

  if (!channel && !checked) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-10">
        <p className="text-muted">Opening channel…</p>
      </div>
    );
  }

  if (!channel) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <h1 className="text-3xl text-fg">Channel not found</h1>
        <p className="mt-2 text-muted">It may have left the guide.</p>
        <Link to="/" className="mt-6 inline-flex h-11 items-center rounded-full bg-brass px-4 text-sm font-semibold text-brass-fg">
          Go home
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <Player channel={channel} />
      <div className="mt-5 flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-signal px-2.5 py-1 text-xs font-semibold text-signal-fg">Live</span>
            {channel.quality ? <span className="text-sm text-muted">{channel.quality}</span> : null}
            {channel.youtube ? <span className="text-sm text-muted">YouTube</span> : null}
          </div>
          <h1 className="mt-2 text-3xl text-fg">{channel.name}</h1>
          <p className="mt-1 text-muted">
            {countryFlag(channel.country)} {countryName(channel.country) || "Unknown country"}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {channel.categories.map((cat) => (
              <Link
                key={cat}
                to="/explore"
                search={{ ...emptySearch, category: cat }}
                className="rounded-full border border-line px-3 py-1 text-sm text-fg"
              >
                {categoryName(cat)}
              </Link>
            ))}
            {channel.country ? (
              <Link
                to="/explore"
                search={{ ...emptySearch, country: channel.country }}
                className="rounded-full border border-line px-3 py-1 text-sm text-fg"
              >
                More from {countryName(channel.country)}
              </Link>
            ) : null}
          </div>
        </div>
        <button
          type="button"
          onClick={() => toggleFavorite(channel.id)}
          className={cn(
            "inline-flex h-11 items-center gap-2 rounded-full border px-4 text-sm",
            saved ? "border-signal bg-signal text-signal-fg" : "border-line text-fg",
          )}
        >
          <Heart className={cn("size-4", saved && "fill-current")} />
          {saved ? "Saved" : "Save"}
        </button>
      </div>

      {related.length > 0 ? (
        <section className="mt-8">
          <h2 className="mb-3 text-2xl text-fg">More like this</h2>
          <div className="row-scroll">
            {related.map((item) => (
              <ChannelCard key={item.id} channel={item} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
