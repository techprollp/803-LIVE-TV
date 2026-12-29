import { o as __toESM } from "../_runtime.mjs";
import { Jt as require_react, S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as ChannelCard } from "./channel-card-CJcrcv8Z.mjs";
import { t as MovieLinkCard } from "./listing-card-DRh59DFP.mjs";
import { S as seed, b as loadCatalog, p as usePrefs, r as Route$2, x as rowToChannel, y as formatCount } from "./router-C_-TJ5V_.mjs";
// node_modules/.nitro/vite/services/ssr/assets/movies-B5E7yB9g.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function MoviesPage() {
	const mode = usePrefs((s) => s.mode);
	const [catalog, setCatalog] = (0, import_react.useState)(null);
	const [q, setQ] = (0, import_react.useState)("");
	const [shown, setShown] = (0, import_react.useState)(48);
	const added = (Route$2.useLoaderData() ?? []).filter((row) => row.kind === "movie");
	const seeded = mode === "india" ? seed.shelves.indiaMovies : seed.shelves.worldMovies;
	(0, import_react.useEffect)(() => {
		let cancel = false;
		loadCatalog().then((file) => {
			if (cancel) return;
			setCatalog(file.channels.map(rowToChannel).filter((channel) => channel.categories.includes("movies")));
		});
		return () => {
			cancel = true;
		};
	}, []);
	(0, import_react.useEffect)(() => {
		setShown(48);
	}, [q, mode]);
	const list = (0, import_react.useMemo)(() => {
		const source = catalog ?? seeded;
		const query = q.trim().toLowerCase();
		return source.filter((channel) => {
			if (mode === "india" && catalog && channel.country !== "IN") return false;
			if (query && !channel.name.toLowerCase().includes(query)) return false;
			return true;
		}).sort((a, b) => a.name.localeCompare(b.name));
	}, [
		catalog,
		mode,
		q,
		seeded
	]);
	const visible = list.slice(0, shown);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl px-4 py-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm tracking-wide text-brass uppercase",
				children: "Movies"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-1 text-4xl text-fg",
				children: "Movie channels"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 max-w-2xl text-muted",
				children: "Titles added in Admin open the original movie site in Chrome. Below that are live movie channels from the guide."
			}),
			added.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4",
				children: added.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MovieLinkCard, {
					item,
					className: "w-auto"
				}, item.id))
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-5 block max-w-md text-sm text-muted",
				children: ["Search titles", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: q,
					onChange: (event) => setQ(event.target.value),
					placeholder: "Channel name",
					className: "mt-1 h-11 w-full rounded-xl border border-line bg-surface px-3 text-fg"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 text-sm text-muted",
				children: [catalog ? `${formatCount(list.length)} channels` : "Loading the full movie list…", mode === "india" ? " in India" : ""]
			}),
			list.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 rounded-card border border-line bg-surface px-6 py-12 text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl text-fg",
					children: "Nothing in this shelf"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-muted",
					children: "Try World mode or a shorter search."
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4",
				children: visible.map((channel) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChannelCard, {
					channel,
					className: "w-auto"
				}, channel.id))
			}),
			shown < list.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => setShown((count) => count + 48),
				className: "mt-6 h-11 rounded-full border border-line px-4 text-sm text-fg",
				children: "Show more"
			}) : null
		]
	});
}
export { MoviesPage as component };
