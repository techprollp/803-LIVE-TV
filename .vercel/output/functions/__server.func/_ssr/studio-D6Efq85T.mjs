import { o as __toESM } from "../_runtime.mjs";
import { Jt as require_react, S as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Trash2 } from "../_libs/lucide-react.mjs";
import { p as usePrefs } from "./router-C_-TJ5V_.mjs";
import { n as safeHttps, r as youtubeEmbed, t as parseYoutube } from "./youtube-B6XOUaru.mjs";
// node_modules/.nitro/vite/services/ssr/assets/studio-D6Efq85T.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function StudioPage() {
	const custom = usePrefs((s) => s.custom);
	const addCustom = usePrefs((s) => s.addCustom);
	const removeCustom = usePrefs((s) => s.removeCustom);
	const [name, setName] = (0, import_react.useState)("");
	const [youtube, setYoutube] = (0, import_react.useState)("");
	const [logo, setLogo] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [saved, setSaved] = (0, import_react.useState)("");
	function onSubmit(event) {
		event.preventDefault();
		setSaved("");
		const parsed = parseYoutube(youtube);
		if (!name.trim()) {
			setError("Give the channel a name.");
			return;
		}
		if (!parsed) {
			setError("Paste a YouTube watch link, live link, video ID, or channel ID.");
			return;
		}
		const channel = {
			id: `yt_${parsed.type === "channel" ? "ch_" : ""}${parsed.id}`,
			name: name.trim(),
			country: "IN",
			categories: ["youtube"],
			quality: "YouTube",
			logo: logo.trim() ? safeHttps(logo.trim()) : "",
			url: youtubeEmbed(parsed),
			youtube: parsed
		};
		if (logo.trim() && !channel.logo) {
			setError("Logo must be an https link, or leave it blank.");
			return;
		}
		addCustom(channel);
		setError("");
		setSaved(channel.name);
		setName("");
		setYoutube("");
		setLogo("");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto grid max-w-6xl gap-8 px-4 py-6 lg:grid-cols-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm tracking-wide text-brass uppercase",
				children: "On this device"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-1 text-4xl text-fg",
				children: "Your YouTube channels"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-muted",
				children: "Add a live or video from YouTube. It shows at the top of the guide and plays in the YouTube player. Nothing here is uploaded to a server."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit,
				className: "mt-6 space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm text-muted",
						children: ["Name", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: name,
							onChange: (event) => setName(event.target.value),
							className: "mt-1 h-11 w-full rounded-xl border border-line bg-surface px-3 text-fg",
							placeholder: "Big Boss Live"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm text-muted",
						children: ["YouTube URL or ID", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: youtube,
							onChange: (event) => setYoutube(event.target.value),
							className: "mt-1 h-11 w-full rounded-xl border border-line bg-surface px-3 text-fg",
							placeholder: "https://www.youtube.com/watch?v=…"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm text-muted",
						children: ["Logo URL (optional)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: logo,
							onChange: (event) => setLogo(event.target.value),
							className: "mt-1 h-11 w-full rounded-xl border border-line bg-surface px-3 text-fg",
							placeholder: "https://"
						})]
					}),
					error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-signal",
						children: error
					}) : null,
					saved ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-brass",
						children: [saved, " added."]
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						className: "h-11 rounded-full bg-brass px-5 text-sm font-semibold text-brass-fg",
						children: "Add channel"
					})
				]
			})
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "text-2xl text-fg",
			children: "Saved by you"
		}), custom.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-muted",
			children: "No extra channels yet. Big Boss lives already sit on the home page."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-4 space-y-2",
			children: custom.map((channel) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex items-center justify-between gap-3 rounded-card border border-line bg-surface px-4 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/channel/$id",
					params: { id: channel.id },
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block truncate text-fg",
						children: channel.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm text-muted",
						children: "YouTube"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": `Remove ${channel.name}`,
					onClick: () => removeCustom(channel.id),
					className: "grid size-11 shrink-0 place-items-center text-muted",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
				})]
			}, channel.id))
		})] })]
	});
}
export { StudioPage as component };
