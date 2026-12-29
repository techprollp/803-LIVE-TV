import type { ReactNode } from "react";

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  actions,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="relative overflow-hidden rounded-card border border-line bg-surface/70 px-5 py-6 sm:px-8 sm:py-8">
      <div className="pointer-events-none absolute -top-24 -right-16 size-64 rounded-full bg-brass/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 left-1/3 size-56 rounded-full bg-indigo-500/10 blur-3xl" />
      <div className="relative flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brass">{eyebrow}</p>
          <h1 className="mt-2 text-3xl text-fg sm:text-4xl">{title}</h1>
          {subtitle ? <p className="mt-2 max-w-2xl text-sm text-muted sm:text-base">{subtitle}</p> : null}
        </div>
        {actions ? <div className="flex shrink-0 items-center gap-2">{actions}</div> : null}
      </div>
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  action,
}: {
  eyebrow?: string;
  title: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-4 flex items-end justify-between gap-4">
      <div>
        {eyebrow ? (
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brass">{eyebrow}</p>
        ) : null}
        <h2 className="mt-1 text-2xl text-fg sm:text-[1.7rem]">{title}</h2>
      </div>
      {action}
    </div>
  );
}
