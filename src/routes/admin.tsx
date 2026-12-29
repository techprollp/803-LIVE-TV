import { useState, type FormEvent } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { Trash2 } from "lucide-react";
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
    <div className="mx-auto max-w-6xl px-4 py-6">
      <p className="text-sm tracking-wide text-brass uppercase">Dashboard</p>
      <h1 className="mt-1 text-4xl text-fg">Admin</h1>
      <p className="mt-2 max-w-2xl text-muted">
        Add a movie page or a YouTube link. Both show on the home page for everyone, including after this site is published. A movie title opens that site in the browser. A YouTube link plays here.
      </p>
      {error ? <p className="mt-3 text-sm text-signal">{error}</p> : null}

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <ListingForm
          title="Movie link"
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

      <p className="mt-8 text-sm text-muted">
        Preview the public page on <Link to="/" className="text-brass">Home</Link>.
      </p>
    </div>
  );
}

function ListingForm({
  title,
  namePlaceholder,
  urlPlaceholder,
  urlLabel,
  submitLabel,
  onSubmit,
  onError,
}: {
  title: string;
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
    <form onSubmit={(event) => void submit(event)} className="rounded-card border border-line bg-surface p-4">
      <h2 className="text-2xl text-fg">{title}</h2>
      <label className="mt-3 block text-sm text-muted">
        Name
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder={namePlaceholder}
          className="mt-1 h-11 w-full rounded-xl border border-line bg-bg px-3 text-fg"
        />
      </label>
      <label className="mt-3 block text-sm text-muted">
        {urlLabel}
        <input
          value={url}
          onChange={(event) => setUrl(event.target.value)}
          placeholder={urlPlaceholder}
          className="mt-1 h-11 w-full rounded-xl border border-line bg-bg px-3 text-fg"
        />
      </label>
      <label className="mt-3 block text-sm text-muted">
        Poster URL (optional)
        <input
          value={poster}
          onChange={(event) => setPoster(event.target.value)}
          placeholder="https://"
          className="mt-1 h-11 w-full rounded-xl border border-line bg-bg px-3 text-fg"
        />
      </label>
      {note ? <p className="mt-3 text-sm text-brass">{note}</p> : null}
      <button
        type="submit"
        disabled={busy}
        className="mt-4 h-11 rounded-full bg-brass px-5 text-sm font-semibold text-brass-fg disabled:opacity-50"
      >
        {busy ? "Saving…" : submitLabel}
      </button>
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
      <h2 className="text-2xl text-fg">{title}</h2>
      {rows.length === 0 ? (
        <p className="mt-3 text-muted">{empty}</p>
      ) : (
        <ul className="mt-3 space-y-2">
          {rows.map((row) => (
            <li key={row.id} className="flex items-center justify-between gap-3 rounded-card border border-line bg-surface px-4 py-3">
              <div className="min-w-0">
                <p className="truncate text-fg">{row.name}</p>
                <p className="truncate text-sm text-muted">{row.url}</p>
              </div>
              <button
                type="button"
                aria-label={`Remove ${row.name}`}
                onClick={() => void onRemove(row.id)}
                className="grid size-11 shrink-0 place-items-center text-muted"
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
