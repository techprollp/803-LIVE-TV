import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { Heart, Menu, Play, Search, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { emptySearch } from "@/lib/catalog";
import { usePrefs, type RegionMode } from "@/lib/prefs";

function ModeToggle({
  mode,
  onChange,
}: {
  mode: RegionMode;
  onChange: (mode: RegionMode) => void;
}) {
  return (
    <div className="inline-flex rounded-full border border-line bg-surface p-1" role="group" aria-label="Region">
      {(
        [
          ["india", "India"],
          ["international", "World"],
        ] as const
      ).map(([value, label]) => (
        <button
          key={value}
          type="button"
          onClick={() => onChange(value)}
          className={cn(
            "h-9 rounded-full px-3 text-sm",
            mode === value ? "bg-brass text-brass-fg" : "text-muted",
          )}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const mode = usePrefs((s) => s.mode);
  const setMode = usePrefs((s) => s.setMode);
  const favCount = usePrefs((s) => s.favorites.length);
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");

  useEffect(() => {
    void usePrefs.persist.rehydrate();
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  function onSearch(event: FormEvent) {
    event.preventDefault();
    setOpen(false);
    void navigate({ to: "/explore", search: { ...emptySearch, q: q.trim() } });
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4">
          <Link to="/" className="flex shrink-0 items-center gap-2">
            <span className="grid size-9 place-items-center rounded-xl bg-signal text-signal-fg">
              <Play className="size-4 fill-current" />
            </span>
            <span className="font-display text-lg leading-none text-fg">
              803 <span className="text-brass">Live</span>
            </span>
          </Link>

          <form onSubmit={onSearch} className="hidden min-w-0 flex-1 sm:block">
            <label className="relative block">
              <span className="sr-only">Search channels</span>
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" />
              <input
                value={q}
                onChange={(event) => setQ(event.target.value)}
                placeholder="Search channels"
                className="h-11 w-full rounded-full border border-line bg-surface pr-4 pl-10 text-sm text-fg outline-none placeholder:text-muted focus-visible:ring-2 focus-visible:ring-brass"
              />
            </label>
          </form>

          <div className="ml-auto hidden items-center gap-2 md:flex">
            <ModeToggle mode={mode} onChange={setMode} />
            <Link to="/explore" search={emptySearch} className="px-2 text-sm text-fg">
              Explore
            </Link>
            <Link to="/movies" className="px-2 text-sm text-fg">
              Movies
            </Link>
            <Link to="/admin" className="px-2 text-sm text-fg">
              Admin
            </Link>
            <Link to="/favorites" aria-label="Favorites" className="relative grid size-11 place-items-center text-fg">
              <Heart className="size-5" />
              {favCount > 0 ? (
                <span className="absolute top-1 right-0 rounded-full bg-signal px-1.5 text-xs text-signal-fg">
                  {favCount}
                </span>
              ) : null}
            </Link>
          </div>

          <div className="ml-auto flex items-center gap-1 md:hidden">
            <Link to="/favorites" aria-label="Favorites" className="relative grid size-11 place-items-center text-fg">
              <Heart className="size-5" />
              {favCount > 0 ? (
                <span className="absolute top-1 right-1 rounded-full bg-signal px-1.5 text-xs text-signal-fg">
                  {favCount}
                </span>
              ) : null}
            </Link>
            <button
              type="button"
              className="grid size-11 place-items-center text-fg"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        <form onSubmit={onSearch} className="px-4 pb-3 sm:hidden">
          <label className="relative block">
            <span className="sr-only">Search channels</span>
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" />
            <input
              value={q}
              onChange={(event) => setQ(event.target.value)}
              placeholder="Search channels"
              className="h-11 w-full rounded-full border border-line bg-surface pr-4 pl-10 text-sm text-fg outline-none placeholder:text-muted"
            />
          </label>
        </form>

        {open ? (
          <nav className="space-y-1 border-t border-line px-4 py-3 md:hidden">
            <ModeToggle mode={mode} onChange={setMode} />
            <Link to="/explore" search={emptySearch} className="flex h-11 items-center text-fg">
              Explore
            </Link>
            <Link to="/movies" className="flex h-11 items-center text-fg">
              Movie channels
            </Link>
            <Link to="/admin" className="flex h-11 items-center text-fg">
              Admin
            </Link>
            <Link to="/studio" className="flex h-11 items-center text-fg">
              Your YouTube channels
            </Link>
          </nav>
        ) : null}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="mt-10 border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-muted sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-display text-lg text-fg">803 Live Streem</p>
            <p>mohammed shareef k · Built by 803.uae</p>
            <p className="mt-1 max-w-xl">
              Live channels from the public iptv-org directory. Playback depends on each source.
            </p>
          </div>
          <div className="flex gap-4">
            <Link to="/explore" search={emptySearch} className="text-fg">
              Explore
            </Link>
            <Link to="/favorites" className="text-fg">
              Favorites
            </Link>
            <Link to="/studio" className="text-fg">
              Your channels
            </Link>
            <Link to="/admin" className="text-fg">
              Admin
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
