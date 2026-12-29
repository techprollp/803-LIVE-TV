import { Link, createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Baby,
  Clapperboard,
  Compass,
  Film,
  Globe2,
  Music2,
  Newspaper,
  Play,
  Sparkles,
  Trophy,
  Tv,
  type LucideIcon,
} from "lucide-react";
import { ChannelCard } from "@/components/channel-card";
import { MovieLinkCard } from "@/components/listing-card";
import { SectionHeading } from "@/components/page-header";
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

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  news: Newspaper,
  sports: Trophy,
  movies: Film,
  entertainment: Sparkles,
  music: Music2,
  kids: Baby,
  general: Tv,
};

function Row({
  title,
  eyebrow,
  channels,
  search,
}: {
  title: string;
  eyebrow?: string;
  channels: CardChannel[];
  search?: ExploreSearch;
}) {
  if (!channels.length) return null;
  return (
    <section className="py-4 sm:py-5">
      <SectionHeading
        eyebrow={eyebrow}
        title={title}
        action={
          search ? (
            <Link
              to="/explore"
              search={search}
              className="inline-flex items-center gap-1 text-sm font-medium text-brass transition-colors hover:text-fg"
            >
              See all <ArrowRight className="size-3.5" />
            </Link>
          ) : (
            <Link to="/admin" className="text-sm font-medium text-brass transition-colors hover:text-fg">
              Add one
            </Link>
          )
        }
      />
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

  const quick: { label: string; hint: string; icon: LucideIcon; search: ExploreSearch }[] = [
    { label: "Malayalam", hint: "Kerala TV", icon: Tv, search: { ...emptySearch, q: "malayalam" } },
    { label: "News", hint: "Live headlines", icon: Newspaper, search: { ...emptySearch, category: "news" } },
    { label: "Sports", hint: "Match day", icon: Trophy, search: { ...emptySearch, category: "sports" } },
    { label: "Movies", hint: "Film channels", icon: Clapperboard, search: { ...emptySearch, category: "movies" } },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 pb-8 sm:px-6">
      <section className="relative mt-5 overflow-hidden rounded-[2rem] border border-line bg-surface/70 sm:mt-7">
        <div className="hero-mesh pointer-events-none absolute inset-0" />
        <div className="relative grid gap-8 p-6 sm:p-9 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-12 lg:p-12">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-bg/60 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-brass backdrop-blur">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-signal opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-signal" />
              </span>
              {india ? "India · Malayalam" : "Worldwide"} · Free live TV
            </span>
            <h1 className="mt-5 text-4xl leading-[1.05] text-fg sm:text-5xl lg:text-6xl">
              Every channel you love, <span className="text-gradient">one clean place.</span>
            </h1>
            <p className="mt-4 max-w-xl text-base text-muted sm:text-lg">
              Live news, sports, movies and Malayalam TV from around the world. Open a channel and press play — no
              account needed.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/explore"
                search={india ? { ...emptySearch, country: "IN" } : emptySearch}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-brass px-5 text-sm font-semibold text-brass-fg shadow-lg shadow-brass/20 transition hover:brightness-110"
              >
                <Compass className="size-4" />
                Explore the guide
              </Link>
              <Link
                to="/movies"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-line bg-surface/70 px-5 text-sm font-semibold text-fg backdrop-blur transition hover:border-brass/50"
              >
                <Film className="size-4" />
                Movie channels
              </Link>
            </div>

            <dl className="mt-8 grid max-w-lg grid-cols-3 gap-3">
              {[
                [formatCount(seed.total), "Live channels"],
                [String(seed.countryTotal), "Countries"],
                [String(seed.categoryTotal), "Categories"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-2xl border border-line/70 bg-bg/50 px-4 py-3 backdrop-blur">
                  <dt className="text-xs text-muted">{label}</dt>
                  <dd className="font-display text-2xl font-semibold text-fg">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <Link
            to="/channel/$id"
            params={{ id: HERO_CHANNEL_ID }}
            className="group relative flex min-h-64 flex-col justify-between overflow-hidden rounded-card border border-line bg-surface-2/80 p-6 shadow-2xl shadow-black/40 transition duration-300 hover:-translate-y-1 hover:border-brass/40"
          >
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brass/15 via-transparent to-indigo-500/20" />
            <div className="relative flex items-start justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-signal px-3 py-1 text-xs font-semibold tracking-wide text-signal-fg">
                <span className="size-1.5 rounded-full bg-signal-fg" />
                Live now
              </span>
              <span className="text-xs font-medium uppercase tracking-[0.16em] text-muted">Featured</span>
            </div>
            <div className="relative mt-10">
              <span className="grid size-14 place-items-center rounded-full bg-fg text-bg shadow-xl transition-transform duration-300 group-hover:scale-110">
                <Play className="size-5 translate-x-0.5 fill-current" />
              </span>
              <h2 className="mt-5 text-3xl text-fg">Big Boss Live</h2>
              <p className="mt-2 text-sm text-muted">Watch the live feed on YouTube.</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brass">
                Watch now <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-3 py-6 sm:grid-cols-4 sm:gap-4">
        {quick.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.label}
              to="/explore"
              search={item.search}
              className="group flex items-center gap-3 rounded-card border border-line/80 bg-surface px-4 py-4 transition hover:-translate-y-0.5 hover:border-brass/40 hover:bg-surface-2"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brass/10 text-brass transition-colors group-hover:bg-brass group-hover:text-brass-fg">
                <Icon className="size-4" />
              </span>
              <span className="min-w-0">
                <span className="block font-semibold text-fg">{item.label}</span>
                <span className="block truncate text-xs text-muted">{item.hint}</span>
              </span>
            </Link>
          );
        })}
      </section>

      {addedMovies.length > 0 ? (
        <section className="py-4 sm:py-5">
          <SectionHeading
            eyebrow="Added by you"
            title="Movies"
            action={
              <Link to="/admin" className="text-sm font-medium text-brass transition-colors hover:text-fg">
                Admin
              </Link>
            }
          />
          <div className="row-scroll">
            {addedMovies.map((item) => (
              <MovieLinkCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      ) : null}

      <Row eyebrow="Live on YouTube" title="YouTube lives" channels={youtube} />
      {india ? (
        <Row
          eyebrow="Kerala TV"
          title="Malayalam channels"
          channels={seed.shelves.malayalam}
          search={{ ...emptySearch, q: "malayalam" }}
        />
      ) : null}
      <Row
        eyebrow={india ? "Trending in India" : "Trending now"}
        title={india ? "Popular in India" : "Popular worldwide"}
        channels={india ? seed.shelves.indiaPopular : seed.shelves.worldPopular}
        search={india ? { ...emptySearch, country: "IN" } : emptySearch}
      />

      <section className="py-4 sm:py-5">
        <SectionHeading
          eyebrow="Find your thing"
          title="Browse categories"
          action={
            <Link
              to="/explore"
              search={emptySearch}
              className="inline-flex items-center gap-1 text-sm font-medium text-brass transition-colors hover:text-fg"
            >
              See all <ArrowRight className="size-3.5" />
            </Link>
          }
        />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {seed.categories.slice(0, 12).map((cat) => {
            const Icon = CATEGORY_ICONS[cat.id] ?? Tv;
            return (
              <Link
                key={cat.id}
                to="/explore"
                search={{ ...emptySearch, category: cat.id }}
                className="group flex items-center gap-3 rounded-card border border-line/80 bg-surface px-4 py-3.5 transition hover:-translate-y-0.5 hover:border-brass/40 hover:bg-surface-2"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brass/10 text-brass transition-colors group-hover:bg-brass group-hover:text-brass-fg">
                  <Icon className="size-4" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate font-semibold text-fg">{cat.name}</span>
                  <span className="block text-xs text-muted">{formatCount(cat.count)} channels</span>
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <Row
        eyebrow="Up to date"
        title={india ? "Indian news" : "News"}
        channels={india ? seed.shelves.indiaNews : seed.shelves.worldNews}
        search={{ ...emptySearch, category: "news", country: india ? "IN" : "" }}
      />
      <Row
        eyebrow="Live action"
        title={india ? "Indian sports" : "Sports"}
        channels={india ? seed.shelves.indiaSports : seed.shelves.worldSports}
        search={{ ...emptySearch, category: "sports", country: india ? "IN" : "" }}
      />
      <Row
        eyebrow="Show time"
        title={india ? "Indian entertainment" : "Entertainment"}
        channels={india ? seed.shelves.indiaEntertainment : seed.shelves.worldEntertainment}
        search={{ ...emptySearch, category: "entertainment", country: india ? "IN" : "" }}
      />
      <Row
        eyebrow="Film channels"
        title={india ? "Indian movie channels" : "Movie channels"}
        channels={india ? seed.shelves.indiaMovies : seed.shelves.worldMovies}
        search={{ ...emptySearch, category: "movies", country: india ? "IN" : "" }}
      />

      <section className="py-4 sm:py-5">
        <SectionHeading
          eyebrow="Around the world"
          title="Browse by country"
          action={
            <Link
              to="/explore"
              search={emptySearch}
              className="inline-flex items-center gap-1 text-sm font-medium text-brass transition-colors hover:text-fg"
            >
              See all <ArrowRight className="size-3.5" />
            </Link>
          }
        />
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {countries.map((country) => (
            <Link
              key={country.code}
              to="/explore"
              search={{ ...emptySearch, country: country.code }}
              className="group flex items-center gap-3 rounded-card border border-line/80 bg-surface px-4 py-3 transition hover:-translate-y-0.5 hover:border-brass/40 hover:bg-surface-2"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-surface-2 text-2xl" aria-hidden="true">
                {country.flag}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-semibold text-fg">{country.name}</span>
                <span className="text-xs text-muted">{formatCount(country.count)} channels</span>
              </span>
              <ArrowRight className="size-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-brass" />
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-card border border-line bg-surface/60 px-6 py-6">
        <div className="flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-xl bg-brass/10 text-brass">
            <Globe2 className="size-5" />
          </span>
          <div>
            <p className="font-display text-lg text-fg">More than {formatCount(seed.total)} channels</p>
            <p className="text-sm text-muted">Switch region at the top to change your shelves.</p>
          </div>
        </div>
        <Link
          to="/explore"
          search={emptySearch}
          className="inline-flex h-11 items-center gap-2 rounded-full bg-brass px-5 text-sm font-semibold text-brass-fg transition hover:brightness-110"
        >
          Open the full guide <ArrowRight className="size-4" />
        </Link>
      </section>
    </div>
  );
}
