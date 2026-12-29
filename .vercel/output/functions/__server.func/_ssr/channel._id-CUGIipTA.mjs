import { o as __toESM } from "../_runtime.mjs";
import { Jt as require_react, S as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as Pause, d as Maximize, f as Heart, l as Minimize, n as VolumeX, r as Volume2, s as Play } from "../_libs/lucide-react.mjs";
import { t as ChannelCard } from "./channel-card-CJcrcv8Z.mjs";
import { C as cn, S as seed, _ as emptySearch, g as countryName, h as countryFlag, i as FEATURED, m as categoryName, n as Route, p as usePrefs, u as listListings, v as findCatalogChannel } from "./router-C_-TJ5V_.mjs";
import { r as youtubeEmbed, t as parseYoutube } from "./youtube-B6XOUaru.mjs";
// node_modules/.nitro/vite/services/ssr/assets/channel._id-CUGIipTA.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Player({ channel }) {
	const boxRef = (0, import_react.useRef)(null);
	const videoRef = (0, import_react.useRef)(null);
	const hlsRef = (0, import_react.useRef)(null);
	const [playing, setPlaying] = (0, import_react.useState)(false);
	const [muted, setMuted] = (0, import_react.useState)(false);
	const [volume, setVolume] = (0, import_react.useState)(100);
	const [levels, setLevels] = (0, import_react.useState)([]);
	const [level, setLevel] = (0, import_react.useState)("-1");
	const [fs, setFs] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const youtube = Boolean(channel.youtube);
	(0, import_react.useEffect)(() => {
		if (youtube) return;
		const video = videoRef.current;
		if (!video) return;
		let dead = false;
		setError("");
		setPlaying(false);
		setLevels([]);
		setLevel("-1");
		const onPlay = () => setPlaying(true);
		const onPause = () => setPlaying(false);
		const fail = () => {
			if (!dead) setError("This stream did not start. The source may be offline or blocked in the browser.");
		};
		video.addEventListener("play", onPlay);
		video.addEventListener("pause", onPause);
		video.addEventListener("error", fail);
		const src = channel.url ?? "";
		if (!src) fail();
		else if (/\.m3u8(\?|$)/i.test(src)) import("../_libs/hls.js.mjs").then((mod) => {
			if (dead) return;
			const HlsLib = mod.default;
			if (HlsLib.isSupported()) {
				const hls = new HlsLib({
					enableWorker: false,
					maxBufferLength: 30,
					startLevel: -1
				});
				hlsRef.current = hls;
				hls.loadSource(src);
				hls.attachMedia(video);
				hls.on(HlsLib.Events.MANIFEST_PARSED, () => {
					if (dead) return;
					const items = (hls.levels || []).map((lv, index) => {
						const height = lv.height || 0;
						const bitrate = lv.bitrate || 0;
						return {
							index,
							label: height >= 1080 ? "1080p" : height >= 720 ? "720p" : height >= 480 ? "480p" : height >= 360 ? "360p" : height ? `${height}p` : bitrate ? `${Math.round(bitrate / 1e3)} kbps` : "",
							height
						};
					}).filter((item) => item.label).sort((a, b) => b.height - a.height);
					setLevels(items.map(({ index, label }) => ({
						index,
						label
					})));
					video.play().catch(() => void 0);
				});
				hls.on(HlsLib.Events.ERROR, (_event, data) => {
					if (data.fatal) fail();
				});
				return;
			}
			if (video.canPlayType("application/vnd.apple.mpegurl")) {
				video.src = src;
				video.play().catch(() => void 0);
				return;
			}
			fail();
		});
		else {
			video.src = src;
			video.play().catch(() => void 0);
		}
		return () => {
			dead = true;
			video.removeEventListener("play", onPlay);
			video.removeEventListener("pause", onPause);
			video.removeEventListener("error", fail);
			hlsRef.current?.destroy();
			hlsRef.current = null;
			video.removeAttribute("src");
			video.load();
		};
	}, [
		channel.id,
		channel.url,
		youtube
	]);
	(0, import_react.useEffect)(() => {
		const onChange = () => setFs(Boolean(document.fullscreenElement));
		document.addEventListener("fullscreenchange", onChange);
		return () => document.removeEventListener("fullscreenchange", onChange);
	}, []);
	async function toggleFs() {
		const box = boxRef.current;
		if (!box) return;
		if (document.fullscreenElement) await document.exitFullscreen();
		else await box.requestFullscreen();
	}
	function togglePlay() {
		const video = videoRef.current;
		if (!video) return;
		if (video.paused) video.play().catch(() => void 0);
		else video.pause();
	}
	function onVolume(next) {
		setVolume(next);
		const video = videoRef.current;
		if (!video) return;
		video.volume = next / 100;
		video.muted = next === 0;
		setMuted(next === 0);
	}
	function toggleMute() {
		if (muted || volume === 0) onVolume(volume || 80);
		else onVolume(0);
	}
	function onQuality(value) {
		setLevel(value);
		if (hlsRef.current) hlsRef.current.currentLevel = Number(value);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: boxRef,
		className: "overflow-hidden rounded-card border border-line bg-bg",
		children: [youtube ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "aspect-video bg-bg",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
				src: channel.url,
				title: channel.name,
				className: "h-full w-full",
				allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen",
				allowFullScreen: true,
				referrerPolicy: "strict-origin-when-cross-origin"
			})
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative aspect-video bg-bg",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
				ref: videoRef,
				className: "h-full w-full",
				playsInline: true,
				poster: channel.logo || void 0
			}), error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 grid place-items-center bg-bg/90 px-6 text-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "max-w-md text-sm text-fg",
					children: error
				})
			}) : null]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center gap-2 border-t border-line bg-surface px-3 py-2",
			children: [youtube ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "Volume and quality are inside the YouTube player."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: togglePlay,
					"aria-label": playing ? "Pause" : "Play",
					className: "grid h-11 w-11 place-items-center rounded-full bg-surface-2 text-fg",
					children: playing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "size-4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: toggleMute,
					"aria-label": muted ? "Unmute" : "Mute",
					className: "grid h-11 w-11 place-items-center rounded-full text-fg",
					children: muted || volume === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "size-4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "range",
					min: 0,
					max: 100,
					value: muted ? 0 : volume,
					"aria-label": "Volume",
					className: "h-11 w-28",
					onChange: (event) => onVolume(Number(event.target.value))
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "ml-auto flex items-center gap-2",
				children: [youtube ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex items-center gap-2 text-sm text-muted",
					children: ["Quality", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						value: level,
						"aria-label": "Video quality",
						onChange: (event) => onQuality(event.target.value),
						className: "h-11 rounded-xl border border-line bg-surface-2 px-2 text-fg",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "-1",
							children: "Auto"
						}), levels.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: item.index,
							children: item.label
						}, item.index))]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => void toggleFs(),
					"aria-label": fs ? "Exit fullscreen" : "Fullscreen",
					className: "grid h-11 min-w-11 place-items-center rounded-full bg-surface-2 px-3 text-sm text-fg",
					children: fs ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minimize, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize, { className: "size-4" })
				})]
			})]
		})]
	});
}
function ChannelPage() {
	const { id: raw } = Route.useParams();
	const id = decodeURIComponent(raw);
	const custom = usePrefs((s) => s.custom);
	const favorites = usePrefs((s) => s.favorites);
	const toggleFavorite = usePrefs((s) => s.toggleFavorite);
	const local = custom.find((item) => item.id === id) ?? FEATURED.find((item) => item.id === id) ?? null;
	const [remote, setRemote] = (0, import_react.useState)(null);
	const [checked, setChecked] = (0, import_react.useState)(Boolean(local));
	const [related, setRelated] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		if (local) {
			setRemote(null);
			setChecked(true);
			const cat = local.categories[0];
			const seen = /* @__PURE__ */ new Set();
			const shelf = Object.values(seed.shelves).flat().filter((item) => {
				if (item.id === id || seen.has(item.id)) return false;
				if (cat && !item.categories.includes(cat)) return false;
				seen.add(item.id);
				return true;
			});
			setRelated(shelf.slice(0, 12));
			document.title = `${local.name} Live — 803 Live Streem`;
			return;
		}
		let cancel = false;
		setChecked(false);
		const listingId = id.startsWith("ytb-") ? Number(id.slice(4)) : NaN;
		(Number.isInteger(listingId) ? listListings().then((rows) => {
			const row = rows.find((item) => item.id === listingId && item.kind === "youtube");
			if (!row) return null;
			const yt = parseYoutube(row.url);
			if (!yt) return null;
			return {
				id,
				name: row.name,
				country: "IN",
				categories: ["youtube"],
				quality: "YouTube",
				logo: row.poster,
				url: youtubeEmbed(yt),
				youtube: yt
			};
		}) : findCatalogChannel(id)).then((found) => {
			if (cancel) return;
			setRemote(found);
			setChecked(true);
			if (found) {
				document.title = `${found.name} Live — 803 Live Streem`;
				const cat = found.categories[0];
				const seen = /* @__PURE__ */ new Set();
				const shelf = Object.values(seed.shelves).flat().filter((item) => {
					if (item.id === id || seen.has(item.id)) return false;
					if (!(cat ? item.categories.includes(cat) : item.country === found.country)) return false;
					seen.add(item.id);
					return true;
				});
				setRelated(shelf.slice(0, 12));
			}
		});
		return () => {
			cancel = true;
		};
	}, [id, local]);
	const channel = local ?? remote;
	const saved = favorites.includes(id);
	if (!channel && !checked) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mx-auto max-w-6xl px-4 py-10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-muted",
			children: "Opening channel…"
		})
	});
	if (!channel) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-xl px-4 py-16 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-3xl text-fg",
				children: "Channel not found"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-muted",
				children: "It may have left the guide."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/",
				className: "mt-6 inline-flex h-11 items-center rounded-full bg-brass px-4 text-sm font-semibold text-brass-fg",
				children: "Go home"
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl px-4 py-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Player, { channel }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 flex flex-wrap items-start justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-full bg-signal px-2.5 py-1 text-xs font-semibold text-signal-fg",
								children: "Live"
							}),
							channel.quality ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm text-muted",
								children: channel.quality
							}) : null,
							channel.youtube ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm text-muted",
								children: "YouTube"
							}) : null
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-2 text-3xl text-fg",
						children: channel.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-muted",
						children: [
							countryFlag(channel.country),
							" ",
							countryName(channel.country) || "Unknown country"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex flex-wrap gap-2",
						children: [channel.categories.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/explore",
							search: {
								...emptySearch,
								category: cat
							},
							className: "rounded-full border border-line px-3 py-1 text-sm text-fg",
							children: categoryName(cat)
						}, cat)), channel.country ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/explore",
							search: {
								...emptySearch,
								country: channel.country
							},
							className: "rounded-full border border-line px-3 py-1 text-sm text-fg",
							children: ["More from ", countryName(channel.country)]
						}) : null]
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => toggleFavorite(channel.id),
					className: cn("inline-flex h-11 items-center gap-2 rounded-full border px-4 text-sm", saved ? "border-signal bg-signal text-signal-fg" : "border-line text-fg"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: cn("size-4", saved && "fill-current") }), saved ? "Saved" : "Save"]
				})]
			}),
			related.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mb-3 text-2xl text-fg",
					children: "More like this"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "row-scroll",
					children: related.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChannelCard, { channel: item }, item.id))
				})]
			}) : null
		]
	});
}
export { ChannelPage as component };
