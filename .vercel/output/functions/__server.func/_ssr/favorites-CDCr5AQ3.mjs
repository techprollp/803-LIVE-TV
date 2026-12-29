import { o as __toESM } from "../_runtime.mjs";
import { Jt as require_react, S as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as ChannelCard } from "./channel-card-CJcrcv8Z.mjs";
import { S as seed, i as FEATURED, p as usePrefs, v as findCatalogChannel } from "./router-C_-TJ5V_.mjs";
// node_modules/.nitro/vite/services/ssr/assets/favorites-CDCr5AQ3.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var seedMap = /* @__PURE__ */ new Map();
for (const shelf of Object.values(seed.shelves)) for (const channel of shelf) seedMap.set(channel.id, channel);
for (const channel of FEATURED) seedMap.set(channel.id, channel);
function FavoritesPage() {
	const ids = usePrefs((s) => s.favorites);
	const custom = usePrefs((s) => s.custom);
	const [extra, setExtra] = (0, import_react.useState)({});
	(0, import_react.useEffect)(() => {
		let cancel = false;
		const missing = ids.filter((id) => !seedMap.has(id) && !custom.some((item) => item.id === id));
		Promise.all(missing.map((id) => findCatalogChannel(id))).then((found) => {
			if (cancel) return;
			const next = {};
			for (const channel of found) if (channel) next[channel.id] = channel;
			setExtra(next);
		});
		return () => {
			cancel = true;
		};
	}, [ids, custom]);
	const channels = ids.map((id) => custom.find((item) => item.id === id) ?? seedMap.get(id) ?? extra[id]).filter((channel) => Boolean(channel));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl px-4 py-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm tracking-wide text-brass uppercase",
				children: "Saved on this device"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-1 text-4xl text-fg",
				children: "Favorites"
			}),
			channels.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 rounded-card border border-line bg-surface px-6 py-12 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-2xl text-fg",
						children: "No favorites yet"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-muted",
						children: "Open a channel and tap Save. The list stays in this browser."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "mt-6 inline-flex h-11 items-center rounded-full bg-brass px-4 text-sm font-semibold text-brass-fg",
						children: "Browse channels"
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4",
				children: channels.map((channel) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChannelCard, {
					channel,
					className: "w-auto"
				}, channel.id))
			})
		]
	});
}
export { FavoritesPage as component };
