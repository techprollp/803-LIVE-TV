import { useCallback, useEffect, useState } from "react";
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { getSql } from "@/lib/db";
import { parseYoutube, safeHttps } from "@/lib/youtube";

export type Listing = {
  id: number;
  kind: "movie" | "youtube";
  name: string;
  url: string;
  poster: string;
  created_at: string;
};

const BLOCKED_HOSTS = ["hubcloud.mov", "5movierulz", "cinejoy.pk", "movierulz"];

const movieInput = z.object({
  name: z.string().trim().min(1).max(120),
  url: z.string().trim().min(8).max(2000),
  poster: z.string().trim().max(500).optional(),
});

const youtubeInput = z.object({
  name: z.string().trim().min(1).max(120),
  url: z.string().trim().min(6).max(500),
  poster: z.string().trim().max(500).optional(),
});

function posterOf(value: string | undefined): string {
  const raw = (value ?? "").trim();
  if (!raw) return "";
  return safeHttps(raw);
}

function assertMoviePage(raw: string): string {
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    throw new Error("Enter the full https address of the movie page.");
  }
  if (url.protocol !== "https:") throw new Error("The movie link must start with https.");
  const host = url.hostname.toLowerCase().replace(/^www\./, "");
  if (BLOCKED_HOSTS.some((blocked) => host === blocked || host.endsWith(`.${blocked}`))) {
    throw new Error("That site can't be added. Use a page you are allowed to share.");
  }
  if (host === "youtube.com" || host === "youtu.be" || host.endsWith(".youtube.com")) {
    throw new Error("Add YouTube links with the YouTube form.");
  }
  if (/\.(m3u8|mp4|mkv|webm|avi|ts)(\?|$)/i.test(url.pathname)) {
    throw new Error("Paste the movie website, not a video file. The title opens that page in Chrome.");
  }
  return url.toString();
}

async function assertRoom(kind: Listing["kind"]) {
  const sql = await getSql();
  const rows = await sql<{ n: number }>`
    select count(*)::int as n from listings where kind = ${kind}
  `;
  if (Number(rows[0]?.n ?? 0) >= 80) {
    throw new Error("This list is full. Remove one before adding another.");
  }
}

const rowType = z.object({
  id: z.number(),
  kind: z.enum(["movie", "youtube"]),
  name: z.string(),
  url: z.string(),
  poster: z.string(),
  created_at: z.string(),
});

export const listListings = createServerFn({ method: "GET" }).handler(async () => {
  const sql = await getSql();
  const rows = await sql<Listing>`
    select id, kind, name, url, poster, created_at::text as created_at
    from listings
    order by id desc
  `;
  return rows.map((row) => rowType.parse({ ...row, id: Number(row.id) }));
});

export const addMovieListing = createServerFn({ method: "POST" })
  .validator((input: unknown) => movieInput.parse(input))
  .handler(async ({ data }) => {
    const url = assertMoviePage(data.url);
    const poster = posterOf(data.poster);
    if (data.poster?.trim() && !poster) throw new Error("Poster must be an https image link, or leave it blank.");
    await assertRoom("movie");
    const sql = await getSql();
    const rows = await sql<Listing>`
      insert into listings (kind, name, url, poster)
      values ('movie', ${data.name}, ${url}, ${poster})
      returning id, kind, name, url, poster, created_at::text as created_at
    `;
    return rowType.parse({ ...rows[0], id: Number(rows[0]?.id) });
  });

export const addYoutubeListing = createServerFn({ method: "POST" })
  .validator((input: unknown) => youtubeInput.parse(input))
  .handler(async ({ data }) => {
    const parsed = parseYoutube(data.url);
    if (!parsed) throw new Error("Paste a YouTube watch link, live link, video ID, or channel ID.");
    const poster = posterOf(data.poster);
    if (data.poster?.trim() && !poster) throw new Error("Poster must be an https image link, or leave it blank.");
    await assertRoom("youtube");
    const sql = await getSql();
    const rows = await sql<Listing>`
      insert into listings (kind, name, url, poster)
      values ('youtube', ${data.name}, ${data.url.trim()}, ${poster})
      returning id, kind, name, url, poster, created_at::text as created_at
    `;
    return rowType.parse({ ...rows[0], id: Number(rows[0]?.id) });
  });

export const removeListing = createServerFn({ method: "POST" })
  .validator((input: unknown) => z.object({ id: z.number().int().positive() }).parse(input))
  .handler(async ({ data }) => {
    const sql = await getSql();
    await sql`delete from listings where id = ${data.id}`;
    return { ok: true as const };
  });

export function useListings() {
  const [rows, setRows] = useState<Listing[] | null>(null);
  const [error, setError] = useState("");

  const reload = useCallback(async () => {
    const next = await listListings();
    setRows(next);
    setError("");
    return next;
  }, []);

  useEffect(() => {
    let cancel = false;
    void listListings()
      .then((next) => {
        if (!cancel) setRows(next);
      })
      .catch(() => {
        if (!cancel) setError("The saved list could not be loaded.");
      });
    return () => {
      cancel = true;
    };
  }, []);

  return { rows, error, reload, setError };
}
