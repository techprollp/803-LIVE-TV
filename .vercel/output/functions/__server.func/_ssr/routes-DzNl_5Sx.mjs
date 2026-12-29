import { S as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { s as Play } from "../_libs/lucide-react.mjs";
import { t as ChannelCard } from "./channel-card-CJcrcv8Z.mjs";
import { t as MovieLinkCard } from "./listing-card-DRh59DFP.mjs";
import { S as seed, _ as emptySearch, a as HERO_CHANNEL_ID, i as FEATURED, p as usePrefs, s as Route$6, y as formatCount } from "./router-C_-TJ5V_.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-DzNl_5Sx.js
var import_jsx_runtime = require_jsx_runtime();
function Row({ title, channels, search }) {
	if (!channels.length) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto max-w-6xl px-4 py-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-3 flex items-end justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-2xl text-fg",
				children: title
			}), search ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/explore",
				search,
				className: "text-sm text-brass",
				children: "See all"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/admin",
				className: "text-sm text-brass",
				children: "Add one"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "row-scroll",
			children: channels.map((channel) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChannelCard, { channel }, channel.id))
		})]
	});
}
function Home() {
	const mode = usePrefs((s) => s.mode);
	const custom = usePrefs((s) => s.custom);
	const rows = Route$6.useLoaderData();
	const india = mode === "india";
	const youtube = [
		...(rows ?? []).filter((row) => row.kind === "youtube").map((row) => ({
			id: `ytb-${row.id}`,
			name: row.name,
			country: "IN",
			categories: ["youtube"],
			quality: "YouTube",
			logo: row.poster
		})),
		...custom,
		...FEATURED.filter((item) => !custom.some((entry) => entry.id === item.id))
	];
	const addedMovies = (rows ?? []).filter((row) => row.kind === "movie");
	const countries = [...seed.countries].sort((a, b) => {
		if (india && a.code === "IN") return -1;
		if (india && b.code === "IN") return 1;
		return b.count - a.count;
	}).slice(0, 12);
	const quick = [
		{
			label: "Malayalam",
			hint: "Kerala TV",
			search: {
				...emptySearch,
				q: "malayalam"
			}
		},
		{
			label: "News",
			hint: "Live headlines",
			search: {
				...emptySearch,
				category: "news"
			}
		},
		{
			label: "Sports",
			hint: "Match day",
			search: {
				...emptySearch,
				category: "sports"
			}
		},
		{
			label: "Movies",
			hint: "Film channels",
			search: {
				...emptySearch,
				category: "movies"
			}
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto grid max-w-6xl gap-4 px-4 pt-6 md:grid-cols-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/explore",
				search: india ? {
					...emptySearch,
					country: "IN"
				} : emptySearch,
				className: "stage-grid relative overflow-hidden rounded-card border border-line bg-surface p-6 md:col-span-3 md:min-h-64 md:p-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm tracking-wide text-brass uppercase",
						children: india ? "India · Malayalam" : "Worldwide"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-3 max-w-md text-4xl text-fg md:text-5xl",
						children: india ? "Free Live TV" : "Live TV World"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-md text-muted",
						children: "News, sports, movies, and Malayalam channels. No account needed."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-brass px-4 text-sm font-semibold text-brass-fg",
						children: "Explore the guide"
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/channel/$id",
				params: { id: HERO_CHANNEL_ID },
				className: "flex flex-col justify-between rounded-card border border-line bg-surface-2 p-6 md:col-span-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-2 rounded-full bg-signal px-3 py-1 text-xs font-semibold tracking-wide text-signal-fg",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-1.5 rounded-full bg-signal-fg" }), "Live"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-4 text-3xl text-fg",
						children: "Big Boss Live"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-muted",
						children: "Watch the live feed on YouTube."
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "mt-6 inline-flex h-11 items-center gap-2 text-sm font-semibold text-fg",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "size-4 fill-current" }), "Watch now"]
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "mx-auto grid max-w-6xl grid-cols-2 gap-3 px-4 py-6 sm:grid-cols-4",
			children: quick.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/explore",
				search: item.search,
				className: "rounded-card border border-line bg-surface px-4 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-medium text-fg",
					children: item.label
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: item.hint
				})]
			}, item.label))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-y border-line bg-surface",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mx-auto grid max-w-6xl grid-cols-2 gap-4 px-4 py-5 sm:grid-cols-4",
				children: [
					[formatCount(seed.total), "Live channels"],
					[String(seed.countryTotal), "Countries"],
					[String(seed.categoryTotal), "Categories"],
					[india ? "India" : "World", "Mode"]
				].map(([value, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-2xl text-fg",
					children: value
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: label
				})] }, label))
			})
		}),
		addedMovies.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-6xl px-4 py-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-3 flex items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl text-fg",
					children: "Movies"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/admin",
					className: "text-sm text-brass",
					children: "Admin"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "row-scroll",
				children: addedMovies.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MovieLinkCard, { item }, item.id))
			})]
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
			title: "YouTube lives",
			channels: youtube
		}),
		india ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
			title: "Malayalam channels",
			channels: seed.shelves.malayalam,
			search: {
				...emptySearch,
				q: "malayalam"
			}
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
			title: india ? "Popular in India" : "Popular worldwide",
			channels: india ? seed.shelves.indiaPopular : seed.shelves.worldPopular,
			search: india ? {
				...emptySearch,
				country: "IN"
			} : emptySearch
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-6xl px-4 py-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-3 flex items-end justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl text-fg",
					children: "Categories"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/explore",
					search: emptySearch,
					className: "text-sm text-brass",
					children: "See all"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4",
				children: seed.categories.slice(0, 12).map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/explore",
					search: {
						...emptySearch,
						category: cat.id
					},
					className: "rounded-card border border-line bg-surface px-4 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-medium text-fg",
						children: cat.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted",
						children: [formatCount(cat.count), " channels"]
					})]
				}, cat.id))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
			title: india ? "Indian news" : "News",
			channels: india ? seed.shelves.indiaNews : seed.shelves.worldNews,
			search: {
				...emptySearch,
				category: "news",
				country: india ? "IN" : ""
			}
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
			title: india ? "Indian sports" : "Sports",
			channels: india ? seed.shelves.indiaSports : seed.shelves.worldSports,
			search: {
				...emptySearch,
				category: "sports",
				country: india ? "IN" : ""
			}
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
			title: india ? "Indian entertainment" : "Entertainment",
			channels: india ? seed.shelves.indiaEntertainment : seed.shelves.worldEntertainment,
			search: {
				...emptySearch,
				category: "entertainment",
				country: india ? "IN" : ""
			}
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
			title: india ? "Indian movie channels" : "Movie channels",
			channels: india ? seed.shelves.indiaMovies : seed.shelves.worldMovies,
			search: {
				...emptySearch,
				category: "movies",
				country: india ? "IN" : ""
			}
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-6xl px-4 py-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-3 flex items-end justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl text-fg",
					children: "Browse by country"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/explore",
					search: emptySearch,
					className: "text-sm text-brass",
					children: "See all"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3",
				children: countries.map((country) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/explore",
					search: {
						...emptySearch,
						country: country.code
					},
					className: "flex items-center gap-3 rounded-card border border-line bg-surface px-4 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-2xl",
						"aria-hidden": "true",
						children: country.flag
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-fg",
						children: country.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-sm text-muted",
						children: [formatCount(country.count), " channels"]
					})] })]
				}, country.code))
			})]
		})
	] });
}
export { Home as component };
