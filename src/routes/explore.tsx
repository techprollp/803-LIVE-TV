import { useEffect, useMemo, useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { Compass, RotateCcw } from "lucide-react";
import { ChannelCard } from "@/components/channel-card";
import { PageHeader } from "@/components/page-header";
import { FEATURED } from "@/data/featured";
import {
  categoryName,
  countryName,
  emptySearch,
  formatCount,
  loadCatalog,
  rowToChannel,
  seed,
  type Channel,
  type ExploreSearch,
} from "@/lib/catalog";
import { usePrefs } from "@/lib/prefs";

const PAGE_SIZE = 48;

export const Route = createFileRoute("/explore")({
  validateSearch: (search: Record<string, unknown>): ExploreSearch => ({
    q: typeof search.q === "string" ? search.q : "",
    country: typeof search.country === "string" ? search.country.toUpperCase() : "",
    category: typeof search.category === "string" ? search.category.toLowerCase() : "",
    page: Math.max(1, Number(search.page) || 1),
  }),
  head: () => ({
    meta: [{ title: "Explore channels — 803 Live Streem" }],
  }),
  component: ExplorePage,
});

function ExplorePage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const mode = usePrefs((s) => s.mode);
  const custom = usePrefs((s) => s.custom);
  const [catalog, setCatalog] = useState<Channel[] | null>(null);
  const [q, setQ] = useState(search.q);

  useEffect(() => {
    let cancel = false;
    void loadCatalog().then((file) => {
      if (!cancel) setCatalog(file.channels.map(rowToChannel));
    });
    return () => {
      cancel = true;
    };
  }, []);

  useEffect(() => {
    setQ(search.q);
  }, [search.q]);

  useEffect(() => {
    const handle = window.setTimeout(() => {
      if (q !== search.q) {
        void navigate({ search: { ...search, q, page: 1 } });
      }
    }, 250);
    return () => window.clearTimeout(handle);
  }, [q, navigate, search]);

  const filtered = useMemo(() => {
    const extras = [...custom, ...FEATURED];
    const base = catalog ?? [];
    const seen = new Set<string>();
    const all: Channel[] = [];
    for (const channel of [...extras, ...base]) {
      if (seen.has(channel.id)) continue;
      seen.add(channel.id);
      all.push(channel);
    }
    const query = search.q.trim().toLowerCase();
    const hits = all.filter((channel) => {
      if (search.country && channel.country !== search.country) return false;
      if (search.category && !channel.categories.includes(search.category)) return false;
      if (query && !`${channel.name} ${channel.id}`.toLowerCase().includes(query)) return false;
      return true;
    });
    if (mode === "india" && !search.country) {
      hits.sort((a, b) => {
        const ai = a.country === "IN" ? 0 : 1;
        const bi = b.country === "IN" ? 0 : 1;
        if (ai !== bi) return ai - bi;
        return a.name.localeCompare(b.name);
      });
    } else {
      hits.sort((a, b) => a.name.localeCompare(b.name));
    }
    return hits;
  }, [catalog, custom, mode, search.category, search.country, search.q]);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const page = Math.min(search.page, pages);
  const slice = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const title = search.category
    ? categoryName(search.category)
    : search.country
      ? countryName(search.country)
      : search.q
        ? `Results for “${search.q}”`
        : "Explore channels";
  const hasFilters = Boolean(search.q || search.country || search.category);

  function patch(partial: Partial<ExploreSearch>) {
    void navigate({ search: { ...search, ...partial, page: partial.page ?? 1 } });
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
      <PageHeader
        eyebrow="Guide"
        title={title}
        subtitle={
          catalog
            ? `${formatCount(filtered.length)} channels${mode === "india" && !search.country ? " · India first" : ""}`
            : "Loading the full guide…"
        }
        actions={
          hasFilters ? (
            <button
              type="button"
              onClick={() => patch(emptySearch)}
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-line bg-surface px-4 text-sm text-fg transition-colors hover:border-brass/50"
            >
              <RotateCcw className="size-3.5" />
              Clear filters
            </button>
          ) : undefined
        }
      />

      <div className="mt-5 grid gap-3 rounded-card border border-line/80 bg-surface/70 p-4 md:grid-cols-3">
        <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-muted">
          Search
          <input
            value={q}
            onChange={(event) => setQ(event.target.value)}
            placeholder="Channel name"
            className="field mt-1.5 font-normal normal-case tracking-normal"
          />
        </label>
        <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-muted">
          Country
          <select
            value={search.country}
            onChange={(event) => patch({ country: event.target.value })}
            className="field mt-1.5 font-normal normal-case tracking-normal"
          >
            <option value="">All countries</option>
            {seed.countries.map((country) => (
              <option key={country.code} value={country.code}>
                {country.name} ({country.count})
              </option>
            ))}
          </select>
        </label>
        <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-muted">
          Category
          <select
            value={search.category}
            onChange={(event) => patch({ category: event.target.value })}
            className="field mt-1.5 font-normal normal-case tracking-normal"
          >
            <option value="">All categories</option>
            <option value="youtube">YouTube</option>
            {seed.categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name} ({cat.count})
              </option>
            ))}
          </select>
        </label>
      </div>

      {catalog === null ? (
        <div className="mt-8 flex items-center gap-3 text-muted">
          <Compass className="size-5 animate-pulse text-brass" />
          Loading the full guide…
        </div>
      ) : slice.length === 0 ? (
        <div className="mt-8 rounded-card border border-dashed border-line bg-surface/50 px-6 py-14 text-center">
          <h2 className="text-2xl text-fg">No channels match</h2>
          <p className="mt-2 text-muted">Try another name, country, or category.</p>
          {hasFilters ? (
            <button
              type="button"
              onClick={() => patch(emptySearch)}
              className="mt-6 inline-flex h-11 items-center rounded-full bg-brass px-5 text-sm font-semibold text-brass-fg"
            >
              Reset all filters
            </button>
          ) : null}
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
          {slice.map((channel) => (
            <ChannelCard key={channel.id} channel={channel} className="w-auto" />
          ))}
        </div>
      )}

      {pages > 1 ? (
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => patch({ ...search, page: page - 1 })}
            className="h-11 rounded-full border border-line bg-surface px-5 text-sm font-medium text-fg transition-colors hover:border-brass/50 disabled:opacity-40"
          >
            Previous
          </button>
          <span className="rounded-full bg-surface-2 px-4 py-2 text-sm text-muted">
            Page {page} of {pages}
          </span>
          <button
            type="button"
            disabled={page >= pages}
            onClick={() => patch({ ...search, page: page + 1 })}
            className="h-11 rounded-full border border-line bg-surface px-5 text-sm font-medium text-fg transition-colors hover:border-brass/50 disabled:opacity-40"
          >
            Next
          </button>
        </div>
      ) : null}

      <p className="mt-8 text-center text-sm text-muted">
        Looking for a film channel?{" "}
        <Link to="/movies" className="font-medium text-brass hover:underline">
          Open movie channels
        </Link>
      </p>
    </div>
  );
}
