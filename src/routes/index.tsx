import { Link, createFileRoute } from "@tanstack/react-router";
import { Play } from "lucide-react";
import { ChannelCard } from "@/components/channel-card";
import { MovieLinkCard } from "@/components/listing-card";
import { FEATURED, HERO_CHANNEL_ID } from "@/data/featured";
import {
  emptySearch,
  formatCount,
  seed,
  type CardChannel,
  type ExploreSearch,
} from "@/lib/catalog";
import { listListings } from "@/lib/listings";
import { usePrefs } from "@/lib/prefs";

export const Route = createFileRoute("/")({
  loader: () => listListings(),
  head: () => ({
    meta: [
      { title: "803 Live Streem — Free Live TV" },
      {
        name: "description",
        content: "Watch free live TV from India and around the world. Malayalam, news, sports, and movie channels.",
      },
    ],
  }),
  component: Home,
});

function Row({
  title,
  channels,
  search,
}: {
  title: string;
  channels: CardChannel[];
  search?: ExploreSearch;
}) {
  if (!channels.length) return null;
  return (
    <section className="mx-auto max-w-6xl px-4 py-3">
      <div className="mb-3 flex items-end justify-between gap-3">
        <h2 className="text-2xl text-fg">{title}</h2>
        {search ? (
          <Link to="/explore" search={search} className="text-sm text-brass">
            See all
          </Link>
        ) : (
          <Link to="/admin" className="text-sm text-brass">
            Add one
          </Link>
        )}
      </div>
      <div className="row-scroll">
        {channels.map((channel) => (
          <ChannelCard key={channel.id} channel={channel} />
        ))}
      </div>
    </section>
  );
}

function Home() {
  const mode = usePrefs((s) => s.mode);
  const custom = usePrefs((s) => s.custom);
  const rows = Route.useLoaderData();
  const india = mode === "india";
  const addedYoutube: CardChannel[] = (rows ?? [])
    .filter((row) => row.kind === "youtube")
    .map((row) => ({
      id: `ytb-${row.id}`,
      name: row.name,
      country: "IN",
      categories: ["youtube"],
      quality: "YouTube",
      logo: row.poster,
    }));
  const youtube = [
    ...addedYoutube,
    ...custom,
    ...FEATURED.filter((item) => !custom.some((entry) => entry.id === item.id)),
  ];
  const addedMovies = (rows ?? []).filter((row) => row.kind === "movie");
  const countries = [...seed.countries]
    .sort((a, b) => {
      if (india && a.code === "IN") return -1;
      if (india && b.code === "IN") return 1;
      return b.count - a.count;
    })
    .slice(0, 12);

  const quick = [
    { label: "Malayalam", hint: "Kerala TV", search: { ...emptySearch, q: "malayalam" } },
    { label: "News", hint: "Live headlines", search: { ...emptySearch, category: "news" } },
    { label: "Sports", hint: "Match day", search: { ...emptySearch, category: "sports" } },
    { label: "Movies", hint: "Film channels", search: { ...emptySearch, category: "movies" } },
  ];

  return (
    <div>
      <section className="mx-auto grid max-w-6xl gap-4 px-4 pt-6 md:grid-cols-5">
        <Link
          to="/explore"
          search={india ? { ...emptySearch, country: "IN" } : emptySearch}
          className="stage-grid relative overflow-hidden rounded-card border border-line bg-surface p-6 md:col-span-3 md:min-h-64 md:p-8"
        >
          <p className="text-sm tracking-wide text-brass uppercase">{india ? "India · Malayalam" : "Worldwide"}</p>
          <h1 className="mt-3 max-w-md text-4xl text-fg md:text-5xl">{india ? "Free Live TV" : "Live TV World"}</h1>
          <p className="mt-3 max-w-md text-muted">News, sports, movies, and Malayalam channels. No account needed.</p>
          <span className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-brass px-4 text-sm font-semibold text-brass-fg">
            Explore the guide
          </span>
        </Link>

        <Link
          to="/channel/$id"
          params={{ id: HERO_CHANNEL_ID }}
          className="flex flex-col justify-between rounded-card border border-line bg-surface-2 p-6 md:col-span-2"
        >
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-signal px-3 py-1 text-xs font-semibold tracking-wide text-signal-fg">
              <span className="size-1.5 rounded-full bg-signal-fg" />
              Live
            </span>
            <h2 className="mt-4 text-3xl text-fg">Big Boss Live</h2>
            <p className="mt-2 text-muted">Watch the live feed on YouTube.</p>
          </div>
          <span className="mt-6 inline-flex h-11 items-center gap-2 text-sm font-semibold text-fg">
            <Play className="size-4 fill-current" />
            Watch now
          </span>
        </Link>
      </section>

      <section className="mx-auto grid max-w-6xl grid-cols-2 gap-3 px-4 py-6 sm:grid-cols-4">
        {quick.map((item) => (
          <Link
            key={item.label}
            to="/explore"
            search={item.search}
            className="rounded-card border border-line bg-surface px-4 py-3"
          >
            <p className="font-medium text-fg">{item.label}</p>
            <p className="text-sm text-muted">{item.hint}</p>
          </Link>
        ))}
      </section>

      <section className="border-y border-line bg-surface">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-4 py-5 sm:grid-cols-4">
          {[
            [formatCount(seed.total), "Live channels"],
            [String(seed.countryTotal), "Countries"],
            [String(seed.categoryTotal), "Categories"],
            [india ? "India" : "World", "Mode"],
          ].map(([value, label]) => (
            <div key={label}>
              <p className="font-display text-2xl text-fg">{value}</p>
              <p className="text-sm text-muted">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {addedMovies.length > 0 ? (
        <section className="mx-auto max-w-6xl px-4 py-3">
          <div className="mb-3 flex items-end justify-between gap-3">
            <h2 className="text-2xl text-fg">Movies</h2>
            <Link to="/admin" className="text-sm text-brass">
              Admin
            </Link>
          </div>
          <div className="row-scroll">
            {addedMovies.map((item) => (
              <MovieLinkCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      ) : null}
      <Row title="YouTube lives" channels={youtube} />
      {india ? (
        <Row title="Malayalam channels" channels={seed.shelves.malayalam} search={{ ...emptySearch, q: "malayalam" }} />
      ) : null}
      <Row
        title={india ? "Popular in India" : "Popular worldwide"}
        channels={india ? seed.shelves.indiaPopular : seed.shelves.worldPopular}
        search={india ? { ...emptySearch, country: "IN" } : emptySearch}
      />

      <section className="mx-auto max-w-6xl px-4 py-3">
        <div className="mb-3 flex items-end justify-between">
          <h2 className="text-2xl text-fg">Categories</h2>
          <Link to="/explore" search={emptySearch} className="text-sm text-brass">
            See all
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {seed.categories.slice(0, 12).map((cat) => (
            <Link
              key={cat.id}
              to="/explore"
              search={{ ...emptySearch, category: cat.id }}
              className="rounded-card border border-line bg-surface px-4 py-3"
            >
              <p className="font-medium text-fg">{cat.name}</p>
              <p className="text-sm text-muted">{formatCount(cat.count)} channels</p>
            </Link>
          ))}
        </div>
      </section>

      <Row
        title={india ? "Indian news" : "News"}
        channels={india ? seed.shelves.indiaNews : seed.shelves.worldNews}
        search={{ ...emptySearch, category: "news", country: india ? "IN" : "" }}
      />
      <Row
        title={india ? "Indian sports" : "Sports"}
        channels={india ? seed.shelves.indiaSports : seed.shelves.worldSports}
        search={{ ...emptySearch, category: "sports", country: india ? "IN" : "" }}
      />
      <Row
        title={india ? "Indian entertainment" : "Entertainment"}
        channels={india ? seed.shelves.indiaEntertainment : seed.shelves.worldEntertainment}
        search={{ ...emptySearch, category: "entertainment", country: india ? "IN" : "" }}
      />
      <Row
        title={india ? "Indian movie channels" : "Movie channels"}
        channels={india ? seed.shelves.indiaMovies : seed.shelves.worldMovies}
        search={{ ...emptySearch, category: "movies", country: india ? "IN" : "" }}
      />

      <section className="mx-auto max-w-6xl px-4 py-4">
        <div className="mb-3 flex items-end justify-between">
          <h2 className="text-2xl text-fg">Browse by country</h2>
          <Link to="/explore" search={emptySearch} className="text-sm text-brass">
            See all
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {countries.map((country) => (
            <Link
              key={country.code}
              to="/explore"
              search={{ ...emptySearch, country: country.code }}
              className="flex items-center gap-3 rounded-card border border-line bg-surface px-4 py-3"
            >
              <span className="text-2xl" aria-hidden="true">
                {country.flag}
              </span>
              <span>
                <span className="block text-fg">{country.name}</span>
                <span className="text-sm text-muted">{formatCount(country.count)} channels</span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
