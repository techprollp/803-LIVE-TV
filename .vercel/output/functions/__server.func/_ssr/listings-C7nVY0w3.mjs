import { a as string, i as object, r as number, t as _enum } from "../_libs/zod.mjs";
import { n as TSS_SERVER_FUNCTION, t as createServerFn } from "./ssr.mjs";
import { n as safeHttps, t as parseYoutube } from "./youtube-B6XOUaru.mjs";
// node_modules/.nitro/vite/services/ssr/assets/listings-C7nVY0w3.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var _0002_listings_default = "create table if not exists listings (\n  id         serial primary key,\n  kind       text not null check (kind in ('movie', 'youtube')),\n  name       text not null,\n  url        text not null,\n  poster     text not null default '',\n  created_at timestamptz not null default now()\n);\n";
/**
* Migration bookkeeping shared by the two appliers — `scripts/migrate.mjs`
* (deploy, `readdir`) and `src/lib/db.ts` (PGLite preview, `import.meta.glob`).
*
* Applied files are keyed by BASENAME, so the same file applies once no matter
* which directory it is globbed from. That is what makes the auth schema safe to
* copy from `migrations/auth/` into `migrations/` when an app turns sign-in on:
* a database that already has `0001_auth.sql` will not re-run it.
*
* Neither applier descends into subdirectories, so `migrations/auth/*.sql` is
* out of scope for both until it is copied up.
*/
/**
* The `_migrations` key for a migration path (or bare filename).
* @param {string} path
* @returns {string}
*/
function migrationName(path) {
	return path.split("/").pop() ?? path;
}
/**
* @param {string} path
* @returns {boolean}
*/
function isMigrationFile(path) {
	return path.endsWith(".sql");
}
/**
* Migrations in `paths` that are not yet in `applied`, in apply order.
* Non-`.sql` entries (a `readdir` also yields `migrations/auth/`) are dropped.
* @param {Iterable<string>} paths
* @param {Iterable<string>} applied
* @returns {Array<{ name: string, path: string }>}
*/
function pendingMigrations(paths, applied) {
	const done = new Set(applied);
	return [...paths].filter(isMigrationFile).map((path) => ({
		name: migrationName(path),
		path
	})).sort((a, b) => a.name.localeCompare(b.name)).filter(({ name }) => !done.has(name));
}
var rawDatabaseUrl = typeof process !== "undefined" ? process.env.DATABASE_URL : void 0;
var databaseUrl = rawDatabaseUrl && rawDatabaseUrl.trim() ? rawDatabaseUrl : void 0;
/**
* Active backend: real **Neon** when `DATABASE_URL` is set (deployed / configured
* sandbox), otherwise a local embedded **PGLite** (Postgres compiled to WASM) so
* the app has a working database even with nothing configured — the live preview
* included. Swap in Neon later by just setting `DATABASE_URL`; no code changes.
*/
var dbSource = databaseUrl ? "neon" : "pglite";
/**
* Init state lives on globalThis as promises: dev HMR creates new instances of
* this module, and two instances racing module-level state would open a second
* pool or run two concurrent PGLite migration passes (whose duplicate
* `_migrations` insert rejects — and would get memoized, poisoning every later
* `getSql()`). A failed init clears its slot so the next call retries.
*/
var globalRef = globalThis;
/**
* Result-type parity: Postgres sends every value as text plus a type OID — the
* JS value is the DRIVER's parsing choice, and pg and PGLite disagree (pg:
* int8 -> string, date -> local-midnight Date; PGLite: int8 -> BigInt, which
* JSON.stringify rejects, date -> UTC Date). Normalize both so preview and
* production return identical, JSON-safe shapes:
*   int8/bigint (incl. count(*)) -> number (past 2^53 loses precision — cast
*                                   `::text` if you ever need huge integers)
*   date                         -> 'YYYY-MM-DD' string
*   interval                     -> Postgres interval text
* numeric already comes back as a string on both (arbitrary precision).
*/
var OID_INT8 = 20;
var OID_DATE = 1082;
var OID_INTERVAL = 1186;
var identity = (v) => v;
/** Wrap a query runner in the tagged-template + `.query()` `Sql` surface. */
function toSql(run) {
	const sql = (async (strings, ...values) => {
		let text = strings[0];
		for (let i = 0; i < values.length; i += 1) text += `$${i + 1}${strings[i + 1]}`;
		return run(text, values);
	});
	sql.query = (text, params = []) => run(text, params);
	return sql;
}
function createNeonSql() {
	globalRef.__pgSqlPromise__ ??= (async () => {
		const { Pool, types } = await import("../_libs/pg.mjs");
		types.setTypeParser(OID_INT8, Number);
		types.setTypeParser(OID_DATE, identity);
		types.setTypeParser(OID_INTERVAL, identity);
		const pool = new Pool({ connectionString: databaseUrl });
		return toSql(async (text, params) => {
			return (await pool.query(text, params)).rows;
		});
	})().catch((err) => {
		globalRef.__pgSqlPromise__ = void 0;
		throw err;
	});
	return globalRef.__pgSqlPromise__;
}
async function createPgliteSql() {
	globalRef.__pgliteInstance__ ??= (async () => {
		const { PGlite } = await import("../_libs/electric-sql__pglite.mjs").then((n) => n.t);
		const pg = new PGlite({ parsers: {
			[OID_INT8]: Number,
			[OID_DATE]: identity,
			[OID_INTERVAL]: identity
		} });
		await pg.waitReady;
		await pg.exec("create table if not exists _migrations (name text primary key, applied_at timestamptz not null default now())");
		return pg;
	})().catch((err) => {
		globalRef.__pgliteInstance__ = void 0;
		throw err;
	});
	const pg = await globalRef.__pgliteInstance__;
	const migrate = async () => {
		const migrations = /* #__PURE__ */ Object.assign({ "/migrations/0002_listings.sql": _0002_listings_default });
		const done = (await pg.query("select name from _migrations")).rows.map((r) => r.name);
		for (const { name, path } of pendingMigrations(Object.keys(migrations), done)) await pg.transaction(async (tx) => {
			await tx.exec(migrations[path]);
			await tx.query("insert into _migrations (name) values ($1)", [name]);
		});
	};
	const pass = (globalRef.__pgliteMigrateChain__ ?? Promise.resolve()).catch(() => void 0).then(migrate);
	globalRef.__pgliteMigrateChain__ = pass;
	await pass;
	return toSql(async (text, params) => {
		return (await pg.query(text, params)).rows;
	});
}
var sqlPromise = null;
async function createSql() {
	if (typeof window !== "undefined") throw new Error("@/lib/db is server-only — call getSql() from a createServerFn handler or a server route loader, never from client code.");
	return dbSource === "neon" ? createNeonSql() : createPgliteSql();
}
/**
* Get the shared, **server-only** SQL client. Neon when `DATABASE_URL` is set,
* otherwise the local PGLite fallback. Memoized — safe to call per request.
*
* Schema comes from `migrations/*.sql`, auto-applied before the first query on
* both backends — define tables there, never inline in server functions.
*/
function getSql() {
	sqlPromise ??= createSql().catch((err) => {
		sqlPromise = null;
		throw err;
	});
	return sqlPromise;
}
/**
* Finish DB bootstrap before the server handles traffic.
*
* - **PGLite** (preview / no `DATABASE_URL`): open the in-memory DB and apply
*   `migrations/*.sql`. Idempotent — concurrent callers share one promise.
* - **Neon**: no-op (pool is created lazily on first query).
*
* Vite `configureServer` awaits this at dev startup; production imports of this
* module kick it off immediately (see bottom of file).
*/
function ensureDbReady() {
	if (dbSource !== "pglite") return Promise.resolve();
	return getSql().then(() => void 0);
}
var globalBoot = globalThis;
if (typeof window === "undefined" && dbSource === "pglite") globalBoot.__pgBootstrapPromise__ ??= ensureDbReady().catch((err) => {
	globalBoot.__pgBootstrapPromise__ = void 0;
	console.error("[db] PGLite bootstrap failed:", err);
	throw err;
});
var BLOCKED_HOSTS = [
	"hubcloud.mov",
	"5movierulz",
	"cinejoy.pk",
	"movierulz"
];
var movieInput = object({
	name: string().trim().min(1).max(120),
	url: string().trim().min(8).max(2e3),
	poster: string().trim().max(500).optional()
});
var youtubeInput = object({
	name: string().trim().min(1).max(120),
	url: string().trim().min(6).max(500),
	poster: string().trim().max(500).optional()
});
function posterOf(value) {
	const raw = (value ?? "").trim();
	if (!raw) return "";
	return safeHttps(raw);
}
function assertMoviePage(raw) {
	let url;
	try {
		url = new URL(raw);
	} catch {
		throw new Error("Enter the full https address of the movie page.");
	}
	if (url.protocol !== "https:") throw new Error("The movie link must start with https.");
	const host = url.hostname.toLowerCase().replace(/^www\./, "");
	if (BLOCKED_HOSTS.some((blocked) => host === blocked || host.endsWith(`.${blocked}`))) throw new Error("That site can't be added. Use a page you are allowed to share.");
	if (host === "youtube.com" || host === "youtu.be" || host.endsWith(".youtube.com")) throw new Error("Add YouTube links with the YouTube form.");
	if (/\.(m3u8|mp4|mkv|webm|avi|ts)(\?|$)/i.test(url.pathname)) throw new Error("Paste the movie website, not a video file. The title opens that page in Chrome.");
	return url.toString();
}
async function assertRoom(kind) {
	const rows = await (await getSql())`
    select count(*)::int as n from listings where kind = ${kind}
  `;
	if (Number(rows[0]?.n ?? 0) >= 80) throw new Error("This list is full. Remove one before adding another.");
}
var rowType = object({
	id: number(),
	kind: _enum(["movie", "youtube"]),
	name: string(),
	url: string(),
	poster: string(),
	created_at: string()
});
var listListings_createServerFn_handler = createServerRpc({
	id: "f24e3e55b8843be3714011804beabbe76ca57c09c0fc5a685ef4a6ef981305e3",
	name: "listListings",
	filename: "src/lib/listings.ts"
}, (opts) => listListings.__executeServer(opts));
var listListings = createServerFn({ method: "GET" }).handler(listListings_createServerFn_handler, async () => {
	return (await (await getSql())`
    select id, kind, name, url, poster, created_at::text as created_at
    from listings
    order by id desc
  `).map((row) => rowType.parse({
		...row,
		id: Number(row.id)
	}));
});
var addMovieListing_createServerFn_handler = createServerRpc({
	id: "f697585e72bb3eb050753286a7074a5100f6750fda9b087334e375f44520ce05",
	name: "addMovieListing",
	filename: "src/lib/listings.ts"
}, (opts) => addMovieListing.__executeServer(opts));
var addMovieListing = createServerFn({ method: "POST" }).validator((input) => movieInput.parse(input)).handler(addMovieListing_createServerFn_handler, async ({ data }) => {
	const url = assertMoviePage(data.url);
	const poster = posterOf(data.poster);
	if (data.poster?.trim() && !poster) throw new Error("Poster must be an https image link, or leave it blank.");
	await assertRoom("movie");
	const rows = await (await getSql())`
      insert into listings (kind, name, url, poster)
      values ('movie', ${data.name}, ${url}, ${poster})
      returning id, kind, name, url, poster, created_at::text as created_at
    `;
	return rowType.parse({
		...rows[0],
		id: Number(rows[0]?.id)
	});
});
var addYoutubeListing_createServerFn_handler = createServerRpc({
	id: "4c377cb38747dfde88777ba035b7e63ef99ae7d227c1e3f8b6478672c4f2df1f",
	name: "addYoutubeListing",
	filename: "src/lib/listings.ts"
}, (opts) => addYoutubeListing.__executeServer(opts));
var addYoutubeListing = createServerFn({ method: "POST" }).validator((input) => youtubeInput.parse(input)).handler(addYoutubeListing_createServerFn_handler, async ({ data }) => {
	if (!parseYoutube(data.url)) throw new Error("Paste a YouTube watch link, live link, video ID, or channel ID.");
	const poster = posterOf(data.poster);
	if (data.poster?.trim() && !poster) throw new Error("Poster must be an https image link, or leave it blank.");
	await assertRoom("youtube");
	const rows = await (await getSql())`
      insert into listings (kind, name, url, poster)
      values ('youtube', ${data.name}, ${data.url.trim()}, ${poster})
      returning id, kind, name, url, poster, created_at::text as created_at
    `;
	return rowType.parse({
		...rows[0],
		id: Number(rows[0]?.id)
	});
});
var removeListing_createServerFn_handler = createServerRpc({
	id: "e42990b6946f5578b55b6c0e5e4e706a5e75b66020af3a950945e5117d3b903f",
	name: "removeListing",
	filename: "src/lib/listings.ts"
}, (opts) => removeListing.__executeServer(opts));
var removeListing = createServerFn({ method: "POST" }).validator((input) => object({ id: number().int().positive() }).parse(input)).handler(removeListing_createServerFn_handler, async ({ data }) => {
	await (await getSql())`delete from listings where id = ${data.id}`;
	return { ok: true };
});
export { addMovieListing_createServerFn_handler, addYoutubeListing_createServerFn_handler, listListings_createServerFn_handler, removeListing_createServerFn_handler };
