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
    <div className="grid h-full w-full place-items-center bg-surface-2">
      {show ? (
        <img
          src={logo}
          alt=""
          className="h-16 w-3/4 object-contain"
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="font-display text-2xl text-brass">{initials(name)}</span>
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
        "group w-40 shrink-0 snap-start overflow-hidden rounded-card border border-line bg-surface transition-transform duration-200 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-brass",
        className,
      )}
    >
      <div className="relative aspect-video">
        <LogoMark name={channel.name} logo={channel.logo} />
        <span className="absolute top-2 left-2 rounded-full bg-signal px-2 py-0.5 text-xs font-semibold tracking-wide text-signal-fg">
          Live
        </span>
      </div>
      <div className="space-y-0.5 px-3 py-2.5">
        <p className="line-clamp-2 text-sm font-medium text-fg">{channel.name}</p>
        <p className="truncate text-xs text-muted">
          {countryFlag(channel.country)} {channel.country || "—"}
          {cat ? ` · ${categoryName(cat)}` : ""}
        </p>
      </div>
    </Link>
  );
}
