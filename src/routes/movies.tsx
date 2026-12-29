import { useEffect, useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ChannelCard } from "@/components/channel-card";
import { MovieLinkCard } from "@/components/listing-card";
import { formatCount, loadCatalog, rowToChannel, seed, type Channel } from "@/lib/catalog";
import { listListings } from "@/lib/listings";
import { usePrefs } from "@/lib/prefs";

export const Route = createFileRoute("/movies")({
  loader: () => listListings(),
  head: () => ({
    meta: [
      { title: "Movie channels — 803 Live Streem" },
      { name: "description", content: "Live movie channels from the public TV guide." },
    ],
  }),
  component: MoviesPage,
});

function MoviesPage() {
  const mode = usePrefs((s) => s.mode);
  const [catalog, setCatalog] = useState<Channel[] | null>(null);
  const [q, setQ] = useState("");
  const [shown, setShown] = useState(48);
  const rows = Route.useLoaderData();
  const added = (rows ?? []).filter((row) => row.kind === "movie");
  const seeded = mode === "india" ? seed.shelves.indiaMovies : seed.shelves.worldMovies;

  useEffect(() => {
    let cancel = false;
    void loadCatalog().then((file) => {
      if (cancel) return;
      setCatalog(file.channels.map(rowToChannel).filter((channel) => channel.categories.includes("movies")));
    });
    return () => {
      cancel = true;
    };
  }, []);

  useEffect(() => {
    setShown(48);
  }, [q, mode]);

  const list = useMemo(() => {
    const source = catalog ?? seeded;
    const query = q.trim().toLowerCase();
    return source
      .filter((channel) => {
        if (mode === "india" && catalog && channel.country !== "IN") return false;
        if (query && !channel.name.toLowerCase().includes(query)) return false;
        return true;
      })
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [catalog, mode, q, seeded]);

  const visible = list.slice(0, shown);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <p className="text-sm tracking-wide text-brass uppercase">Movies</p>
      <h1 className="mt-1 text-4xl text-fg">Movie channels</h1>
      <p className="mt-2 max-w-2xl text-muted">
        Titles added in Admin open the original movie site in Chrome. Below that are live movie channels from the guide.
      </p>
      {added.length > 0 ? (
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {added.map((item) => (
            <MovieLinkCard key={item.id} item={item} className="w-auto" />
          ))}
        </div>
      ) : null}
      <label className="mt-5 block max-w-md text-sm text-muted">
        Search titles
        <input
          value={q}
          onChange={(event) => setQ(event.target.value)}
          placeholder="Channel name"
          className="mt-1 h-11 w-full rounded-xl border border-line bg-surface px-3 text-fg"
        />
      </label>
      <p className="mt-4 text-sm text-muted">
        {catalog ? `${formatCount(list.length)} channels` : "Loading the full movie list…"}
        {mode === "india" ? " in India" : ""}
      </p>
      {list.length === 0 ? (
        <div className="mt-8 rounded-card border border-line bg-surface px-6 py-12 text-center">
          <h2 className="text-2xl text-fg">Nothing in this shelf</h2>
          <p className="mt-2 text-muted">Try World mode or a shorter search.</p>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {visible.map((channel) => (
            <ChannelCard key={channel.id} channel={channel} className="w-auto" />
          ))}
        </div>
      )}
      {shown < list.length ? (
        <button
          type="button"
          onClick={() => setShown((count) => count + 48)}
          className="mt-6 h-11 rounded-full border border-line px-4 text-sm text-fg"
        >
          Show more
        </button>
      ) : null}
    </div>
  );
}
