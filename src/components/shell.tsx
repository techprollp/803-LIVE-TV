import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import {
  Compass,
  Film,
  Heart,
  Home as HomeIcon,
  Menu,
  Play,
  Search,
  Shield,
  X,
  Youtube,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { emptySearch } from "@/lib/catalog";
import { usePrefs, type RegionMode } from "@/lib/prefs";

type NavItem = {
  key: string;
  label: string;
  shortLabel?: string;
  icon: LucideIcon;
  to: "/" | "/movies" | "/studio" | "/favorites" | "/admin" | "/explore";
  isActive: (pathname: string) => boolean;
};

const NAV_ITEMS: NavItem[] = [
  { key: "home", label: "Home", icon: HomeIcon, to: "/", isActive: (p) => p === "/" },
  { key: "explore", label: "Explore", icon: Compass, to: "/explore", isActive: (p) => p === "/explore" },
  { key: "movies", label: "Movies", icon: Film, to: "/movies", isActive: (p) => p === "/movies" },
  { key: "studio", label: "Your channels", shortLabel: "Channels", icon: Youtube, to: "/studio", isActive: (p) => p === "/studio" },
  { key: "favorites", label: "Favorites", icon: Heart, to: "/favorites", isActive: (p) => p === "/favorites" },
];

const MOBILE_ITEMS: NavItem[] = [
  NAV_ITEMS[0],
  NAV_ITEMS[1],
  NAV_ITEMS[2],
  NAV_ITEMS[4],
  NAV_ITEMS[3],
];

const ADMIN_ITEM: NavItem = {
  key: "admin",
  label: "Admin",
  icon: Shield,
  to: "/admin",
  isActive: (p) => p === "/admin",
};

function ModeToggle({
  mode,
  onChange,
}: {
  mode: RegionMode;
  onChange: (mode: RegionMode) => void;
}) {
  return (
    <div
      className="inline-flex rounded-full border border-line bg-surface p-1"
      role="group"
      aria-label="Region"
    >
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
          aria-pressed={mode === value}
          className={cn(
            "h-8 rounded-full px-3 text-xs font-semibold transition-colors",
            mode === value ? "bg-brass text-brass-fg" : "text-muted hover:text-fg",
          )}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

function NavLink({
  item,
  pathname,
  onNavigate,
}: {
  item: NavItem;
  pathname: string;
  onNavigate?: () => void;
}) {
  const active = item.isActive(pathname);
  const Icon = item.icon;
  const className = cn(
    "group inline-flex h-10 items-center gap-2 rounded-full px-3.5 text-sm font-medium transition-colors",
    active ? "bg-brass/15 text-brass" : "text-muted hover:bg-surface-2 hover:text-fg",
  );

  if (item.to === "/explore") {
    return (
      <Link to="/explore" search={emptySearch} onClick={onNavigate} className={className} aria-current={active ? "page" : undefined}>
        <Icon className="size-4" />
        {item.label}
      </Link>
    );
  }

  return (
    <Link to={item.to} onClick={onNavigate} className={className} aria-current={active ? "page" : undefined}>
      <Icon className="size-4" />
      {item.label}
    </Link>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const mode = usePrefs((s) => s.mode);
  const setMode = usePrefs((s) => s.setMode);
  const favCount = usePrefs((s) => s.favorites.length);
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState("");

  useEffect(() => {
    void usePrefs.persist.rehydrate();
  }, []);

  useEffect(() => {
    setOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  function onSearch(event: FormEvent) {
    event.preventDefault();
    setOpen(false);
    setSearchOpen(false);
    void navigate({ to: "/explore", search: { ...emptySearch, q: q.trim() } });
  }

  function searchField(extraClass = "") {
    return (
      <form onSubmit={onSearch} className={extraClass}>
        <label className="relative block">
          <span className="sr-only">Search channels</span>
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted" />
          <input
            value={q}
            onChange={(event) => setQ(event.target.value)}
            placeholder="Search channels…"
            className="h-10 w-full rounded-full border border-line bg-surface pr-4 pl-10 text-sm text-fg outline-none transition-colors placeholder:text-muted focus:border-brass/60 focus:ring-2 focus:ring-brass/20"
          />
        </label>
      </form>
    );
  }

  return (
    <div className="flex min-h-screen flex-col pb-20 lg:pb-0">
      <header className="sticky top-0 z-50 border-b border-line/70 bg-bg/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6">
          <Link to="/" className="group flex shrink-0 items-center gap-2.5">
            <span className="grid size-10 place-items-center rounded-2xl bg-gradient-to-br from-brass to-emerald-400 text-brass-fg shadow-lg shadow-brass/20 transition-transform group-hover:scale-105">
              <Play className="size-4 fill-current" />
            </span>
            <span className="font-display text-lg font-semibold leading-none tracking-tight text-fg">
              803 <span className="text-brass">Live</span>
            </span>
          </Link>

          <nav className="ml-4 hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink key={item.key} item={item} pathname={pathname} />
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-1.5">
            {searchField("hidden w-44 xl:block xl:w-60")}
            <div className="hidden md:block">
              <ModeToggle mode={mode} onChange={setMode} />
            </div>
            <Link
              to="/admin"
              aria-label="Admin"
              title="Admin"
              className={cn(
                "hidden size-10 place-items-center rounded-full border border-line bg-surface transition-colors lg:grid",
                ADMIN_ITEM.isActive(pathname) ? "border-brass/50 text-brass" : "text-muted hover:text-fg",
              )}
            >
              <Shield className="size-4" />
            </Link>
            <button
              type="button"
              onClick={() => setSearchOpen((value) => !value)}
              aria-label={searchOpen ? "Close search" : "Open search"}
              aria-expanded={searchOpen}
              className="grid size-10 place-items-center rounded-full border border-line bg-surface text-muted transition-colors hover:text-fg xl:hidden"
            >
              <Search className="size-4" />
            </button>
            <Link
              to="/favorites"
              aria-label={`Favorites${favCount > 0 ? ` (${favCount})` : ""}`}
              className="relative grid size-10 place-items-center rounded-full border border-line bg-surface text-muted transition-colors hover:text-fg lg:hidden"
            >
              <Heart className="size-4" />
              {favCount > 0 ? (
                <span className="absolute -top-1 -right-1 grid min-w-5 place-items-center rounded-full bg-signal px-1 text-[11px] font-semibold text-signal-fg">
                  {favCount}
                </span>
              ) : null}
            </Link>
            <button
              type="button"
              className="grid size-10 place-items-center rounded-full border border-line bg-surface text-fg transition-colors hover:text-brass lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {searchOpen ? (
          <div className="border-t border-line/70 px-4 py-3 sm:px-6 xl:hidden">{searchField()}</div>
        ) : null}

        {open ? (
          <div className="border-t border-line/70 bg-bg/95 backdrop-blur-xl lg:hidden">
            <nav className="mx-auto max-w-7xl space-y-1 px-4 py-4 sm:px-6" aria-label="Mobile menu">
              <div className="mb-3 flex items-center justify-between gap-3">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">Region</span>
                <ModeToggle mode={mode} onChange={setMode} />
              </div>
              {[...NAV_ITEMS, ADMIN_ITEM].map((item) => {
                const active = item.isActive(pathname);
                const Icon = item.icon;
                const className = cn(
                  "flex h-12 items-center gap-3 rounded-xl px-3 text-sm font-medium transition-colors",
                  active ? "bg-brass/15 text-brass" : "text-fg hover:bg-surface",
                );
                if (item.to === "/explore") {
                  return (
                    <Link
                      key={item.key}
                      to="/explore"
                      search={emptySearch}
                      onClick={() => setOpen(false)}
                      className={className}
                    >
                      <Icon className="size-4" />
                      {item.label}
                    </Link>
                  );
                }
                return (
                  <Link key={item.key} to={item.to} onClick={() => setOpen(false)} className={className}>
                    <Icon className="size-4" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        ) : null}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="mt-12 border-t border-line/70 bg-surface/40">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-brass to-emerald-400 text-brass-fg">
                <Play className="size-4 fill-current" />
              </span>
              <p className="font-display text-lg font-semibold text-fg">803 Live Streem</p>
            </div>
            <p className="mt-3 max-w-sm text-sm text-muted">
              Live channels from the public iptv-org directory. Playback depends on each source.
            </p>
            <p className="mt-2 text-sm text-muted">mohammed shareef k · Built by 803.uae</p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass">Watch</p>
            <div className="mt-3 flex flex-col gap-2 text-sm">
              <Link to="/explore" search={emptySearch} className="text-fg/80 transition-colors hover:text-brass">
                Explore channels
              </Link>
              <Link to="/movies" className="text-fg/80 transition-colors hover:text-brass">
                Movie channels
              </Link>
              <Link to="/favorites" className="text-fg/80 transition-colors hover:text-brass">
                Favorites
              </Link>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass">Manage</p>
            <div className="mt-3 flex flex-col gap-2 text-sm">
              <Link to="/studio" className="text-fg/80 transition-colors hover:text-brass">
                Your YouTube channels
              </Link>
              <Link to="/admin" className="text-fg/80 transition-colors hover:text-brass">
                Admin
              </Link>
            </div>
          </div>
        </div>
      </footer>

      <nav
        className="fixed inset-x-0 bottom-0 z-50 border-t border-line/70 bg-bg/90 backdrop-blur-xl lg:hidden"
        aria-label="Bottom navigation"
      >
        <div className="mx-auto grid max-w-lg grid-cols-5 px-2 py-1.5 pb-[max(0.375rem,env(safe-area-inset-bottom))]">
          {MOBILE_ITEMS.map((item) => {
            const active = item.isActive(pathname);
            const Icon = item.icon;
            const className = cn(
              "flex flex-col items-center gap-0.5 rounded-2xl px-1 py-2 text-[11px] font-medium transition-colors",
              active ? "bg-brass/10 text-brass" : "text-muted hover:text-fg",
            );
            if (item.to === "/explore") {
              return (
                <Link
                  key={item.key}
                  to="/explore"
                  search={emptySearch}
                  className={className}
                  aria-current={active ? "page" : undefined}
                >
                  <Icon className={cn("size-5", active && "fill-brass/20")} />
                  {item.shortLabel ?? item.label}
                </Link>
              );
            }
            return (
              <Link key={item.key} to={item.to} className={className} aria-current={active ? "page" : undefined}>
                <Icon className={cn("size-5", active && "fill-brass/20")} />
                {item.shortLabel ?? item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
