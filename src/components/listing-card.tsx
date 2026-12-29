import { ExternalLink } from "lucide-react";
import { LogoMark } from "@/components/channel-card";
import type { Listing } from "@/lib/listings";

export function MovieLinkCard({ item, className = "" }: { item: Listing; className?: string }) {
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`group w-40 shrink-0 snap-start overflow-hidden rounded-card border border-line bg-surface transition-transform duration-200 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-brass ${className}`}
    >
      <div className="relative aspect-video">
        <LogoMark name={item.name} logo={item.poster || undefined} />
        <span className="absolute top-2 left-2 inline-flex items-center gap-1 rounded-full bg-brass px-2 py-0.5 text-xs font-semibold text-brass-fg">
          <ExternalLink className="size-3" />
          Site
        </span>
      </div>
      <div className="space-y-0.5 px-3 py-2.5">
        <p className="line-clamp-2 text-sm font-medium text-fg">{item.name}</p>
        <p className="truncate text-xs text-muted">Opens the player site</p>
      </div>
    </a>
  );
}
