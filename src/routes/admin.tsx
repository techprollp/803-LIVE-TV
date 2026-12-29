import { useState, type FormEvent, type ReactNode } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, Clapperboard, Plus, Trash2, Youtube } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { addMovieListing, addYoutubeListing, removeListing, useListings } from "@/lib/listings";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [{ title: "Admin — 803 Live Streem" }],
  }),
  component: AdminPage,
});

function AdminPage() {
  const { rows, error, reload, setError } = useListings();
  const movies = (rows ?? []).filter((row) => row.kind === "movie");
  const videos = (rows ?? []).filter((row) => row.kind === "youtube");

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
      <PageHeader
        eyebrow="Dashboard"
        title="Admin"
        subtitle="Add a movie page or a YouTube link. Both show on the home page for everyone, including after this site is published. A movie title opens that site in the browser. A YouTube link plays here."
      />
      {error ? (
        <p className="mt-3 rounded-xl border border-signal/30 bg-signal/10 px-3 py-2 text-sm text-signal">{error}</p>
      ) : null}

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <ListingForm
          title="Movie link"
          icon={<Clapperboard className="size-5 text-brass" />}
          namePlaceholder="Movie name"
          urlPlaceholder="https://… movie page"
          urlLabel="Movie page link"
          submitLabel="Add movie"
          onSubmit={async (fields) => {
            await addMovieListing({ data: fields });
            await reload();
          }}
          onError={setError}
        />
        <ListingForm
          title="YouTube link"
          icon={<Youtube className="size-5 text-brass" />}
          namePlaceholder="Channel or video name"
          urlPlaceholder="https://www.youtube.com/watch?v=…"
          urlLabel="YouTube URL or ID"
          submitLabel="Add YouTube"
          onSubmit={async (fields) => {
            await addYoutubeListing({ data: fields });
            await reload();
          }}
          onError={setError}
        />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <ListingList
          title="Movies on the home page"
          empty="No movie links yet."
          rows={movies}
          onRemove={async (id) => {
            await removeListing({ data: { id } });
            await reload();
          }}
        />
        <ListingList
          title="YouTube on the home page"
          empty="No YouTube links yet."
          rows={videos}
          onRemove={async (id) => {
            await removeListing({ data: { id } });
            await reload();
          }}
        />
      </div>

      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-brass transition-colors hover:text-fg"
      >
        <ArrowLeft className="size-4" />
        Preview the public home page
      </Link>
    </div>
  );
}

function ListingForm({
  title,
  icon,
  namePlaceholder,
  urlPlaceholder,
  urlLabel,
  submitLabel,
  onSubmit,
  onError,
}: {
  title: string;
  icon: ReactNode;
  namePlaceholder: string;
  urlPlaceholder: string;
  urlLabel: string;
  submitLabel: string;
  onSubmit: (fields: { name: string; url: string; poster: string }) => Promise<void>;
  onError: (message: string) => void;
}) {
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [poster, setPoster] = useState("");
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");

  async function submit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setNote("");
    onError("");
    try {
      await onSubmit({ name, url, poster });
      setName("");
      setUrl("");
      setPoster("");
      setNote("Added. It is on the home page now.");
    } catch (err) {
      onError(err instanceof Error ? err.message : "Could not save that link.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form
      onSubmit={(event) => void submit(event)}
      className="rounded-card border border-line/80 bg-surface p-5 sm:p-6"
    >
      <h2 className="flex items-center gap-2 text-xl text-fg">
        {icon}
        {title}
      </h2>
      <div className="mt-5 space-y-4">
        <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-muted">
          Name
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder={namePlaceholder}
            className="field mt-1.5 font-normal normal-case tracking-normal"
          />
        </label>
        <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-muted">
          {urlLabel}
          <input
            value={url}
            onChange={(event) => setUrl(event.target.value)}
            placeholder={urlPlaceholder}
            className="field mt-1.5 font-normal normal-case tracking-normal"
          />
        </label>
        <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-muted">
          Poster URL (optional)
          <input
            value={poster}
            onChange={(event) => setPoster(event.target.value)}
            placeholder="https://"
            className="field mt-1.5 font-normal normal-case tracking-normal"
          />
        </label>
        {note ? (
          <p className="rounded-xl border border-brass/30 bg-brass/10 px-3 py-2 text-sm text-brass">{note}</p>
        ) : null}
        <button
          type="submit"
          disabled={busy}
          className="inline-flex h-11 items-center gap-2 rounded-full bg-brass px-5 text-sm font-semibold text-brass-fg transition hover:brightness-110 disabled:opacity-50"
        >
          <Plus className="size-4" />
          {busy ? "Saving…" : submitLabel}
        </button>
      </div>
    </form>
  );
}

function ListingList({
  title,
  empty,
  rows,
  onRemove,
}: {
  title: string;
  empty: string;
  rows: { id: number; name: string; url: string }[];
  onRemove: (id: number) => Promise<void>;
}) {
  return (
    <section>
      <h2 className="text-xl text-fg">{title}</h2>
      {rows.length === 0 ? (
        <div className="mt-3 rounded-card border border-dashed border-line bg-surface/50 px-4 py-8 text-center text-sm text-muted">
          {empty}
        </div>
      ) : (
        <ul className="mt-3 space-y-2.5">
          {rows.map((row) => (
            <li
              key={row.id}
              className="flex items-center justify-between gap-3 rounded-card border border-line/80 bg-surface px-4 py-3 transition-colors hover:border-brass/40"
            >
              <div className="min-w-0">
                <p className="truncate font-semibold text-fg">{row.name}</p>
                <p className="truncate text-xs text-muted">{row.url}</p>
              </div>
              <button
                type="button"
                aria-label={`Remove ${row.name}`}
                onClick={() => void onRemove(row.id)}
                className="grid size-10 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-signal/15 hover:text-signal"
              >
                <Trash2 className="size-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
