import { p as ExternalLink } from "../_libs/lucide-react.mjs";
import { n as LogoMark } from "./channel-card-CJcrcv8Z.mjs";
import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/listing-card-DRh59DFP.js
var import_jsx_runtime = require_jsx_runtime();
function MovieLinkCard({ item, className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
		href: item.url,
		target: "_blank",
		rel: "noopener noreferrer",
		className: `group w-40 shrink-0 snap-start overflow-hidden rounded-card border border-line bg-surface transition-transform duration-200 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-brass ${className}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative aspect-video",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogoMark, {
				name: item.name,
				logo: item.poster || void 0
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "absolute top-2 left-2 inline-flex items-center gap-1 rounded-full bg-brass px-2 py-0.5 text-xs font-semibold text-brass-fg",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "size-3" }), "Site"]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-0.5 px-3 py-2.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "line-clamp-2 text-sm font-medium text-fg",
				children: item.name
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "truncate text-xs text-muted",
				children: "Opens the player site"
			})]
		})]
	});
}
export { MovieLinkCard as t };
