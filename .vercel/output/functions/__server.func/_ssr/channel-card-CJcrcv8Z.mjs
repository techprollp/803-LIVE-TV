import { o as __toESM } from "../_runtime.mjs";
import { Jt as require_react, S as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as cn, h as countryFlag, m as categoryName } from "./router-C_-TJ5V_.mjs";
// node_modules/.nitro/vite/services/ssr/assets/channel-card-CJcrcv8Z.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function initials(name) {
	return name.replace(/[^A-Za-z0-9 ]/g, " ").trim().split(/\s+/).slice(0, 2).map((part) => part[0] ?? "").join("").toUpperCase() || "TV";
}
function LogoMark({ name, logo }) {
	const [failed, setFailed] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid h-full w-full place-items-center bg-surface-2",
		children: Boolean(logo) && !failed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: logo,
			alt: "",
			className: "h-16 w-3/4 object-contain",
			onError: () => setFailed(true)
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "font-display text-2xl text-brass",
			children: initials(name)
		})
	});
}
function ChannelCard({ channel, className }) {
	const cat = channel.categories[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: "/channel/$id",
		params: { id: channel.id },
		className: cn("group w-40 shrink-0 snap-start overflow-hidden rounded-card border border-line bg-surface transition-transform duration-200 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-brass", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative aspect-video",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogoMark, {
				name: channel.name,
				logo: channel.logo
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "absolute top-2 left-2 rounded-full bg-signal px-2 py-0.5 text-xs font-semibold tracking-wide text-signal-fg",
				children: "Live"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-0.5 px-3 py-2.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "line-clamp-2 text-sm font-medium text-fg",
				children: channel.name
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "truncate text-xs text-muted",
				children: [
					countryFlag(channel.country),
					" ",
					channel.country || "—",
					cat ? ` · ${categoryName(cat)}` : ""
				]
			})]
		})]
	});
}
export { LogoMark as n, ChannelCard as t };
