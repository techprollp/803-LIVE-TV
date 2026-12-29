import { o as __toESM } from "../_runtime.mjs";
import { Jt as require_react, S as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as ChannelCard } from "./channel-card-CJcrcv8Z.mjs";
import { S as seed, _ as emptySearch, b as loadCatalog, g as countryName, i as FEATURED, m as categoryName, o as Route$4, p as usePrefs, x as rowToChannel, y as formatCount } from "./router-C_-TJ5V_.mjs";
// node_modules/.nitro/vite/services/ssr/assets/explore-DPIjtXSE.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PAGE_SIZE = 48;
function ExplorePage() {
	const search = Route$4.useSearch();
	const navigate = Route$4.useNavigate();
	const mode = usePrefs((s) => s.mode);
	const custom = usePrefs((s) => s.custom);
	const [catalog, setCatalog] = (0, import_react.useState)(null);
	const [q, setQ] = (0, import_react.useState)(search.q);
	(0, import_react.useEffect)(() => {
		let cancel = false;
		loadCatalog().then((file) => {
			if (!cancel) setCatalog(file.channels.map(rowToChannel));
		});
		return () => {
			cancel = true;
		};
	}, []);
	(0, import_react.useEffect)(() => {
		setQ(search.q);
	}, [search.q]);
	(0, import_react.useEffect)(() => {
		const handle = window.setTimeout(() => {
			if (q !== search.q) navigate({ search: {
				...search,
				q,
				page: 1
			} });
		}, 250);
		return () => window.clearTimeout(handle);
	}, [
		q,
		navigate,
		search
	]);
	const filtered = (0, import_react.useMemo)(() => {
		const extras = [...custom, ...FEATURED];
		const base = catalog ?? [];
		const seen = /* @__PURE__ */ new Set();
		const all = [];
		for (const channel of [...extras, ...base]) {
			if (seen.has(channel.id)) continue;
			seen.add(channel.id);
			all.push(channel);
		}
		const query = search.q.trim().toLowerCase();
		const hits = all.filter((channel) => {
			if (search.country && channel.country !== search.country) return false;
			if (search.category && !channel.categories.includes(search.category)) return false;
			if (query && !`${channel.name} ${channel.id}`.toLowerCase().includes(query)) return false;
			return true;
		});
		if (mode === "india" && !search.country) hits.sort((a, b) => {
			const ai = a.country === "IN" ? 0 : 1;
			const bi = b.country === "IN" ? 0 : 1;
			if (ai !== bi) return ai - bi;
			return a.name.localeCompare(b.name);
		});
		else hits.sort((a, b) => a.name.localeCompare(b.name));
		return hits;
	}, [
		catalog,
		custom,
		mode,
		search.category,
		search.country,
		search.q
	]);
	const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
	const page = Math.min(search.page, pages);
	const slice = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
	const title = search.category ? categoryName(search.category) : search.country ? countryName(search.country) : search.q ? `Results for “${search.q}”` : "Explore channels";
	function patch(partial) {
		navigate({ search: {
			...search,
			...partial,
			page: partial.page ?? 1
		} });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl px-4 py-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm tracking-wide text-brass uppercase",
				children: "Guide"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-1 text-4xl text-fg",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 text-muted",
				children: [catalog ? `${formatCount(filtered.length)} channels` : "Loading the full guide…", mode === "india" && !search.country ? " · India listed first" : ""]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 grid gap-3 md:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm text-muted",
						children: ["Search", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: q,
							onChange: (event) => setQ(event.target.value),
							placeholder: "Channel name",
							className: "mt-1 h-11 w-full rounded-xl border border-line bg-surface px-3 text-fg"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm text-muted",
						children: ["Country", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: search.country,
							onChange: (event) => patch({ country: event.target.value }),
							className: "mt-1 h-11 w-full rounded-xl border border-line bg-surface px-3 text-fg",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: "All countries"
							}), seed.countries.map((country) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: country.code,
								children: [
									country.name,
									" (",
									country.count,
									")"
								]
							}, country.code))]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm text-muted",
						children: ["Category", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: search.category,
							onChange: (event) => patch({ category: event.target.value }),
							className: "mt-1 h-11 w-full rounded-xl border border-line bg-surface px-3 text-fg",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "All categories"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "youtube",
									children: "YouTube"
								}),
								seed.categories.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: cat.id,
									children: [
										cat.name,
										" (",
										cat.count,
										")"
									]
								}, cat.id))
							]
						})]
					})
				]
			}),
			(search.q || search.country || search.category) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => patch(emptySearch),
				className: "mt-3 text-sm text-brass",
				children: "Clear filters"
			}),
			catalog === null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-8 text-muted",
				children: "Loading the full guide…"
			}) : slice.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-10 rounded-card border border-line bg-surface px-6 py-12 text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl text-fg",
					children: "No channels match"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-muted",
					children: "Try another name, country, or category."
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4",
				children: slice.map((channel) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChannelCard, {
					channel,
					className: "w-auto"
				}, channel.id))
			}),
			pages > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex flex-wrap items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: page <= 1,
						onClick: () => patch({
							...search,
							page: page - 1
						}),
						className: "h-11 rounded-full border border-line px-4 text-sm text-fg disabled:opacity-40",
						children: "Previous"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-sm text-muted",
						children: [
							"Page ",
							page,
							" of ",
							pages
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: page >= pages,
						onClick: () => patch({
							...search,
							page: page + 1
						}),
						className: "h-11 rounded-full border border-line px-4 text-sm text-fg disabled:opacity-40",
						children: "Next"
					})
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-8 text-sm text-muted",
				children: ["Looking for a film channel? ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/movies",
					className: "text-brass",
					children: "Open movie channels"
				})]
			})
		]
	});
}
export { ExplorePage as component };
