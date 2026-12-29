import { o as __toESM } from "../_runtime.mjs";
import { Jt as require_react, S as require_jsx_runtime, _ as createFileRoute, b as useNavigate, d as HeadContent, f as useRouterState, g as lazyRouteComponent, h as Outlet, m as createRouter, u as Scripts, v as createRootRoute, x as useRouter, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { f as Heart, i as TriangleAlert, o as Search, s as Play, t as X, u as Menu } from "../_libs/lucide-react.mjs";
import { a as string, i as object, n as literal, o as union, r as number } from "../_libs/zod.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
import { n as TSS_SERVER_FUNCTION, r as getServerFnById, t as createServerFn } from "./ssr.mjs";
import { r as youtubeEmbed } from "./youtube-B6XOUaru.mjs";
// node_modules/.nitro/vite/services/ssr/assets/router-C_-TJ5V_.js
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react());
var __defProp = Object.defineProperty;
var __exportAll = (all, flags) => {
	let target = Object.setPrototypeOf({}, null);
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!(flags & 1)) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return flags & 2 ? target : Object.preventExtensions(target);
};
var FALLBACK_MESSAGE = "An unexpected error occurred. Try reloading the page.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 bg-bg px-6 text-center text-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-signal",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-2xl",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-muted",
				children: errorMessage(error)
			})
		]
	});
}
/**
* Path-based preview hosts serve the dev server under `/{port_id}/` and strip
* that prefix before forwarding, so SSR sees `/` while the browser URL keeps the
* prefix. TanStack Start resets `basepath` on hydration, so a `rewrite` keeps
* client routing and generated links aligned with the public URL.
*/
var PATH_BASED_PREVIEW_HOSTS = /* @__PURE__ */ new Set([
	"preview.grok.genai.mil",
	"preview.grok.mil",
	"preview.grokgsac.com"
]);
var PORT_ID_PREFIX = /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i;
function previewPathPrefix(hostname, pathname) {
	if (!PATH_BASED_PREVIEW_HOSTS.has(hostname.toLowerCase())) return void 0;
	return PORT_ID_PREFIX.exec(pathname)?.[0];
}
function prefixRewrite(prefix) {
	return {
		input: ({ url }) => {
			if (url.pathname === prefix) url.pathname = "/";
			else if (url.pathname.startsWith(`${prefix}/`)) url.pathname = url.pathname.slice(prefix.length);
			return url;
		},
		output: ({ url }) => {
			url.pathname = `${prefix}${url.pathname}`;
			return url;
		}
	};
}
function previewPathRewrite() {
	if (typeof window === "undefined") return void 0;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? prefixRewrite(prefix) : void 0;
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var seed_default = {
	total: 10450,
	countryTotal: 182,
	categoryTotal: 29,
	countries: [
		{
			"code": "US",
			"name": "United States",
			"flag": "🇺🇸",
			"count": 1696
		},
		{
			"code": "IN",
			"name": "India",
			"flag": "🇮🇳",
			"count": 789
		},
		{
			"code": "RU",
			"name": "Russia",
			"flag": "🇷🇺",
			"count": 415
		},
		{
			"code": "DE",
			"name": "Germany",
			"flag": "🇩🇪",
			"count": 356
		},
		{
			"code": "IT",
			"name": "Italy",
			"flag": "🇮🇹",
			"count": 311
		},
		{
			"code": "ES",
			"name": "Spain",
			"flag": "🇪🇸",
			"count": 276
		},
		{
			"code": "BR",
			"name": "Brazil",
			"flag": "🇧🇷",
			"count": 235
		},
		{
			"code": "DO",
			"name": "Dominican Republic",
			"flag": "🇩🇴",
			"count": 235
		},
		{
			"code": "FR",
			"name": "France",
			"flag": "🇫🇷",
			"count": 221
		},
		{
			"code": "RO",
			"name": "Romania",
			"flag": "🇷🇴",
			"count": 210
		},
		{
			"code": "CL",
			"name": "Chile",
			"flag": "🇨🇱",
			"count": 201
		},
		{
			"code": "UK",
			"name": "United Kingdom",
			"flag": "🇬🇧",
			"count": 195
		},
		{
			"code": "AR",
			"name": "Argentina",
			"flag": "🇦🇷",
			"count": 182
		},
		{
			"code": "PE",
			"name": "Peru",
			"flag": "🇵🇪",
			"count": 179
		},
		{
			"code": "SE",
			"name": "Sweden",
			"flag": "🇸🇪",
			"count": 177
		},
		{
			"code": "MX",
			"name": "Mexico",
			"flag": "🇲🇽",
			"count": 174
		},
		{
			"code": "CN",
			"name": "China",
			"flag": "🇨🇳",
			"count": 172
		},
		{
			"code": "TR",
			"name": "Turkiye",
			"flag": "🇹🇷",
			"count": 168
		},
		{
			"code": "NL",
			"name": "Netherlands",
			"flag": "🇳🇱",
			"count": 162
		},
		{
			"code": "HU",
			"name": "Hungary",
			"flag": "🇭🇺",
			"count": 149
		},
		{
			"code": "UA",
			"name": "Ukraine",
			"flag": "🇺🇦",
			"count": 136
		},
		{
			"code": "CO",
			"name": "Colombia",
			"flag": "🇨🇴",
			"count": 132
		},
		{
			"code": "ID",
			"name": "Indonesia",
			"flag": "🇮🇩",
			"count": 130
		},
		{
			"code": "CA",
			"name": "Canada",
			"flag": "🇨🇦",
			"count": 129
		},
		{
			"code": "PL",
			"name": "Poland",
			"flag": "🇵🇱",
			"count": 119
		},
		{
			"code": "IR",
			"name": "Iran",
			"flag": "🇮🇷",
			"count": 118
		},
		{
			"code": "VN",
			"name": "Vietnam",
			"flag": "🇻🇳",
			"count": 102
		},
		{
			"code": "PK",
			"name": "Pakistan",
			"flag": "🇵🇰",
			"count": 92
		},
		{
			"code": "HN",
			"name": "Honduras",
			"flag": "🇭🇳",
			"count": 84
		},
		{
			"code": "CZ",
			"name": "Czech Republic",
			"flag": "🇨🇿",
			"count": 83
		},
		{
			"code": "BO",
			"name": "Bolivia",
			"flag": "🇧🇴",
			"count": 82
		},
		{
			"code": "EC",
			"name": "Ecuador",
			"flag": "🇪🇨",
			"count": 81
		},
		{
			"code": "VE",
			"name": "Venezuela",
			"flag": "🇻🇪",
			"count": 81
		},
		{
			"code": "BG",
			"name": "Bulgaria",
			"flag": "🇧🇬",
			"count": 76
		},
		{
			"code": "GR",
			"name": "Greece",
			"flag": "🇬🇷",
			"count": 74
		},
		{
			"code": "IL",
			"name": "Israel",
			"flag": "🇮🇱",
			"count": 74
		},
		{
			"code": "KR",
			"name": "South Korea",
			"flag": "🇰🇷",
			"count": 72
		},
		{
			"code": "TH",
			"name": "Thailand",
			"flag": "🇹🇭",
			"count": 68
		},
		{
			"code": "PY",
			"name": "Paraguay",
			"flag": "🇵🇾",
			"count": 67
		},
		{
			"code": "AE",
			"name": "United Arab Emirates",
			"flag": "🇦🇪",
			"count": 67
		},
		{
			"code": "CR",
			"name": "Costa Rica",
			"flag": "🇨🇷",
			"count": 66
		},
		{
			"code": "GT",
			"name": "Guatemala",
			"flag": "🇬🇹",
			"count": 64
		},
		{
			"code": "QA",
			"name": "Qatar",
			"flag": "🇶🇦",
			"count": 62
		},
		{
			"code": "SA",
			"name": "Saudi Arabia",
			"flag": "🇸🇦",
			"count": 62
		},
		{
			"code": "SK",
			"name": "Slovakia",
			"flag": "🇸🇰",
			"count": 62
		},
		{
			"code": "IQ",
			"name": "Iraq",
			"flag": "🇮🇶",
			"count": 58
		},
		{
			"code": "NG",
			"name": "Nigeria",
			"flag": "🇳🇬",
			"count": 58
		},
		{
			"code": "PT",
			"name": "Portugal",
			"flag": "🇵🇹",
			"count": 57
		},
		{
			"code": "AU",
			"name": "Australia",
			"flag": "🇦🇺",
			"count": 38
		},
		{
			"code": "KE",
			"name": "Kenya",
			"flag": "🇰🇪",
			"count": 37
		},
		{
			"code": "MN",
			"name": "Mongolia",
			"flag": "🇲🇳",
			"count": 37
		},
		{
			"code": "CH",
			"name": "Switzerland",
			"flag": "🇨🇭",
			"count": 36
		},
		{
			"code": "TW",
			"name": "Taiwan",
			"flag": "🇹🇼",
			"count": 36
		},
		{
			"code": "BE",
			"name": "Belgium",
			"flag": "🇧🇪",
			"count": 35
		},
		{
			"code": "RS",
			"name": "Serbia",
			"flag": "🇷🇸",
			"count": 35
		},
		{
			"code": "SV",
			"name": "El Salvador",
			"flag": "🇸🇻",
			"count": 33
		},
		{
			"code": "AT",
			"name": "Austria",
			"flag": "🇦🇹",
			"count": 31
		},
		{
			"code": "EG",
			"name": "Egypt",
			"flag": "🇪🇬",
			"count": 31
		},
		{
			"code": "LB",
			"name": "Lebanon",
			"flag": "🇱🇧",
			"count": 30
		},
		{
			"code": "MK",
			"name": "North Macedonia",
			"flag": "🇲🇰",
			"count": 29
		},
		{
			"code": "BD",
			"name": "Bangladesh",
			"flag": "🇧🇩",
			"count": 27
		},
		{
			"code": "UG",
			"name": "Uganda",
			"flag": "🇺🇬",
			"count": 27
		},
		{
			"code": "HK",
			"name": "Hong Kong",
			"flag": "🇭🇰",
			"count": 26
		},
		{
			"code": "PR",
			"name": "Puerto Rico",
			"flag": "🇵🇷",
			"count": 26
		},
		{
			"code": "KH",
			"name": "Cambodia",
			"flag": "🇰🇭",
			"count": 25
		},
		{
			"code": "ZA",
			"name": "South Africa",
			"flag": "🇿🇦",
			"count": 25
		},
		{
			"code": "AL",
			"name": "Albania",
			"flag": "🇦🇱",
			"count": 24
		},
		{
			"code": "HR",
			"name": "Croatia",
			"flag": "🇭🇷",
			"count": 24
		},
		{
			"code": "FI",
			"name": "Finland",
			"flag": "🇫🇮",
			"count": 23
		},
		{
			"code": "PA",
			"name": "Panama",
			"flag": "🇵🇦",
			"count": 23
		},
		{
			"code": "SG",
			"name": "Singapore",
			"flag": "🇸🇬",
			"count": 23
		},
		{
			"code": "EE",
			"name": "Estonia",
			"flag": "🇪🇪",
			"count": 22
		},
		{
			"code": "MD",
			"name": "Moldova",
			"flag": "🇲🇩",
			"count": 22
		},
		{
			"code": "AZ",
			"name": "Azerbaijan",
			"flag": "🇦🇿",
			"count": 21
		},
		{
			"code": "PS",
			"name": "Palestine",
			"flag": "🇵🇸",
			"count": 21
		},
		{
			"code": "CM",
			"name": "Cameroon",
			"flag": "🇨🇲",
			"count": 19
		},
		{
			"code": "JO",
			"name": "Jordan",
			"flag": "🇯🇴",
			"count": 19
		},
		{
			"code": "MM",
			"name": "Myanmar",
			"flag": "🇲🇲",
			"count": 19
		},
		{
			"code": "NI",
			"name": "Nicaragua",
			"flag": "🇳🇮",
			"count": 19
		},
		{
			"code": "LK",
			"name": "Sri Lanka",
			"flag": "🇱🇰",
			"count": 19
		},
		{
			"code": "CD",
			"name": "Democratic Republic of the Congo",
			"flag": "🇨🇩",
			"count": 18
		},
		{
			"code": "CI",
			"name": "Ivory Coast",
			"flag": "🇨🇮",
			"count": 18
		},
		{
			"code": "CY",
			"name": "Cyprus",
			"flag": "🇨🇾",
			"count": 17
		},
		{
			"code": "JP",
			"name": "Japan",
			"flag": "🇯🇵",
			"count": 17
		},
		{
			"code": "KZ",
			"name": "Kazakhstan",
			"flag": "🇰🇿",
			"count": 17
		},
		{
			"code": "AF",
			"name": "Afghanistan",
			"flag": "🇦🇫",
			"count": 16
		},
		{
			"code": "DZ",
			"name": "Algeria",
			"flag": "🇩🇿",
			"count": 16
		},
		{
			"code": "BA",
			"name": "Bosnia and Herzegovina",
			"flag": "🇧🇦",
			"count": 16
		},
		{
			"code": "BY",
			"name": "Belarus",
			"flag": "🇧🇾",
			"count": 15
		},
		{
			"code": "GE",
			"name": "Georgia",
			"flag": "🇬🇪",
			"count": 15
		},
		{
			"code": "IE",
			"name": "Ireland",
			"flag": "🇮🇪",
			"count": 15
		},
		{
			"code": "KG",
			"name": "Kyrgyzstan",
			"flag": "🇰🇬",
			"count": 15
		},
		{
			"code": "PH",
			"name": "Philippines",
			"flag": "🇵🇭",
			"count": 15
		},
		{
			"code": "SN",
			"name": "Senegal",
			"flag": "🇸🇳",
			"count": 15
		},
		{
			"code": "KW",
			"name": "Kuwait",
			"flag": "🇰🇼",
			"count": 14
		},
		{
			"code": "MA",
			"name": "Morocco",
			"flag": "🇲🇦",
			"count": 14
		},
		{
			"code": "TJ",
			"name": "Tajikistan",
			"flag": "🇹🇯",
			"count": 14
		},
		{
			"code": "HT",
			"name": "Haiti",
			"flag": "🇭🇹",
			"count": 13
		},
		{
			"code": "XK",
			"name": "Kosovo",
			"flag": "🇽🇰",
			"count": 13
		},
		{
			"code": "LT",
			"name": "Lithuania",
			"flag": "🇱🇹",
			"count": 13
		},
		{
			"code": "NO",
			"name": "Norway",
			"flag": "🇳🇴",
			"count": 13
		},
		{
			"code": "BJ",
			"name": "Benin",
			"flag": "🇧🇯",
			"count": 12
		},
		{
			"code": "GH",
			"name": "Ghana",
			"flag": "🇬🇭",
			"count": 12
		},
		{
			"code": "LU",
			"name": "Luxembourg",
			"flag": "🇱🇺",
			"count": 12
		},
		{
			"code": "UY",
			"name": "Uruguay",
			"flag": "🇺🇾",
			"count": 12
		},
		{
			"code": "AW",
			"name": "Aruba",
			"flag": "🇦🇼",
			"count": 11
		},
		{
			"code": "DK",
			"name": "Denmark",
			"flag": "🇩🇰",
			"count": 11
		},
		{
			"code": "LV",
			"name": "Latvia",
			"flag": "🇱🇻",
			"count": 11
		},
		{
			"code": "NZ",
			"name": "New Zealand",
			"flag": "🇳🇿",
			"count": 11
		},
		{
			"code": "SI",
			"name": "Slovenia",
			"flag": "🇸🇮",
			"count": 11
		},
		{
			"code": "SY",
			"name": "Syria",
			"flag": "🇸🇾",
			"count": 11
		},
		{
			"code": "TG",
			"name": "Togo",
			"flag": "🇹🇬",
			"count": 11
		},
		{
			"code": "TN",
			"name": "Tunisia",
			"flag": "🇹🇳",
			"count": 11
		},
		{
			"code": "MV",
			"name": "Maldives",
			"flag": "🇲🇻",
			"count": 10
		},
		{
			"code": "GN",
			"name": "Guinea",
			"flag": "🇬🇳",
			"count": 9
		},
		{
			"code": "NP",
			"name": "Nepal",
			"flag": "🇳🇵",
			"count": 9
		},
		{
			"code": "JM",
			"name": "Jamaica",
			"flag": "🇯🇲",
			"count": 8
		},
		{
			"code": "LA",
			"name": "Laos",
			"flag": "🇱🇦",
			"count": 8
		},
		{
			"code": "MZ",
			"name": "Mozambique",
			"flag": "🇲🇿",
			"count": 8
		},
		{
			"code": "SO",
			"name": "Somalia",
			"flag": "🇸🇴",
			"count": 8
		},
		{
			"code": "TT",
			"name": "Trinidad and Tobago",
			"flag": "🇹🇹",
			"count": 8
		},
		{
			"code": "TM",
			"name": "Turkmenistan",
			"flag": "🇹🇲",
			"count": 8
		},
		{
			"code": "UZ",
			"name": "Uzbekistan",
			"flag": "🇺🇿",
			"count": 8
		},
		{
			"code": "YE",
			"name": "Yemen",
			"flag": "🇾🇪",
			"count": 8
		},
		{
			"code": "MY",
			"name": "Malaysia",
			"flag": "🇲🇾",
			"count": 7
		},
		{
			"code": "MT",
			"name": "Malta",
			"flag": "🇲🇹",
			"count": 7
		},
		{
			"code": "ME",
			"name": "Montenegro",
			"flag": "🇲🇪",
			"count": 7
		},
		{
			"code": "RW",
			"name": "Rwanda",
			"flag": "🇷🇼",
			"count": 7
		},
		{
			"code": "TZ",
			"name": "Tanzania",
			"flag": "🇹🇿",
			"count": 7
		},
		{
			"code": "BF",
			"name": "Burkina Faso",
			"flag": "🇧🇫",
			"count": 6
		},
		{
			"code": "MO",
			"name": "Macao",
			"flag": "🇲🇴",
			"count": 6
		},
		{
			"code": "MQ",
			"name": "Martinique",
			"flag": "🇲🇶",
			"count": 6
		},
		{
			"code": "SX",
			"name": "Sint Maarten",
			"flag": "🇸🇽",
			"count": 6
		},
		{
			"code": "BH",
			"name": "Bahrain",
			"flag": "🇧🇭",
			"count": 5
		},
		{
			"code": "BQ",
			"name": "Bonaire",
			"flag": "🇧🇶",
			"count": 5
		},
		{
			"code": "CW",
			"name": "Curacao",
			"flag": "🇨🇼",
			"count": 5
		},
		{
			"code": "GP",
			"name": "Guadeloupe",
			"flag": "🇬🇵",
			"count": 5
		},
		{
			"code": "OM",
			"name": "Oman",
			"flag": "🇴🇲",
			"count": 5
		},
		{
			"code": "CG",
			"name": "Republic of the Congo",
			"flag": "🇨🇬",
			"count": 5
		},
		{
			"code": "SD",
			"name": "Sudan",
			"flag": "🇸🇩",
			"count": 5
		},
		{
			"code": "AM",
			"name": "Armenia",
			"flag": "🇦🇲",
			"count": 4
		},
		{
			"code": "BS",
			"name": "Bahamas",
			"flag": "🇧🇸",
			"count": 4
		},
		{
			"code": "CU",
			"name": "Cuba",
			"flag": "🇨🇺",
			"count": 4
		},
		{
			"code": "GY",
			"name": "Guyana",
			"flag": "🇬🇾",
			"count": 4
		},
		{
			"code": "IS",
			"name": "Iceland",
			"flag": "🇮🇸",
			"count": 4
		},
		{
			"code": "LY",
			"name": "Libya",
			"flag": "🇱🇾",
			"count": 4
		},
		{
			"code": "ML",
			"name": "Mali",
			"flag": "🇲🇱",
			"count": 4
		},
		{
			"code": "NE",
			"name": "Niger",
			"flag": "🇳🇪",
			"count": 4
		},
		{
			"code": "AO",
			"name": "Angola",
			"flag": "🇦🇴",
			"count": 3
		},
		{
			"code": "BI",
			"name": "Burundi",
			"flag": "🇧🇮",
			"count": 3
		},
		{
			"code": "GQ",
			"name": "Equatorial Guinea",
			"flag": "🇬🇶",
			"count": 3
		},
		{
			"code": "ET",
			"name": "Ethiopia",
			"flag": "🇪🇹",
			"count": 3
		},
		{
			"code": "MC",
			"name": "Monaco",
			"flag": "🇲🇨",
			"count": 3
		},
		{
			"code": "KP",
			"name": "North Korea",
			"flag": "🇰🇵",
			"count": 3
		},
		{
			"code": "KN",
			"name": "Saint Kitts and Nevis",
			"flag": "🇰🇳",
			"count": 3
		},
		{
			"code": "BZ",
			"name": "Belize",
			"flag": "🇧🇿",
			"count": 2
		},
		{
			"code": "VG",
			"name": "British Virgin Islands",
			"flag": "🇻🇬",
			"count": 2
		},
		{
			"code": "BN",
			"name": "Brunei",
			"flag": "🇧🇳",
			"count": 2
		},
		{
			"code": "GU",
			"name": "Guam",
			"flag": "🇬🇺",
			"count": 2
		},
		{
			"code": "NA",
			"name": "Namibia",
			"flag": "🇳🇦",
			"count": 2
		},
		{
			"code": "LC",
			"name": "Saint Lucia",
			"flag": "🇱🇨",
			"count": 2
		},
		{
			"code": "SM",
			"name": "San Marino",
			"flag": "🇸🇲",
			"count": 2
		},
		{
			"code": "SR",
			"name": "Suriname",
			"flag": "🇸🇷",
			"count": 2
		},
		{
			"code": "AD",
			"name": "Andorra",
			"flag": "🇦🇩",
			"count": 1
		},
		{
			"code": "AG",
			"name": "Antigua and Barbuda",
			"flag": "🇦🇬",
			"count": 1
		},
		{
			"code": "BB",
			"name": "Barbados",
			"flag": "🇧🇧",
			"count": 1
		},
		{
			"code": "CV",
			"name": "Cape Verde",
			"flag": "🇨🇻",
			"count": 1
		},
		{
			"code": "TD",
			"name": "Chad",
			"flag": "🇹🇩",
			"count": 1
		},
		{
			"code": "ER",
			"name": "Eritrea",
			"flag": "🇪🇷",
			"count": 1
		},
		{
			"code": "GF",
			"name": "French Guiana",
			"flag": "🇬🇫",
			"count": 1
		},
		{
			"code": "GM",
			"name": "Gambia",
			"flag": "🇬🇲",
			"count": 1
		},
		{
			"code": "MW",
			"name": "Malawi",
			"flag": "🇲🇼",
			"count": 1
		},
		{
			"code": "MR",
			"name": "Mauritania",
			"flag": "🇲🇷",
			"count": 1
		},
		{
			"code": "NC",
			"name": "New Caledonia",
			"flag": "🇳🇨",
			"count": 1
		},
		{
			"code": "PG",
			"name": "Papua New Guinea",
			"flag": "🇵🇬",
			"count": 1
		},
		{
			"code": "VC",
			"name": "Saint Vincent and the Grenadines",
			"flag": "🇻🇨",
			"count": 1
		},
		{
			"code": "WS",
			"name": "Samoa",
			"flag": "🇼🇸",
			"count": 1
		},
		{
			"code": "SL",
			"name": "Sierra Leone",
			"flag": "🇸🇱",
			"count": 1
		},
		{
			"code": "SS",
			"name": "South Sudan",
			"flag": "🇸🇸",
			"count": 1
		},
		{
			"code": "VA",
			"name": "Vatican City",
			"flag": "🇻🇦",
			"count": 1
		},
		{
			"code": "EH",
			"name": "Western Sahara",
			"flag": "🇪🇭",
			"count": 1
		},
		{
			"code": "ZW",
			"name": "Zimbabwe",
			"flag": "🇿🇼",
			"count": 1
		}
	],
	categories: [
		{
			"id": "general",
			"name": "General",
			"count": 2599
		},
		{
			"id": "news",
			"name": "News",
			"count": 1034
		},
		{
			"id": "entertainment",
			"name": "Entertainment",
			"count": 849
		},
		{
			"id": "religious",
			"name": "Religious",
			"count": 790
		},
		{
			"id": "music",
			"name": "Music",
			"count": 755
		},
		{
			"id": "movies",
			"name": "Movies",
			"count": 660
		},
		{
			"id": "sports",
			"name": "Sports",
			"count": 478
		},
		{
			"id": "kids",
			"name": "Kids",
			"count": 391
		},
		{
			"id": "series",
			"name": "Series",
			"count": 387
		},
		{
			"id": "documentary",
			"name": "Documentary",
			"count": 204
		},
		{
			"id": "culture",
			"name": "Culture",
			"count": 194
		},
		{
			"id": "education",
			"name": "Education",
			"count": 192
		},
		{
			"id": "legislative",
			"name": "Legislative",
			"count": 174
		},
		{
			"id": "lifestyle",
			"name": "Lifestyle",
			"count": 155
		},
		{
			"id": "comedy",
			"name": "Comedy",
			"count": 145
		},
		{
			"id": "animation",
			"name": "Animation",
			"count": 135
		},
		{
			"id": "classic",
			"name": "Classic",
			"count": 82
		},
		{
			"id": "shop",
			"name": "Shop",
			"count": 75
		},
		{
			"id": "business",
			"name": "Business",
			"count": 70
		},
		{
			"id": "outdoor",
			"name": "Outdoor",
			"count": 63
		},
		{
			"id": "travel",
			"name": "Travel",
			"count": 62
		},
		{
			"id": "cooking",
			"name": "Cooking",
			"count": 56
		},
		{
			"id": "family",
			"name": "Family",
			"count": 51
		},
		{
			"id": "public",
			"name": "Public",
			"count": 42
		},
		{
			"id": "auto",
			"name": "Auto",
			"count": 30
		},
		{
			"id": "science",
			"name": "Science",
			"count": 22
		},
		{
			"id": "weather",
			"name": "Weather",
			"count": 16
		},
		{
			"id": "relax",
			"name": "Relax",
			"count": 13
		},
		{
			"id": "interactive",
			"name": "Interactive",
			"count": 2
		}
	],
	shelves: /* @__PURE__ */ JSON.parse("{\"malayalam\":[{\"id\":\"24News.in\",\"name\":\"24 News\",\"country\":\"IN\",\"categories\":[\"news\"],\"quality\":\"576p\",\"logo\":\"https://sund-images.sunnxt.com/202222/300x300_24News_202222_d63feca0-79ae-47ea-b75a-66c17d456f4c.png\"},{\"id\":\"AmritaTV.in\",\"name\":\"Amrita TV\",\"country\":\"IN\",\"categories\":[\"entertainment\"],\"quality\":\"720p\",\"logo\":\"https://dtil.tmsimg.com/assets/s142632_ld_h15_aa.png?lock=720x540\"},{\"id\":\"Asianet.in\",\"name\":\"Asianet\",\"country\":\"IN\",\"categories\":[\"entertainment\"],\"quality\":\"1080p\",\"logo\":\"https://img10.hotstar.com/image/upload/f_auto/sources/r1/cms/prod/7408/1782289617408-h.jpg\"},{\"id\":\"AsianetCinema.in\",\"name\":\"Asianet Cinema\",\"country\":\"IN\",\"categories\":[\"movies\"],\"quality\":\"576p\",\"logo\":\"https://mena-img-cdn-lb.aws.playco.com/ev-livechannels-avod/AVODASIANETCINEMAY2025MML/AVODASIANETCINEMAY2025MML-title-logo-en.png\"},{\"id\":\"AsianetMiddleEast.in\",\"name\":\"Asianet Middle East\",\"country\":\"IN\",\"categories\":[\"entertainment\"],\"quality\":\"576p\",\"logo\":\"\"},{\"id\":\"AsianetMovies.in\",\"name\":\"Asianet Movies\",\"country\":\"IN\",\"categories\":[\"movies\"],\"quality\":\"396p\",\"logo\":\"https://img10.hotstar.com/image/upload/f_auto/sources/r1/cms/prod/7227/1782288617227-h.jpg\"},{\"id\":\"AsianetNews.in\",\"name\":\"Asianet News\",\"country\":\"IN\",\"categories\":[\"news\"],\"quality\":\"1080p\",\"logo\":\"https://dtil.tmsimg.com/assets/s142679_ld_h15_aa.png?lock=720x540\"},{\"id\":\"AsianetSuvarnaNews.in\",\"name\":\"Asianet Suvarna News\",\"country\":\"IN\",\"categories\":[\"news\"],\"quality\":\"1080p\",\"logo\":\"https://dtil.tmsimg.com/assets/s142682_ld_h15_aa.png?lock=720x540\"},{\"id\":\"DDMalayalam.in\",\"name\":\"DD Malayalam\",\"country\":\"IN\",\"categories\":[\"entertainment\"],\"quality\":\"504p\",\"logo\":\"https://ltsk-cdn.s3.eu-west-1.amazonaws.com/jumpstart/Temp_Live/cdn/HLS/Channel/transparentImages/DD%20Malayalam.png\"},{\"id\":\"HarvestTVKeralam.in\",\"name\":\"Harvest TV Keralam\",\"country\":\"IN\",\"categories\":[\"religious\"],\"quality\":\"720p\",\"logo\":\"\"},{\"id\":\"IN24News.in\",\"name\":\"IN 24 News\",\"country\":\"IN\",\"categories\":[\"news\"],\"quality\":\"1080p\",\"logo\":\"https://jiotvimages.cdn.jio.com/dare_images/images/in24news.png\"},{\"id\":\"JanamTV.in\",\"name\":\"Janam TV\",\"country\":\"IN\",\"categories\":[\"news\"],\"quality\":\"576p\",\"logo\":\"https://dtil.tmsimg.com/assets/s143221_ld_h15_aa.png?lock=720x540\"},{\"id\":\"JeevanTV.in\",\"name\":\"Jeevan TV\",\"country\":\"IN\",\"categories\":[\"general\"],\"quality\":\"576p\",\"logo\":\"https://jiotvimages.cdn.jio.com/dare_images/images/Jeevan_TV.png\"},{\"id\":\"K7KeralamChannel.in\",\"name\":\"K7 Keralam Channel\",\"country\":\"IN\",\"categories\":[\"entertainment\"],\"quality\":\"1080p\",\"logo\":\"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9HJ1d-xOsWKg7ZYyU7algdOhJspVrXQUvQnCxqKfsrw&s=10\"},{\"id\":\"KairaliArabia.in\",\"name\":\"Kairali Arabia\",\"country\":\"IN\",\"categories\":[\"general\"],\"quality\":\"576p\",\"logo\":\"\"},{\"id\":\"KairaliNews.in\",\"name\":\"Kairali News\",\"country\":\"IN\",\"categories\":[\"news\"],\"quality\":\"576p\",\"logo\":\"https://ltsk-cdn.s3.eu-west-1.amazonaws.com/jumpstart/Temp_Live/cdn/HLS/Channel/transparentImages/KAIRALI-NEWS.png\"},{\"id\":\"KairaliTV.in\",\"name\":\"Kairali TV\",\"country\":\"IN\",\"categories\":[\"general\"],\"quality\":\"576p\",\"logo\":\"https://dtil.tmsimg.com/assets/s143247_ld_h15_aa.png?lock=720x540\"},{\"id\":\"KairaliWe.in\",\"name\":\"Kairali We\",\"country\":\"IN\",\"categories\":[\"movies\"],\"quality\":\"576p\",\"logo\":\"https://ltsk-cdn.s3.eu-west-1.amazonaws.com/jumpstart/Temp_Live/cdn/HLS/Channel/transparentImages/We%20TV.png\"},{\"id\":\"KaumudyTV.in\",\"name\":\"Kaumudy TV\",\"country\":\"IN\",\"categories\":[\"general\"],\"quality\":\"720p\",\"logo\":\"https://dtil.tmsimg.com/assets/s143259_ld_h15_aa.png?lock=720x540\"},{\"id\":\"KeralaTodayTV.in\",\"name\":\"Kerala Today TV\",\"country\":\"IN\",\"categories\":[\"entertainment\"],\"quality\":\"1080p\",\"logo\":\"https://play-lh.googleusercontent.com/JpdLqTP2IiQDuLkr_jw0QeeDHfHOPd-vk00pnPF06f95Jca01t7v2BbrSENDeNuHktB2t0EbSfk_XyXvvUAumQ\"},{\"id\":\"KeralaVision.in\",\"name\":\"Kerala Vision\",\"country\":\"IN\",\"categories\":[\"entertainment\"],\"quality\":\"576p\",\"logo\":\"\"},{\"id\":\"ManoramaNews.in\",\"name\":\"Manorama News\",\"country\":\"IN\",\"categories\":[\"news\"],\"quality\":\"576p\",\"logo\":\"https://dvdh7g0f0hwck.cloudfront.net/assets/images/channel/ManoramaNews_Transparent_51fe619b-b5fb-43ab-b231-63f2a6b39950.png\"},{\"id\":\"MathrubhumiNews.in\",\"name\":\"Mathrubhumi News\",\"country\":\"IN\",\"categories\":[\"news\"],\"quality\":\"720p\",\"logo\":\"https://ltsk-cdn.s3.eu-west-1.amazonaws.com/jumpstart/Temp_Live/cdn/HLS/Channel/transparentImages/Mathrubhumi%20News.png\"},{\"id\":\"MazhavilManorama.in\",\"name\":\"Mazhavil Manorama\",\"country\":\"IN\",\"categories\":[\"entertainment\"],\"quality\":\"576p\",\"logo\":\"https://dtil.tmsimg.com/assets/s147769_ld_h15_aa.png?lock=720x540\"}],\"indiaPopular\":[{\"id\":\"24News.in\",\"name\":\"24 News\",\"country\":\"IN\",\"categories\":[\"news\"],\"quality\":\"576p\",\"logo\":\"https://sund-images.sunnxt.com/202222/300x300_24News_202222_d63feca0-79ae-47ea-b75a-66c17d456f4c.png\"},{\"id\":\"AmritaTV.in\",\"name\":\"Amrita TV\",\"country\":\"IN\",\"categories\":[\"entertainment\"],\"quality\":\"720p\",\"logo\":\"https://dtil.tmsimg.com/assets/s142632_ld_h15_aa.png?lock=720x540\"},{\"id\":\"Asianet.in\",\"name\":\"Asianet\",\"country\":\"IN\",\"categories\":[\"entertainment\"],\"quality\":\"1080p\",\"logo\":\"https://img10.hotstar.com/image/upload/f_auto/sources/r1/cms/prod/7408/1782289617408-h.jpg\"},{\"id\":\"AsianetCinema.in\",\"name\":\"Asianet Cinema\",\"country\":\"IN\",\"categories\":[\"movies\"],\"quality\":\"576p\",\"logo\":\"https://mena-img-cdn-lb.aws.playco.com/ev-livechannels-avod/AVODASIANETCINEMAY2025MML/AVODASIANETCINEMAY2025MML-title-logo-en.png\"},{\"id\":\"AsianetMiddleEast.in\",\"name\":\"Asianet Middle East\",\"country\":\"IN\",\"categories\":[\"entertainment\"],\"quality\":\"576p\",\"logo\":\"\"},{\"id\":\"AsianetMovies.in\",\"name\":\"Asianet Movies\",\"country\":\"IN\",\"categories\":[\"movies\"],\"quality\":\"396p\",\"logo\":\"https://img10.hotstar.com/image/upload/f_auto/sources/r1/cms/prod/7227/1782288617227-h.jpg\"},{\"id\":\"AsianetNews.in\",\"name\":\"Asianet News\",\"country\":\"IN\",\"categories\":[\"news\"],\"quality\":\"1080p\",\"logo\":\"https://dtil.tmsimg.com/assets/s142679_ld_h15_aa.png?lock=720x540\"},{\"id\":\"AsianetSuvarnaNews.in\",\"name\":\"Asianet Suvarna News\",\"country\":\"IN\",\"categories\":[\"news\"],\"quality\":\"1080p\",\"logo\":\"https://dtil.tmsimg.com/assets/s142682_ld_h15_aa.png?lock=720x540\"},{\"id\":\"DDMalayalam.in\",\"name\":\"DD Malayalam\",\"country\":\"IN\",\"categories\":[\"entertainment\"],\"quality\":\"504p\",\"logo\":\"https://ltsk-cdn.s3.eu-west-1.amazonaws.com/jumpstart/Temp_Live/cdn/HLS/Channel/transparentImages/DD%20Malayalam.png\"},{\"id\":\"HarvestTVKeralam.in\",\"name\":\"Harvest TV Keralam\",\"country\":\"IN\",\"categories\":[\"religious\"],\"quality\":\"720p\",\"logo\":\"\"},{\"id\":\"IN24News.in\",\"name\":\"IN 24 News\",\"country\":\"IN\",\"categories\":[\"news\"],\"quality\":\"1080p\",\"logo\":\"https://jiotvimages.cdn.jio.com/dare_images/images/in24news.png\"},{\"id\":\"JanamTV.in\",\"name\":\"Janam TV\",\"country\":\"IN\",\"categories\":[\"news\"],\"quality\":\"576p\",\"logo\":\"https://dtil.tmsimg.com/assets/s143221_ld_h15_aa.png?lock=720x540\"},{\"id\":\"JeevanTV.in\",\"name\":\"Jeevan TV\",\"country\":\"IN\",\"categories\":[\"general\"],\"quality\":\"576p\",\"logo\":\"https://jiotvimages.cdn.jio.com/dare_images/images/Jeevan_TV.png\"},{\"id\":\"K7KeralamChannel.in\",\"name\":\"K7 Keralam Channel\",\"country\":\"IN\",\"categories\":[\"entertainment\"],\"quality\":\"1080p\",\"logo\":\"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9HJ1d-xOsWKg7ZYyU7algdOhJspVrXQUvQnCxqKfsrw&s=10\"},{\"id\":\"KairaliArabia.in\",\"name\":\"Kairali Arabia\",\"country\":\"IN\",\"categories\":[\"general\"],\"quality\":\"576p\",\"logo\":\"\"},{\"id\":\"KairaliNews.in\",\"name\":\"Kairali News\",\"country\":\"IN\",\"categories\":[\"news\"],\"quality\":\"576p\",\"logo\":\"https://ltsk-cdn.s3.eu-west-1.amazonaws.com/jumpstart/Temp_Live/cdn/HLS/Channel/transparentImages/KAIRALI-NEWS.png\"},{\"id\":\"KairaliTV.in\",\"name\":\"Kairali TV\",\"country\":\"IN\",\"categories\":[\"general\"],\"quality\":\"576p\",\"logo\":\"https://dtil.tmsimg.com/assets/s143247_ld_h15_aa.png?lock=720x540\"},{\"id\":\"KairaliWe.in\",\"name\":\"Kairali We\",\"country\":\"IN\",\"categories\":[\"movies\"],\"quality\":\"576p\",\"logo\":\"https://ltsk-cdn.s3.eu-west-1.amazonaws.com/jumpstart/Temp_Live/cdn/HLS/Channel/transparentImages/We%20TV.png\"},{\"id\":\"KaumudyTV.in\",\"name\":\"Kaumudy TV\",\"country\":\"IN\",\"categories\":[\"general\"],\"quality\":\"720p\",\"logo\":\"https://dtil.tmsimg.com/assets/s143259_ld_h15_aa.png?lock=720x540\"},{\"id\":\"KeralaTodayTV.in\",\"name\":\"Kerala Today TV\",\"country\":\"IN\",\"categories\":[\"entertainment\"],\"quality\":\"1080p\",\"logo\":\"https://play-lh.googleusercontent.com/JpdLqTP2IiQDuLkr_jw0QeeDHfHOPd-vk00pnPF06f95Jca01t7v2BbrSENDeNuHktB2t0EbSfk_XyXvvUAumQ\"}],\"worldPopular\":[{\"id\":\"24.sk\",\"name\":\":24\",\"country\":\"SK\",\"categories\":[\"news\"],\"quality\":\"1080p\",\"logo\":\"\"},{\"id\":\"OPA.cr\",\"name\":\"¡OPA!\",\"country\":\"CR\",\"categories\":[\"entertainment\"],\"quality\":\"1080i\",\"logo\":\"\"},{\"id\":\"red.ru\",\"name\":\".red\",\"country\":\"RU\",\"categories\":[\"entertainment\"],\"quality\":\"1080p\",\"logo\":\"\"},{\"id\":\"AndTV.in\",\"name\":\"&TV\",\"country\":\"IN\",\"categories\":[\"movies\"],\"quality\":\"1080p\",\"logo\":\"https://dvdh7g0f0hwck.cloudfront.net/assets/images/channel/%26TV_Transparent_c5cc189b-8493-48d2-b07c-3fa4f92d754a.png\"},{\"id\":\"1Plus1Marafon.ua\",\"name\":\"1+1 Marafon\",\"country\":\"UA\",\"categories\":[\"general\"],\"quality\":\"1080p\",\"logo\":\"\"},{\"id\":\"12tvAlicante.es\",\"name\":\"12tv Alicante\",\"country\":\"ES\",\"categories\":[\"general\"],\"quality\":\"1080p\",\"logo\":\"\"},{\"id\":\"13Festival.cl\",\"name\":\"13 Festival\",\"country\":\"CL\",\"categories\":[\"music\"],\"quality\":\"1080p\",\"logo\":\"\"},{\"id\":\"13Realities.cl\",\"name\":\"13 Realities\",\"country\":\"CL\",\"categories\":[\"entertainment\"],\"quality\":\"1080p\",\"logo\":\"\"},{\"id\":\"13SiamThai.th\",\"name\":\"13 Siam Thai\",\"country\":\"TH\",\"categories\":[\"news\"],\"quality\":\"1080p\",\"logo\":\"\"},{\"id\":\"13Ulica.pl\",\"name\":\"13 Ulica\",\"country\":\"PL\",\"categories\":[\"entertainment\"],\"quality\":\"1080p\",\"logo\":\"\"},{\"id\":\"13emeRue.fr\",\"name\":\"13eme Rue\",\"country\":\"FR\",\"categories\":[\"entertainment\"],\"quality\":\"1080p\",\"logo\":\"\"},{\"id\":\"15PlusMusic.ru\",\"name\":\"15+ Music\",\"country\":\"RU\",\"categories\":[\"music\"],\"quality\":\"1080p\",\"logo\":\"\"},{\"id\":\"1TwenteTV.nl\",\"name\":\"1Twente TV\",\"country\":\"NL\",\"categories\":[\"general\"],\"quality\":\"1080p\",\"logo\":\"\"},{\"id\":\"20.it\",\"name\":\"20\",\"country\":\"IT\",\"categories\":[\"entertainment\"],\"quality\":\"1080p\",\"logo\":\"https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/20_Mediaset_2018.svg/960px-20_Mediaset_2018.svg.png\"},{\"id\":\"24TV.tr\",\"name\":\"24 TV\",\"country\":\"TR\",\"categories\":[\"news\"],\"quality\":\"1080p\",\"logo\":\"\"},{\"id\":\"2MMonde.ma\",\"name\":\"2M Monde\",\"country\":\"MA\",\"categories\":[\"general\"],\"quality\":\"1080p\",\"logo\":\"\"},{\"id\":\"2TV.lt\",\"name\":\"2TV\",\"country\":\"LT\",\"categories\":[\"music\"],\"quality\":\"1080p\",\"logo\":\"\"},{\"id\":\"316Channel.sa\",\"name\":\"3.16 Channel\",\"country\":\"SA\",\"categories\":[\"general\"],\"quality\":\"1080p\",\"logo\":\"https://raw.githubusercontent.com/songwenhui239/Songwenhui239/refs/heads/main/3.16%20Channel.jpeg\"},{\"id\":\"360.tr\",\"name\":\"360\",\"country\":\"TR\",\"categories\":[\"news\"],\"quality\":\"1080p\",\"logo\":\"\"},{\"id\":\"360TuneBox.nl\",\"name\":\"360TuneBox\",\"country\":\"NL\",\"categories\":[\"music\"],\"quality\":\"1080p\",\"logo\":\"\"}],\"indiaNews\":[{\"id\":\"10TV.in\",\"name\":\"10 TV\",\"country\":\"IN\",\"categories\":[\"news\"],\"quality\":\"720p\",\"logo\":\"https://dtil.tmsimg.com/assets/s142495_ld_h15_aa.png?lock=720x540\"},{\"id\":\"24News.in\",\"name\":\"24 News\",\"country\":\"IN\",\"categories\":[\"news\"],\"quality\":\"576p\",\"logo\":\"https://sund-images.sunnxt.com/202222/300x300_24News_202222_d63feca0-79ae-47ea-b75a-66c17d456f4c.png\"},{\"id\":\"4TVNews.in\",\"name\":\"4TV News\",\"country\":\"IN\",\"categories\":[\"news\"],\"quality\":\"576p\",\"logo\":\"https://jiotvimages.cdn.jio.com/dare_images/images/4_TV.png\"},{\"id\":\"6TVTelugu.in\",\"name\":\"6 TV Telugu\",\"country\":\"IN\",\"categories\":[\"news\"],\"quality\":\"576p\",\"logo\":\"\"},{\"id\":\"9PlusNews.in\",\"name\":\"9 Plus News\",\"country\":\"IN\",\"categories\":[\"news\"],\"quality\":\"1080p\",\"logo\":\"https://jiotvimages.cdn.jio.com/dare_images/images/9plusnews.png\"},{\"id\":\"99TV.in\",\"name\":\"99TV\",\"country\":\"IN\",\"categories\":[\"news\"],\"quality\":\"720p\",\"logo\":\"\"},{\"id\":\"AajKiKhabar.in\",\"name\":\"Aaj Ki Khabar\",\"country\":\"IN\",\"categories\":[\"news\"],\"quality\":\"576p\",\"logo\":\"https://m.media-amazon.com/images/I/71q8sOMPwHL.png\"},{\"id\":\"AajTak.in\",\"name\":\"Aaj Tak\",\"country\":\"IN\",\"categories\":[\"news\"],\"quality\":\"720p\",\"logo\":\"\"},{\"id\":\"ABCNews.in\",\"name\":\"ABC News\",\"country\":\"IN\",\"categories\":[\"news\"],\"quality\":\"1080p\",\"logo\":\"https://jiotvimages.cdn.jio.com/dare_images/images/ABC_News.png\"},{\"id\":\"ABNAndhraJyoti.in\",\"name\":\"ABN Andhra Jyoti\",\"country\":\"IN\",\"categories\":[\"news\"],\"quality\":\"1080p\",\"logo\":\"https://dtil.tmsimg.com/assets/s142517_ld_h15_aa.png?lock=720x540\"},{\"id\":\"ABPAnanda.in\",\"name\":\"ABP Ananda\",\"country\":\"IN\",\"categories\":[\"news\"],\"quality\":\"1080p\",\"logo\":\"https://ltsk-cdn.s3.eu-west-1.amazonaws.com/jumpstart/Temp_Live/cdn/HLS/Channel/transparentImages/ABP%20ANA.png\"},{\"id\":\"ABPAsmita.in\",\"name\":\"ABP Asmita\",\"country\":\"IN\",\"categories\":[\"news\"],\"quality\":\"1080p\",\"logo\":\"https://ltsk-cdn.s3.eu-west-1.amazonaws.com/jumpstart/Temp_Live/cdn/HLS/Channel/transparentImages/ABP%20ASM.png\"},{\"id\":\"ABPGanga.in\",\"name\":\"ABP Ganga\",\"country\":\"IN\",\"categories\":[\"news\"],\"quality\":\"1080p\",\"logo\":\"https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/ABP_Ganga.svg/500px-ABP_Ganga.svg.png\"},{\"id\":\"ABPMajha.in\",\"name\":\"ABP Majha\",\"country\":\"IN\",\"categories\":[\"news\"],\"quality\":\"576p\",\"logo\":\"https://dtil.tmsimg.com/assets/s142521_ld_h15_aa.png?lock=720x540\"},{\"id\":\"ABPNews.in\",\"name\":\"ABP News\",\"country\":\"IN\",\"categories\":[\"news\"],\"quality\":\"1080p\",\"logo\":\"https://ltsk-cdn.s3.eu-west-1.amazonaws.com/jumpstart/Temp_Live/cdn/HLS/Channel/transparentImages/ABP%20NWS.png\"},{\"id\":\"ABPSanjha.in\",\"name\":\"ABP Sanjha\",\"country\":\"IN\",\"categories\":[\"news\"],\"quality\":\"576p\",\"logo\":\"https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/ABP_Sanjha_logo.svg/500px-ABP_Sanjha_logo.svg.png\"}],\"worldNews\":[{\"id\":\"24.sk\",\"name\":\":24\",\"country\":\"SK\",\"categories\":[\"news\"],\"quality\":\"1080p\",\"logo\":\"\"},{\"id\":\"13SiamThai.th\",\"name\":\"13 Siam Thai\",\"country\":\"TH\",\"categories\":[\"news\"],\"quality\":\"1080p\",\"logo\":\"\"},{\"id\":\"24Horas.cl\",\"name\":\"24 Horas\",\"country\":\"CL\",\"categories\":[\"news\"],\"quality\":\"1080p\",\"logo\":\"\"},{\"id\":\"24TV.tr\",\"name\":\"24 TV\",\"country\":\"TR\",\"categories\":[\"news\"],\"quality\":\"1080p\",\"logo\":\"\"},{\"id\":\"360.tr\",\"name\":\"360\",\"country\":\"TR\",\"categories\":[\"news\"],\"quality\":\"1080p\",\"logo\":\"\"},{\"id\":\"360News.ru\",\"name\":\"360° News\",\"country\":\"RU\",\"categories\":[\"news\"],\"quality\":\"1080p\",\"logo\":\"\"},{\"id\":\"3CatExclusiu1.es\",\"name\":\"3Cat Exclusiu 1\",\"country\":\"ES\",\"categories\":[\"news\",\"public\"],\"quality\":\"1080p\",\"logo\":\"\"},{\"id\":\"3CatExclusiu2.es\",\"name\":\"3Cat Exclusiu 2\",\"country\":\"ES\",\"categories\":[\"news\",\"public\"],\"quality\":\"1080p\",\"logo\":\"\"},{\"id\":\"3CatExclusiu3.es\",\"name\":\"3Cat Exclusiu 3\",\"country\":\"ES\",\"categories\":[\"news\",\"public\"],\"quality\":\"1080p\",\"logo\":\"\"},{\"id\":\"3CatInfo.es\",\"name\":\"3CatInfo\",\"country\":\"ES\",\"categories\":[\"news\",\"public\"],\"quality\":\"1080p\",\"logo\":\"https://upload.wikimedia.org/wikipedia/commons/6/69/3CatInfo_logo.svg\"},{\"id\":\"4DmasNoticiasTV.py\",\"name\":\"4Dmas Noticias TV\",\"country\":\"PY\",\"categories\":[\"news\"],\"quality\":\"1080p\",\"logo\":\"https://i.ibb.co/1fb5BtN/unnamed.png\"},{\"id\":\"7Info.ci\",\"name\":\"7 Info\",\"country\":\"CI\",\"categories\":[\"news\"],\"quality\":\"1080p\",\"logo\":\"\"},{\"id\":\"9PlusNews.in\",\"name\":\"9 Plus News\",\"country\":\"IN\",\"categories\":[\"news\"],\"quality\":\"1080p\",\"logo\":\"https://jiotvimages.cdn.jio.com/dare_images/images/9plusnews.png\"},{\"id\":\"AHaber.tr\",\"name\":\"A Haber\",\"country\":\"TR\",\"categories\":[\"news\"],\"quality\":\"1080p\",\"logo\":\"https://upload.wikimedia.org/wikipedia/commons/7/7c/Ahaber_Logo.png\"},{\"id\":\"ANews.tr\",\"name\":\"A News\",\"country\":\"TR\",\"categories\":[\"news\"],\"quality\":\"1080p\",\"logo\":\"\"},{\"id\":\"APara.tr\",\"name\":\"A Para\",\"country\":\"TR\",\"categories\":[\"news\"],\"quality\":\"1080p\",\"logo\":\"\"}],\"indiaSports\":[{\"id\":\"DDSports.in\",\"name\":\"DD Sports\",\"country\":\"IN\",\"categories\":[\"sports\"],\"quality\":\"1080p\",\"logo\":\"https://ltsk-cdn.s3.eu-west-1.amazonaws.com/jumpstart/Temp_Live/cdn/HLS/Channel/transparentImages/DD%20Sports.png\"},{\"id\":\"Kabaddi24x7.in\",\"name\":\"Kabaddi 24x7\",\"country\":\"IN\",\"categories\":[\"sports\"],\"quality\":\"720p\",\"logo\":\"https://papaji.freetvindia.com/media/kabaddi_24x7.png\"},{\"id\":\"PickleballNow.in\",\"name\":\"Pickleball Now\",\"country\":\"IN\",\"categories\":[\"sports\"],\"quality\":\"720p\",\"logo\":\"https://jiotvimages.cdn.jio.com/dare_images/images/Pickleball_Now.png\"},{\"id\":\"StarSportsKhel.in\",\"name\":\"Star Sports Khel\",\"country\":\"IN\",\"categories\":[\"sports\"],\"quality\":\"1080p\",\"logo\":\"https://img10.hotstar.com/image/upload/f_auto/sources/r1/cms/prod/270/1782998020270-h.jpg\"}],\"worldSports\":[{\"id\":\"5Gold.il\",\"name\":\"5Gold\",\"country\":\"IL\",\"categories\":[\"sports\"],\"quality\":\"1080p\",\"logo\":\"\"},{\"id\":\"5Live.il\",\"name\":\"5Live\",\"country\":\"IL\",\"categories\":[\"sports\"],\"quality\":\"1080p\",\"logo\":\"\"},{\"id\":\"5Max.il\",\"name\":\"5Max\",\"country\":\"IL\",\"categories\":[\"sports\"],\"quality\":\"1080p\",\"logo\":\"https://i.postimg.cc/XNmh01pH/5sport-max-il.png\"},{\"id\":\"5Plus.il\",\"name\":\"5Plus\",\"country\":\"IL\",\"categories\":[\"sports\"],\"quality\":\"1080p\",\"logo\":\"\"},{\"id\":\"5Sport4K.il\",\"name\":\"5Sport 4K\",\"country\":\"IL\",\"categories\":[\"sports\"],\"quality\":\"1080p\",\"logo\":\"\"},{\"id\":\"5Stars.il\",\"name\":\"5Stars\",\"country\":\"IL\",\"categories\":[\"sports\"],\"quality\":\"1080p\",\"logo\":\"\"},{\"id\":\"ASpor.tr\",\"name\":\"A Spor\",\"country\":\"TR\",\"categories\":[\"sports\"],\"quality\":\"1080p\",\"logo\":\"\"},{\"id\":\"ACCDigitalNetwork.us\",\"name\":\"ACC Digital Network\",\"country\":\"US\",\"categories\":[\"sports\"],\"quality\":\"1080p\",\"logo\":\"\"},{\"id\":\"ACCNetwork.us\",\"name\":\"ACC Network\",\"country\":\"US\",\"categories\":[\"sports\"],\"quality\":\"1080p\",\"logo\":\"https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/ACC_Network_ESPN_logo.svg/960px-ACC_Network_ESPN_logo.svg.png\"},{\"id\":\"ACISportTV.it\",\"name\":\"ACI Sport TV\",\"country\":\"IT\",\"categories\":[\"sports\"],\"quality\":\"1080p\",\"logo\":\"\"},{\"id\":\"ACLCornholeTV.us\",\"name\":\"ACL Cornhole TV\",\"country\":\"US\",\"categories\":[\"sports\"],\"quality\":\"1080p\",\"logo\":\"\"},{\"id\":\"Africa24Sport.fr\",\"name\":\"Africa 24 Sport\",\"country\":\"FR\",\"categories\":[\"news\",\"sports\"],\"quality\":\"1080p\",\"logo\":\"https://i0.wp.com/africa24tv.com/wp-content/uploads/2023/12/LOGO-AFRICASPORT-4-HD-sans-fond.png?fit=512%2C107&ssl=1\"},{\"id\":\"AlfaSport.cy\",\"name\":\"Alfa Sport\",\"country\":\"CY\",\"categories\":[\"sports\"],\"quality\":\"1080p\",\"logo\":\"\"},{\"id\":\"AlkassEight.qa\",\"name\":\"Alkass Eight\",\"country\":\"QA\",\"categories\":[\"sports\"],\"quality\":\"1080p\",\"logo\":\"\"},{\"id\":\"AlkassFive.qa\",\"name\":\"Alkass Five\",\"country\":\"QA\",\"categories\":[\"sports\"],\"quality\":\"1080p\",\"logo\":\"\"},{\"id\":\"AlkassFour.qa\",\"name\":\"Alkass Four\",\"country\":\"QA\",\"categories\":[\"sports\"],\"quality\":\"1080p\",\"logo\":\"\"}],\"indiaEntertainment\":[{\"id\":\"AakaashAath.in\",\"name\":\"Aakaash Aath\",\"country\":\"IN\",\"categories\":[\"entertainment\"],\"quality\":\"576p\",\"logo\":\"https://dtil.tmsimg.com/assets/s142510_ld_h15_ab.png?lock=720x540\"},{\"id\":\"AlrightTV.in\",\"name\":\"Alright! TV\",\"country\":\"IN\",\"categories\":[\"entertainment\"],\"quality\":\"1080p\",\"logo\":\"https://jiotvimages.cdn.jio.com/dare_images/images/alrght.png\"},{\"id\":\"AmritaTV.in\",\"name\":\"Amrita TV\",\"country\":\"IN\",\"categories\":[\"entertainment\"],\"quality\":\"720p\",\"logo\":\"https://dtil.tmsimg.com/assets/s142632_ld_h15_aa.png?lock=720x540\"},{\"id\":\"AnjanTV.in\",\"name\":\"Anjan TV\",\"country\":\"IN\",\"categories\":[\"entertainment\"],\"quality\":\"576p\",\"logo\":\"https://ltsk-cdn.s3.eu-west-1.amazonaws.com/jumpstart/Temp_Live/cdn/HLS/Channel/transparentImages/anjan-transparent.png\"},{\"id\":\"Asianet.in\",\"name\":\"Asianet\",\"country\":\"IN\",\"categories\":[\"entertainment\"],\"quality\":\"1080p\",\"logo\":\"https://img10.hotstar.com/image/upload/f_auto/sources/r1/cms/prod/7408/1782289617408-h.jpg\"},{\"id\":\"AsianetMiddleEast.in\",\"name\":\"Asianet Middle East\",\"country\":\"IN\",\"categories\":[\"entertainment\"],\"quality\":\"576p\",\"logo\":\"\"},{\"id\":\"BigMagic.in\",\"name\":\"Big Magic\",\"country\":\"IN\",\"categories\":[\"entertainment\"],\"quality\":\"576p\",\"logo\":\"https://dtil.tmsimg.com/assets/GNLZZGG002YJ850.png?lock=720x540\"},{\"id\":\"BollywoodMasala.in\",\"name\":\"Bollywood Masala\",\"country\":\"IN\",\"categories\":[\"entertainment\"],\"quality\":\"1080p\",\"logo\":\"https://jiotvimages.cdn.jio.com/dare_images/images/bollywoodmasala.png\"},{\"id\":\"CCNET.in\",\"name\":\"CC NET\",\"country\":\"IN\",\"categories\":[\"entertainment\"],\"quality\":\"1080p\",\"logo\":\"https://play-lh.googleusercontent.com/q5iULjQ59LU1X_ExM6aKYQk64fouGbzBtdKTgNSgO8sHdGfTcgcbIaunns9pATnwu2ttBpAm-DftDzV6u-ClJg8\"},{\"id\":\"CCTVKunnamkulam.in\",\"name\":\"CCTV Kunnamkulam\",\"country\":\"IN\",\"categories\":[\"entertainment\"],\"quality\":\"720p\",\"logo\":\"https://i.ibb.co/ndPywxZ/cctv-logo.jpg\"},{\"id\":\"CineJomjomat.in\",\"name\":\"Cine Jomjomat\",\"country\":\"IN\",\"categories\":[\"entertainment\"],\"quality\":\"1080p\",\"logo\":\"https://jiotvimages.cdn.jio.com/dare_images/images/Cine_Jomjomat.png\"},{\"id\":\"CitiChannelOnline.in\",\"name\":\"Citi Channel Online\",\"country\":\"IN\",\"categories\":[\"entertainment\"],\"quality\":\"720p\",\"logo\":\"https://tataprime.wordpress.com/wp-content/uploads/2024/04/20240404_2325294121001855085015262.png?utm_source=chatgpt.com\"},{\"id\":\"CityChannelHD.in\",\"name\":\"City Channel HD\",\"country\":\"IN\",\"categories\":[\"entertainment\"],\"quality\":\"1080p\",\"logo\":\"https://play-lh.googleusercontent.com/i1oMnqeHg0lx5Dz-cndC9KWlDiwcY12_fif6YIVRYWZbw2CgpuGzabrWTPeh2aAa61PYXxSvWPtYlbSOLPbYmDs\"},{\"id\":\"CityVisionKannur.in\",\"name\":\"City Vision Kannur\",\"country\":\"IN\",\"categories\":[\"entertainment\"],\"quality\":\"576p\",\"logo\":\"https://play-lh.googleusercontent.com/eO1Si1pAb0f-4E5ZTHqOCvIrcVEtNBOgex-Y6lRQTYaV04mbjQpm4oJKmv42CIM5L12bdbmH6Voh7dXZk6ZW=w240-h480\"},{\"id\":\"Colors.in\",\"name\":\"Colors\",\"country\":\"IN\",\"categories\":[\"entertainment\"],\"quality\":\"576p\",\"logo\":\"https://img10.hotstar.com/image/upload/f_auto/sources/r1/cms/prod/108/1782291760108-h.jpg\"},{\"id\":\"ColorsGujarati.in\",\"name\":\"Colors Gujarati\",\"country\":\"IN\",\"categories\":[\"entertainment\"],\"quality\":\"396p\",\"logo\":\"https://img10.hotstar.com/image/upload/sources/r1/cms/prod/6493/1782290866493-h.jpg\"}],\"worldEntertainment\":[{\"id\":\"OPA.cr\",\"name\":\"¡OPA!\",\"country\":\"CR\",\"categories\":[\"entertainment\"],\"quality\":\"1080i\",\"logo\":\"\"},{\"id\":\"red.ru\",\"name\":\".red\",\"country\":\"RU\",\"categories\":[\"entertainment\"],\"quality\":\"1080p\",\"logo\":\"\"},{\"id\":\"13Realities.cl\",\"name\":\"13 Realities\",\"country\":\"CL\",\"categories\":[\"entertainment\"],\"quality\":\"1080p\",\"logo\":\"\"},{\"id\":\"13Ulica.pl\",\"name\":\"13 Ulica\",\"country\":\"PL\",\"categories\":[\"entertainment\"],\"quality\":\"1080p\",\"logo\":\"\"},{\"id\":\"13emeRue.fr\",\"name\":\"13eme Rue\",\"country\":\"FR\",\"categories\":[\"entertainment\"],\"quality\":\"1080p\",\"logo\":\"\"},{\"id\":\"20.it\",\"name\":\"20\",\"country\":\"IT\",\"categories\":[\"entertainment\"],\"quality\":\"1080p\",\"logo\":\"https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/20_Mediaset_2018.svg/960px-20_Mediaset_2018.svg.png\"},{\"id\":\"60DaysInbyAE.us\",\"name\":\"60 Days In by A&E\",\"country\":\"US\",\"categories\":[\"entertainment\"],\"quality\":\"1080p\",\"logo\":\"https://upload.wikimedia.org/wikipedia/en/thumb/b/b0/60_Days_In_Title_Image.jpg/250px-60_Days_In_Title_Image.jpg\"},{\"id\":\"7Gold.it\",\"name\":\"7 Gold\",\"country\":\"IT\",\"categories\":[\"entertainment\"],\"quality\":\"1080p\",\"logo\":\"https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/7gold.jpg/960px-7gold.jpg\"},{\"id\":\"AE.us\",\"name\":\"A&E\",\"country\":\"US\",\"categories\":[\"entertainment\"],\"quality\":\"1080p\",\"logo\":\"https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/A%26E_Network_logo.svg/960px-A%26E_Network_logo.svg.png\"},{\"id\":\"AELatinAmerica.us\",\"name\":\"A&E Latin America\",\"country\":\"US\",\"categories\":[\"entertainment\"],\"quality\":\"1080p\",\"logo\":\"https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/A%26E_Network_logo.svg/960px-A%26E_Network_logo.svg.png\"},{\"id\":\"AajEntertainment.pk\",\"name\":\"Aaj Entertainment\",\"country\":\"PK\",\"categories\":[\"entertainment\"],\"quality\":\"1080p\",\"logo\":\"https://i.ibb.co/xt5RBDds/Aaj-Entertainment-HD.png\"},{\"id\":\"AbsoluteRealitybyWETV.us\",\"name\":\"Absolute Reality by WE TV\",\"country\":\"US\",\"categories\":[\"entertainment\"],\"quality\":\"1080p\",\"logo\":\"\"},{\"id\":\"AdultSwimChannel5.us\",\"name\":\"Adult Swim Channel 5\",\"country\":\"US\",\"categories\":[\"entertainment\"],\"quality\":\"1080p\",\"logo\":\"\"},{\"id\":\"AdultSwimInfomercials.us\",\"name\":\"Adult Swim Infomercials\",\"country\":\"US\",\"categories\":[\"entertainment\"],\"quality\":\"1080p\",\"logo\":\"\"},{\"id\":\"AdultSwimLastStreamOnTheLeft.us\",\"name\":\"Adult Swim Last Stream On The Left\",\"country\":\"US\",\"categories\":[\"entertainment\"],\"quality\":\"1080p\",\"logo\":\"\"},{\"id\":\"AdultSwimMetalocalypse.us\",\"name\":\"Adult Swim Metalocalypse\",\"country\":\"US\",\"categories\":[\"entertainment\"],\"quality\":\"1080p\",\"logo\":\"\"}],\"indiaMovies\":[{\"id\":\"AndTV.in\",\"name\":\"&TV\",\"country\":\"IN\",\"categories\":[\"movies\"],\"quality\":\"1080p\",\"logo\":\"https://dvdh7g0f0hwck.cloudfront.net/assets/images/channel/%26TV_Transparent_c5cc189b-8493-48d2-b07c-3fa4f92d754a.png\"},{\"id\":\"AlankarTV.in\",\"name\":\"Alankar TV\",\"country\":\"IN\",\"categories\":[\"movies\"],\"quality\":\"720p\",\"logo\":\"https://dtil.tmsimg.com/assets/s142630_ld_h15_aa.png?lock=720x540\"},{\"id\":\"AllTimeMovies.in\",\"name\":\"All Time Movies\",\"country\":\"IN\",\"categories\":[\"movies\"],\"quality\":\"576p\",\"logo\":\"https://yt3.googleusercontent.com/U4INXhwmEUOABHoemQBpI6C9t4jb9iBmDvZ3ZT3lAb9Au_jVl32NL8XDpy-9cBjRJ2LP69Ovzg=s900-c-k-c0x00ffffff-no-rj\"},{\"id\":\"AnmolCinema.in\",\"name\":\"Anmol Cinema\",\"country\":\"IN\",\"categories\":[\"movies\"],\"quality\":\"576p\",\"logo\":\"https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_ZEE_ANMOL_CINEMA/images/LOGO_HD/LOGO_HD_image.png\"},{\"id\":\"AnmolCinema2.in\",\"name\":\"Anmol Cinema 2\",\"country\":\"IN\",\"categories\":[\"movies\"],\"quality\":\"576p\",\"logo\":\"https://dvdh7g0f0hwck.cloudfront.net/assets/images/channel/AnmolCinema2_Transparent_49fbb3ad-ca3c-4e37-9746-e826fcb521ee.png\"},{\"id\":\"AsianetCinema.in\",\"name\":\"Asianet Cinema\",\"country\":\"IN\",\"categories\":[\"movies\"],\"quality\":\"576p\",\"logo\":\"https://mena-img-cdn-lb.aws.playco.com/ev-livechannels-avod/AVODASIANETCINEMAY2025MML/AVODASIANETCINEMAY2025MML-title-logo-en.png\"},{\"id\":\"AsianetMovies.in\",\"name\":\"Asianet Movies\",\"country\":\"IN\",\"categories\":[\"movies\"],\"quality\":\"396p\",\"logo\":\"https://img10.hotstar.com/image/upload/f_auto/sources/r1/cms/prod/7227/1782288617227-h.jpg\"},{\"id\":\"B4UBhojpuri.in\",\"name\":\"B4U Bhojpuri\",\"country\":\"IN\",\"categories\":[\"movies\"],\"quality\":\"576p\",\"logo\":\"https://tvpnlogopus.samsungcloud.tv/platform/image/sourcelogo/vc/00/02/34/IN39000307N_20260623T013644SQUARE.png\"},{\"id\":\"B4UKadak.in\",\"name\":\"B4U Kadak\",\"country\":\"IN\",\"categories\":[\"movies\"],\"quality\":\"576p\",\"logo\":\"https://ltsk-cdn.s3.eu-west-1.amazonaws.com/jumpstart/Temp_Live/cdn/HLS/Channel/transparentImages/B4U-Kadak-BLACK-transparent.png\"},{\"id\":\"B4UMovies.in\",\"name\":\"B4U Movies\",\"country\":\"IN\",\"categories\":[\"movies\"],\"quality\":\"576p\",\"logo\":\"https://dtil.tmsimg.com/assets/s140063_ld_h9_aa.png?lock=720x540\"},{\"id\":\"BhojpuriCinema.in\",\"name\":\"Bhojpuri Cinema\",\"country\":\"IN\",\"categories\":[\"movies\"],\"quality\":\"1080p\",\"logo\":\"https://dtil.tmsimg.com/assets/s142713_ld_h15_aa.png?lock=720x540\"},{\"id\":\"Bollygold.in\",\"name\":\"Bollygold\",\"country\":\"IN\",\"categories\":[\"movies\"],\"quality\":\"1080p\",\"logo\":\"https://tvpnlogopus.samsungcloud.tv/platform/image/sourcelogo/vc/00/02/34/IN4000600Q_20260805T003941SQUARE.png\"},{\"id\":\"ColorsCineplex.in\",\"name\":\"Colors Cineplex\",\"country\":\"IN\",\"categories\":[\"movies\"],\"quality\":\"576p\",\"logo\":\"https://img10.hotstar.com/image/upload/f_auto/sources/r1/cms/prod/3042/1782291173042-h.jpg\"},{\"id\":\"EpicBhojpuri.in\",\"name\":\"Epic Bhojpuri\",\"country\":\"IN\",\"categories\":[\"movies\"],\"quality\":\"576p\",\"logo\":\"https://ltsk-cdn.s3.eu-west-1.amazonaws.com/jumpstart/Temp_Live/cdn/HLS/Channel/transparentImages/FILAMCHI_BHOJPURI_HINDI-transparent.png\"},{\"id\":\"ETVCinema.in\",\"name\":\"ETV Cinema\",\"country\":\"IN\",\"categories\":[\"movies\"],\"quality\":\"1080p\",\"logo\":\"https://ltsk-cdn.s3.eu-west-1.amazonaws.com/jumpstart/Temp_Live/cdn/HLS/Channel/transparentImages/ETV-cinema-HD-Logo_2000_X_1125_Transpharent.png\"},{\"id\":\"Goldmines.in\",\"name\":\"Goldmines\",\"country\":\"IN\",\"categories\":[\"movies\"],\"quality\":\"576p\",\"logo\":\"https://dtil.tmsimg.com/assets/s143087_ld_h15_aa.png?lock=720x540\"}],\"worldMovies\":[{\"id\":\"AndTV.in\",\"name\":\"&TV\",\"country\":\"IN\",\"categories\":[\"movies\"],\"quality\":\"1080p\",\"logo\":\"https://dvdh7g0f0hwck.cloudfront.net/assets/images/channel/%26TV_Transparent_c5cc189b-8493-48d2-b07c-3fa4f92d754a.png\"},{\"id\":\"50CentAction.us\",\"name\":\"50 Cent Action\",\"country\":\"US\",\"categories\":[\"movies\",\"series\"],\"quality\":\"1080p\",\"logo\":\"https://provider-static.plex.tv/epg/cms/production/bcfb9977-809f-49ae-acc7-430f2c6ffb26/50CentAction_Logo_1500x1000_DarkBG_-_Chris_Connors.png\"},{\"id\":\"Action24.gr\",\"name\":\"Action 24\",\"country\":\"GR\",\"categories\":[\"movies\"],\"quality\":\"1080p\",\"logo\":\"https://upload.wikimedia.org/wikipedia/commons/8/88/Action24-logo-small.png\"},{\"id\":\"Aflam.sa\",\"name\":\"Aflam\",\"country\":\"SA\",\"categories\":[\"movies\"],\"quality\":\"1080p\",\"logo\":\"\"},{\"id\":\"AlloCine.cm\",\"name\":\"Allo Cine\",\"country\":\"CM\",\"categories\":[\"movies\"],\"quality\":\"1080p\",\"logo\":\"https://raw.githubusercontent.com/songwenhui239/Songwenhui239/refs/heads/main/Allo%20Cine.jpeg\"},{\"id\":\"alphaCinema.ru\",\"name\":\"alpha Cinema\",\"country\":\"RU\",\"categories\":[\"comedy\",\"movies\",\"family\"],\"quality\":\"1080p\",\"logo\":\"\"},{\"id\":\"AMCLatinAmerica.us\",\"name\":\"AMC Latin America\",\"country\":\"US\",\"categories\":[\"movies\"],\"quality\":\"1080p\",\"logo\":\"https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/AMC_logo_2019.svg/960px-AMC_logo_2019.svg.png\"},{\"id\":\"AMCThrillers.us\",\"name\":\"AMC Thrillers\",\"country\":\"US\",\"categories\":[\"movies\"],\"quality\":\"1080p\",\"logo\":\"\"},{\"id\":\"Atrescine.es\",\"name\":\"Atrescine\",\"country\":\"ES\",\"categories\":[\"movies\"],\"quality\":\"1080i\",\"logo\":\"https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/Atrescine_logo.svg/960px-Atrescine_logo.svg.png\"},{\"id\":\"AVIRewind.us\",\"name\":\"AVI Rewind\",\"country\":\"US\",\"categories\":[\"movies\"],\"quality\":\"1080p\",\"logo\":\"https://zplay.cl/LogosV2/AVIREWINDS_NEW.png\"},{\"id\":\"AXNCEE.es\",\"name\":\"AXN CEE\",\"country\":\"ES\",\"categories\":[\"movies\"],\"quality\":\"1080i\",\"logo\":\"https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/AXN_logo_%282015%29.svg/960px-AXN_logo_%282015%29.svg.png\"},{\"id\":\"AXNLatinAmerica.us\",\"name\":\"AXN Latin America\",\"country\":\"US\",\"categories\":[\"movies\"],\"quality\":\"1080p\",\"logo\":\"https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/AXN_logo_%282015%29.svg/960px-AXN_logo_%282015%29.svg.png\"},{\"id\":\"AzCinema.mx\",\"name\":\"Az Cinema\",\"country\":\"MX\",\"categories\":[\"movies\"],\"quality\":\"1080p\",\"logo\":\"\"},{\"id\":\"BhojpuriCinema.in\",\"name\":\"Bhojpuri Cinema\",\"country\":\"IN\",\"categories\":[\"movies\"],\"quality\":\"1080p\",\"logo\":\"https://dtil.tmsimg.com/assets/s142713_ld_h15_aa.png?lock=720x540\"},{\"id\":\"BIZCinema.uz\",\"name\":\"BIZ Cinema\",\"country\":\"UZ\",\"categories\":[\"movies\"],\"quality\":\"1080p\",\"logo\":\"https://biztv.uz/static/media/biz-cinema.286b83dc.png\"},{\"id\":\"Bollygold.in\",\"name\":\"Bollygold\",\"country\":\"IN\",\"categories\":[\"movies\"],\"quality\":\"1080p\",\"logo\":\"https://tvpnlogopus.samsungcloud.tv/platform/image/sourcelogo/vc/00/02/34/IN4000600Q_20260805T003941SQUARE.png\"}]}")
};
var emptySearch = {
	q: "",
	country: "",
	category: "",
	page: 1
};
var seed = seed_default;
var countryByCode = new Map(seed.countries.map((c) => [c.code, c]));
var categoryById = new Map(seed.categories.map((c) => [c.id, c]));
function countryName(code) {
	return countryByCode.get(code)?.name ?? code;
}
function countryFlag(code) {
	return countryByCode.get(code)?.flag ?? "";
}
function categoryName(id) {
	if (id === "youtube") return "YouTube";
	return categoryById.get(id)?.name ?? id;
}
var pending = null;
var index = null;
function loadCatalog() {
	if (!pending) pending = import("./catalog-BU4InK2T.mjs").then((mod) => {
		const file = mod.default;
		index = new Map(file.channels.map((row) => [row[0], row]));
		return file;
	});
	return pending;
}
function rowToChannel(row) {
	return {
		id: row[0] ?? "",
		name: row[1] ?? row[0] ?? "",
		country: row[2] ?? "",
		categories: row[3] ? row[3].split("|").filter(Boolean) : [],
		quality: row[4] ?? "",
		logo: row[5] ?? "",
		url: row[6] ?? ""
	};
}
async function findCatalogChannel(id) {
	await loadCatalog();
	const row = index?.get(id);
	return row ? rowToChannel(row) : null;
}
function formatCount(n) {
	return new Intl.NumberFormat("en-US").format(n);
}
var usePrefs = create()(persist((set, get) => ({
	mode: "india",
	favorites: [],
	custom: [],
	setMode: (mode) => set({ mode }),
	toggleFavorite: (id) => {
		const current = get().favorites;
		set({ favorites: current.includes(id) ? current.filter((item) => item !== id) : [id, ...current] });
	},
	addCustom: (channel) => set({ custom: [channel, ...get().custom.filter((item) => item.id !== channel.id)] }),
	removeCustom: (id) => set({ custom: get().custom.filter((item) => item.id !== id) })
}), {
	name: "803-live-streem",
	skipHydration: true
}));
function ModeToggle({ mode, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "inline-flex rounded-full border border-line bg-surface p-1",
		role: "group",
		"aria-label": "Region",
		children: [["india", "India"], ["international", "World"]].map(([value, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick: () => onChange(value),
			className: cn("h-9 rounded-full px-3 text-sm", mode === value ? "bg-brass text-brass-fg" : "text-muted"),
			children: label
		}, value))
	});
}
function Shell({ children }) {
	const navigate = useNavigate();
	const pathname = useRouterState({ select: (state) => state.location.pathname });
	const mode = usePrefs((s) => s.mode);
	const setMode = usePrefs((s) => s.setMode);
	const favCount = usePrefs((s) => s.favorites.length);
	const [open, setOpen] = (0, import_react.useState)(false);
	const [q, setQ] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		usePrefs.persist.rehydrate();
	}, []);
	(0, import_react.useEffect)(() => {
		setOpen(false);
	}, [pathname]);
	function onSearch(event) {
		event.preventDefault();
		setOpen(false);
		navigate({
			to: "/explore",
			search: {
				...emptySearch,
				q: q.trim()
			}
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-screen flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur-md",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto flex h-16 max-w-6xl items-center gap-3 px-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/",
								className: "flex shrink-0 items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "grid size-9 place-items-center rounded-xl bg-signal text-signal-fg",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "size-4 fill-current" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-display text-lg leading-none text-fg",
									children: ["803 ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-brass",
										children: "Live"
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("form", {
								onSubmit: onSearch,
								className: "hidden min-w-0 flex-1 sm:block",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "relative block",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "sr-only",
											children: "Search channels"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											value: q,
											onChange: (event) => setQ(event.target.value),
											placeholder: "Search channels",
											className: "h-11 w-full rounded-full border border-line bg-surface pr-4 pl-10 text-sm text-fg outline-none placeholder:text-muted focus-visible:ring-2 focus-visible:ring-brass"
										})
									]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "ml-auto hidden items-center gap-2 md:flex",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModeToggle, {
										mode,
										onChange: setMode
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/explore",
										search: emptySearch,
										className: "px-2 text-sm text-fg",
										children: "Explore"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/movies",
										className: "px-2 text-sm text-fg",
										children: "Movies"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/admin",
										className: "px-2 text-sm text-fg",
										children: "Admin"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										to: "/favorites",
										"aria-label": "Favorites",
										className: "relative grid size-11 place-items-center text-fg",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "size-5" }), favCount > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "absolute top-1 right-0 rounded-full bg-signal px-1.5 text-xs text-signal-fg",
											children: favCount
										}) : null]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "ml-auto flex items-center gap-1 md:hidden",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/favorites",
									"aria-label": "Favorites",
									className: "relative grid size-11 place-items-center text-fg",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "size-5" }), favCount > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "absolute top-1 right-1 rounded-full bg-signal px-1.5 text-xs text-signal-fg",
										children: favCount
									}) : null]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "grid size-11 place-items-center text-fg",
									"aria-label": open ? "Close menu" : "Open menu",
									"aria-expanded": open,
									onClick: () => setOpen((value) => !value),
									children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-5" })
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("form", {
						onSubmit: onSearch,
						className: "px-4 pb-3 sm:hidden",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "relative block",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "sr-only",
									children: "Search channels"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									value: q,
									onChange: (event) => setQ(event.target.value),
									placeholder: "Search channels",
									className: "h-11 w-full rounded-full border border-line bg-surface pr-4 pl-10 text-sm text-fg outline-none placeholder:text-muted"
								})
							]
						})
					}),
					open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						className: "space-y-1 border-t border-line px-4 py-3 md:hidden",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModeToggle, {
								mode,
								onChange: setMode
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/explore",
								search: emptySearch,
								className: "flex h-11 items-center text-fg",
								children: "Explore"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/movies",
								className: "flex h-11 items-center text-fg",
								children: "Movie channels"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/admin",
								className: "flex h-11 items-center text-fg",
								children: "Admin"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/studio",
								className: "flex h-11 items-center text-fg",
								children: "Your YouTube channels"
							})
						]
					}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "flex-1",
				children
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "mt-10 border-t border-line",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-muted sm:flex-row sm:items-end sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-lg text-fg",
							children: "803 Live Streem"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "mohammed shareef k · Built by 803.uae" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 max-w-xl",
							children: "Live channels from the public iptv-org directory. Playback depends on each source."
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/explore",
								search: emptySearch,
								className: "text-fg",
								children: "Explore"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/favorites",
								className: "text-fg",
								children: "Favorites"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/studio",
								className: "text-fg",
								children: "Your channels"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/admin",
								className: "text-fg",
								children: "Admin"
							})
						]
					})]
				})
			})
		]
	});
}
var styles_default = "/assets/styles-b9EHcCJ1.css";
var APP_NAME = "803 Live Streem";
var Route$7 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: APP_NAME },
			{
				name: "description",
				content: "Watch free live TV from India and around the world. News, sports, movies, and Malayalam channels."
			},
			{
				name: "theme-color",
				content: "#07090d"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,560;9..144,640&family=Outfit:wght@400;500;600;700&display=swap"
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			}
		]
	}),
	component: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	})
});
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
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
var listListings = createServerFn({ method: "GET" }).handler(createSsrRpc("f24e3e55b8843be3714011804beabbe76ca57c09c0fc5a685ef4a6ef981305e3"));
var addMovieListing = createServerFn({ method: "POST" }).validator((input) => movieInput.parse(input)).handler(createSsrRpc("f697585e72bb3eb050753286a7074a5100f6750fda9b087334e375f44520ce05"));
var addYoutubeListing = createServerFn({ method: "POST" }).validator((input) => youtubeInput.parse(input)).handler(createSsrRpc("4c377cb38747dfde88777ba035b7e63ef99ae7d227c1e3f8b6478672c4f2df1f"));
var removeListing = createServerFn({ method: "POST" }).validator((input) => object({ id: number().int().positive() }).parse(input)).handler(createSsrRpc("e42990b6946f5578b55b6c0e5e4e706a5e75b66020af3a950945e5117d3b903f"));
function useListings() {
	const [rows, setRows] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)("");
	const reload = (0, import_react.useCallback)(async () => {
		const next = await listListings();
		setRows(next);
		setError("");
		return next;
	}, []);
	(0, import_react.useEffect)(() => {
		let cancel = false;
		listListings().then((next) => {
			if (!cancel) setRows(next);
		}).catch(() => {
			if (!cancel) setError("The saved list could not be loaded.");
		});
		return () => {
			cancel = true;
		};
	}, []);
	return {
		rows,
		error,
		reload,
		setError
	};
}
var $$splitComponentImporter$6 = () => import("./routes-DzNl_5Sx.mjs");
var Route$6 = createFileRoute("/")({
	loader: () => listListings(),
	head: () => ({ meta: [{ title: "803 Live Streem — Free Live TV" }, {
		name: "description",
		content: "Watch free live TV from India and around the world. Malayalam, news, sports, and movie channels."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./admin-DCdP1Ta9.mjs");
var Route$5 = createFileRoute("/admin")({
	head: () => ({ meta: [{ title: "Admin — 803 Live Streem" }] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./explore-DPIjtXSE.mjs");
var Route$4 = createFileRoute("/explore")({
	validateSearch: (search) => ({
		q: typeof search.q === "string" ? search.q : "",
		country: typeof search.country === "string" ? search.country.toUpperCase() : "",
		category: typeof search.category === "string" ? search.category.toLowerCase() : "",
		page: Math.max(1, Number(search.page) || 1)
	}),
	head: () => ({ meta: [{ title: "Explore channels — 803 Live Streem" }] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var BOSS_LOGO = "https://jiotvimages.cdn.jio.com/dare_images/shows/epgdata/e7d538917a9998b66099279f797bdc16.jpg?width=700";
function yt(id, name, logo = BOSS_LOGO) {
	return {
		id: `yt_${id}`,
		name,
		country: "IN",
		categories: ["youtube"],
		quality: "YouTube",
		logo,
		url: youtubeEmbed({
			type: "video",
			id
		}),
		youtube: {
			type: "video",
			id
		}
	};
}
/** YouTube lives saved with the original guide. Full-movie uploads are not included. */
var FEATURED = [
	yt("bMSnHu_sd_U", "Big Boss Live"),
	yt("AIfxVQeSkTw", "Big Boss Live"),
	yt("txn3CG6lFaM", "Big Boss Live 1", ""),
	yt("SRef8l096mk", "Big Boss Vote"),
	yt("R31CkV2vRZg", "Big Boss Vote")
];
var HERO_CHANNEL_ID = FEATURED[0].id;
var $$splitComponentImporter$3 = () => import("./favorites-CDCr5AQ3.mjs");
var Route$3 = createFileRoute("/favorites")({
	head: () => ({ meta: [{ title: "Favorites — 803 Live Streem" }] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var seedMap = /* @__PURE__ */ new Map();
for (const shelf of Object.values(seed.shelves)) for (const channel of shelf) seedMap.set(channel.id, channel);
for (const channel of FEATURED) seedMap.set(channel.id, channel);
var $$splitComponentImporter$2 = () => import("./movies-B5E7yB9g.mjs");
var Route$2 = createFileRoute("/movies")({
	loader: () => listListings(),
	head: () => ({ meta: [{ title: "Movie channels — 803 Live Streem" }, {
		name: "description",
		content: "Live movie channels from the public TV guide."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./studio-D6Efq85T.mjs");
var Route$1 = createFileRoute("/studio")({
	head: () => ({ meta: [{ title: "Your channels — 803 Live Streem" }] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./channel._id-CUGIipTA.mjs");
var Route = createFileRoute("/channel/$id")({
	head: ({ params }) => ({ meta: [{ title: `${decodeURIComponent(params.id)} — 803 Live Streem` }] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var rootRouteChildren = {
	IndexRoute: Route$6.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$7
	}),
	AdminRoute: Route$5.update({
		id: "/admin",
		path: "/admin",
		getParentRoute: () => Route$7
	}),
	ExploreRoute: Route$4.update({
		id: "/explore",
		path: "/explore",
		getParentRoute: () => Route$7
	}),
	FavoritesRoute: Route$3.update({
		id: "/favorites",
		path: "/favorites",
		getParentRoute: () => Route$7
	}),
	MoviesRoute: Route$2.update({
		id: "/movies",
		path: "/movies",
		getParentRoute: () => Route$7
	}),
	StudioRoute: Route$1.update({
		id: "/studio",
		path: "/studio",
		getParentRoute: () => Route$7
	}),
	ChannelIdRoute: Route.update({
		id: "/channel/$id",
		path: "/channel/$id",
		getParentRoute: () => Route$7
	})
};
var routeTree = Route$7._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent
	});
}
export { cn as C, seed as S, emptySearch as _, HERO_CHANNEL_ID as a, loadCatalog as b, addMovieListing as c, removeListing as d, useListings as f, countryName as g, countryFlag as h, FEATURED as i, addYoutubeListing as l, categoryName as m, Route as n, Route$4 as o, usePrefs as p, Route$2 as r, Route$6 as s, router_exports as t, listListings as u, findCatalogChannel as v, rowToChannel as x, formatCount as y };
