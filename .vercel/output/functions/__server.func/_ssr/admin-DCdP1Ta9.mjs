import { o as __toESM } from "../_runtime.mjs";
import { Jt as require_react, S as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Trash2 } from "../_libs/lucide-react.mjs";
import { c as addMovieListing, d as removeListing, f as useListings, l as addYoutubeListing } from "./router-C_-TJ5V_.mjs";
// node_modules/.nitro/vite/services/ssr/assets/admin-DCdP1Ta9.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AdminPage() {
	const { rows, error, reload, setError } = useListings();
	const movies = (rows ?? []).filter((row) => row.kind === "movie");
	const videos = (rows ?? []).filter((row) => row.kind === "youtube");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl px-4 py-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm tracking-wide text-brass uppercase",
				children: "Dashboard"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-1 text-4xl text-fg",
				children: "Admin"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 max-w-2xl text-muted",
				children: "Add a movie page or a YouTube link. Both show on the home page for everyone, including after this site is published. A movie title opens that site in the browser. A YouTube link plays here."
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-signal",
				children: error
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 grid gap-6 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListingForm, {
					title: "Movie link",
					namePlaceholder: "Movie name",
					urlPlaceholder: "https://… movie page",
					urlLabel: "Movie page link",
					submitLabel: "Add movie",
					onSubmit: async (fields) => {
						await addMovieListing({ data: fields });
						await reload();
					},
					onError: setError
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListingForm, {
					title: "YouTube link",
					namePlaceholder: "Channel or video name",
					urlPlaceholder: "https://www.youtube.com/watch?v=…",
					urlLabel: "YouTube URL or ID",
					submitLabel: "Add YouTube",
					onSubmit: async (fields) => {
						await addYoutubeListing({ data: fields });
						await reload();
					},
					onError: setError
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 grid gap-6 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListingList, {
					title: "Movies on the home page",
					empty: "No movie links yet.",
					rows: movies,
					onRemove: async (id) => {
						await removeListing({ data: { id } });
						await reload();
					}
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListingList, {
					title: "YouTube on the home page",
					empty: "No YouTube links yet.",
					rows: videos,
					onRemove: async (id) => {
						await removeListing({ data: { id } });
						await reload();
					}
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-8 text-sm text-muted",
				children: [
					"Preview the public page on ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "text-brass",
						children: "Home"
					}),
					"."
				]
			})
		]
	});
}
function ListingForm({ title, namePlaceholder, urlPlaceholder, urlLabel, submitLabel, onSubmit, onError }) {
	const [name, setName] = (0, import_react.useState)("");
	const [url, setUrl] = (0, import_react.useState)("");
	const [poster, setPoster] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [note, setNote] = (0, import_react.useState)("");
	async function submit(event) {
		event.preventDefault();
		setBusy(true);
		setNote("");
		onError("");
		try {
			await onSubmit({
				name,
				url,
				poster
			});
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit: (event) => void submit(event),
		className: "rounded-card border border-line bg-surface p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-2xl text-fg",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-3 block text-sm text-muted",
				children: ["Name", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: name,
					onChange: (event) => setName(event.target.value),
					placeholder: namePlaceholder,
					className: "mt-1 h-11 w-full rounded-xl border border-line bg-bg px-3 text-fg"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-3 block text-sm text-muted",
				children: [urlLabel, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: url,
					onChange: (event) => setUrl(event.target.value),
					placeholder: urlPlaceholder,
					className: "mt-1 h-11 w-full rounded-xl border border-line bg-bg px-3 text-fg"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-3 block text-sm text-muted",
				children: ["Poster URL (optional)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: poster,
					onChange: (event) => setPoster(event.target.value),
					placeholder: "https://",
					className: "mt-1 h-11 w-full rounded-xl border border-line bg-bg px-3 text-fg"
				})]
			}),
			note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-brass",
				children: note
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "submit",
				disabled: busy,
				className: "mt-4 h-11 rounded-full bg-brass px-5 text-sm font-semibold text-brass-fg disabled:opacity-50",
				children: busy ? "Saving…" : submitLabel
			})
		]
	});
}
function ListingList({ title, empty, rows, onRemove }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
		className: "text-2xl text-fg",
		children: title
	}), rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mt-3 text-muted",
		children: empty
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "mt-3 space-y-2",
		children: rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
			className: "flex items-center justify-between gap-3 rounded-card border border-line bg-surface px-4 py-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "truncate text-fg",
					children: row.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "truncate text-sm text-muted",
					children: row.url
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"aria-label": `Remove ${row.name}`,
				onClick: () => void onRemove(row.id),
				className: "grid size-11 shrink-0 place-items-center text-muted",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
			})]
		}, row.id))
	})] });
}
export { AdminPage as component };
