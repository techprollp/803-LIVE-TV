import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/cn";
import { categoryName, countryFlag, type CardChannel } from "@/lib/catalog";

function initials(name: string): string {
  const parts = name.replace(/[^A-Za-z0-9 ]/g, " ").trim().split(/\s+/).slice(0, 2);
  const letters = parts.map((part) => part[0] ?? "").join("");
  return letters.toUpperCase() || "TV";
}

export function LogoMark({ name, logo }: { name: string; logo?: string }) {
  const [failed, setFailed] = useState(false);
  const show = Boolean(logo) && !failed;
  return (
    <div className="grid h-full w-full place-items-center bg-gradient-to-br from-surface-2 to-surface">
      {show ? (
        <img
          src={logo}
          alt=""
          className="h-16 w-3/4 object-contain transition-transform duration-300 group-hover:scale-105"
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="font-display text-2xl font-semibold text-brass/90">{initials(name)}</span>
      )}
    </div>
  );
}

export function ChannelCard({
  channel,
  className,
}: {
  channel: CardChannel;
  className?: string;
}) {
  const cat = channel.categories[0];
  return (
    <Link
      to="/channel/$id"
      params={{ id: channel.id }}
      className={cn(
        "group w-44 shrink-0 snap-start rounded-card border border-line/80 bg-surface p-2 transition duration-200 hover:-translate-y-1 hover:border-brass/40 hover:bg-surface-2 hover:shadow-lg hover:shadow-black/30 focus-visible:ring-2 focus-visible:ring-brass",
        className,
      )}
    >
      <div className="relative aspect-video overflow-hidden rounded-xl">
        <LogoMark name={channel.name} logo={channel.logo} />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
        <span className="absolute top-2 left-2 inline-flex items-center gap-1 rounded-full bg-signal px-2 py-0.5 text-[11px] font-semibold tracking-wide text-signal-fg shadow-sm">
          <span className="size-1.5 rounded-full bg-signal-fg" />
          Live
        </span>
      </div>
      <div className="space-y-0.5 px-1.5 pb-1 pt-2.5">
        <p className="line-clamp-2 text-sm font-semibold leading-snug text-fg">{channel.name}</p>
        <p className="truncate text-xs text-muted">
          {countryFlag(channel.country)} {channel.country || "—"}
          {cat ? ` · ${categoryName(cat)}` : ""}
        </p>
      </div>
    </Link>
  );
}
