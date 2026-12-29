import { ExternalLink } from "lucide-react";
import { LogoMark } from "@/components/channel-card";
import type { Listing } from "@/lib/listings";

export function MovieLinkCard({ item, className = "" }: { item: Listing; className?: string }) {
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`group w-44 shrink-0 snap-start rounded-card border border-line/80 bg-surface p-2 transition duration-200 hover:-translate-y-1 hover:border-brass/40 hover:bg-surface-2 hover:shadow-lg hover:shadow-black/30 focus-visible:ring-2 focus-visible:ring-brass ${className}`}
    >
      <div className="relative aspect-video overflow-hidden rounded-xl">
        <LogoMark name={item.name} logo={item.poster || undefined} />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
        <span className="absolute top-2 left-2 inline-flex items-center gap-1 rounded-full bg-brass px-2 py-0.5 text-[11px] font-semibold text-brass-fg shadow-sm">
          <ExternalLink className="size-3" />
          Site
        </span>
      </div>
      <div className="space-y-0.5 px-1.5 pb-1 pt-2.5">
        <p className="line-clamp-2 text-sm font-semibold leading-snug text-fg">{item.name}</p>
        <p className="truncate text-xs text-muted">Opens the player site</p>
      </div>
    </a>
  );
}
