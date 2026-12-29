import { useEffect, useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Film, Search } from "lucide-react";
import { ChannelCard } from "@/components/channel-card";
import { MovieLinkCard } from "@/components/listing-card";
import { PageHeader, SectionHeading } from "@/components/page-header";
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
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
      <PageHeader
        eyebrow="Movies"
        title="Movie channels"
        subtitle="Titles added in Admin open the original movie site in Chrome. Below that are live movie channels from the guide."
      />

      {added.length > 0 ? (
        <section className="mt-6">
          <SectionHeading eyebrow="Added by you" title="Movie sites" />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
            {added.map((item) => (
              <MovieLinkCard key={item.id} item={item} className="w-auto" />
            ))}
          </div>
        </section>
      ) : null}

      <div className="mt-6 rounded-card border border-line/80 bg-surface/70 p-4">
        <label className="block max-w-md text-xs font-semibold uppercase tracking-[0.14em] text-muted">
          Search titles
          <span className="relative mt-1.5 block">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted" />
            <input
              value={q}
              onChange={(event) => setQ(event.target.value)}
              placeholder="Channel name"
              className="field pl-10 font-normal normal-case tracking-normal"
            />
          </span>
        </label>
        <p className="mt-3 flex items-center gap-2 text-sm text-muted">
          <Film className="size-4 text-brass" />
          {catalog ? `${formatCount(list.length)} channels` : "Loading the full movie list…"}
          {mode === "india" ? " in India" : ""}
        </p>
      </div>

      {list.length === 0 ? (
        <div className="mt-8 rounded-card border border-dashed border-line bg-surface/50 px-6 py-14 text-center">
          <h2 className="text-2xl text-fg">Nothing in this shelf</h2>
          <p className="mt-2 text-muted">Try World mode or a shorter search.</p>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
          {visible.map((channel) => (
            <ChannelCard key={channel.id} channel={channel} className="w-auto" />
          ))}
        </div>
      )}
      {shown < list.length ? (
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setShown((count) => count + 48)}
            className="h-11 rounded-full border border-line bg-surface px-6 text-sm font-medium text-fg transition-colors hover:border-brass/50"
          >
            Show more
          </button>
        </div>
      ) : null}
    </div>
  );
}
