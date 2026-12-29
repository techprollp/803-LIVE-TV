import { useEffect, useRef, useState } from "react";
import { Maximize, Minimize, Pause, Play, Volume2, VolumeX } from "lucide-react";
import type Hls from "hls.js";
import type { Channel } from "@/lib/catalog";

export function Player({ channel }: { channel: Channel }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsRef = useRef<Hls | null>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(100);
  const [levels, setLevels] = useState<{ index: number; label: string }[]>([]);
  const [level, setLevel] = useState("-1");
  const [fs, setFs] = useState(false);
  const [error, setError] = useState("");
  const youtube = Boolean(channel.youtube);

  useEffect(() => {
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
      if (!dead) {
        setError("This stream did not start. The source may be offline or blocked in the browser.");
      }
    };
    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);
    video.addEventListener("error", fail);

    const src = channel.url ?? "";
    if (!src) {
      fail();
    } else if (/\.m3u8(\?|$)/i.test(src)) {
      void import("hls.js").then((mod) => {
        if (dead) return;
        const HlsLib = mod.default;
        if (HlsLib.isSupported()) {
          const hls = new HlsLib({ enableWorker: false, maxBufferLength: 30, startLevel: -1 });
          hlsRef.current = hls;
          hls.loadSource(src);
          hls.attachMedia(video);
          hls.on(HlsLib.Events.MANIFEST_PARSED, () => {
            if (dead) return;
            const items = (hls.levels || [])
              .map((lv, index) => {
                const height = lv.height || 0;
                const bitrate = lv.bitrate || 0;
                const label =
                  height >= 1080
                    ? "1080p"
                    : height >= 720
                      ? "720p"
                      : height >= 480
                        ? "480p"
                        : height >= 360
                          ? "360p"
                          : height
                            ? `${height}p`
                            : bitrate
                              ? `${Math.round(bitrate / 1000)} kbps`
                              : "";
                return { index, label, height };
              })
              .filter((item) => item.label)
              .sort((a, b) => b.height - a.height);
            setLevels(items.map(({ index, label }) => ({ index, label })));
            void video.play().catch(() => undefined);
          });
          hls.on(HlsLib.Events.ERROR, (_event, data) => {
            if (data.fatal) fail();
          });
          return;
        }
        if (video.canPlayType("application/vnd.apple.mpegurl")) {
          video.src = src;
          void video.play().catch(() => undefined);
          return;
        }
        fail();
      });
    } else {
      video.src = src;
      void video.play().catch(() => undefined);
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
  }, [channel.id, channel.url, youtube]);

  useEffect(() => {
    const onChange = () => setFs(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  async function toggleFs() {
    const box = boxRef.current;
    if (!box) return;
    if (document.fullscreenElement) {
      await document.exitFullscreen();
    } else {
      await box.requestFullscreen();
    }
  }

  function togglePlay() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) void video.play().catch(() => undefined);
    else video.pause();
  }

  function onVolume(next: number) {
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

  function onQuality(value: string) {
    setLevel(value);
    if (hlsRef.current) hlsRef.current.currentLevel = Number(value);
  }

  return (
    <div
      ref={boxRef}
      className="overflow-hidden rounded-card border border-line bg-bg shadow-2xl shadow-black/40"
    >
      {youtube ? (
        <div className="aspect-video bg-bg">
          <iframe
            src={channel.url}
            title={channel.name}
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      ) : (
        <div className="relative aspect-video bg-bg">
          <video ref={videoRef} className="h-full w-full" playsInline poster={channel.logo || undefined} />
          {error ? (
            <div className="absolute inset-0 grid place-items-center bg-bg/90 px-6 text-center">
              <p className="max-w-md text-sm text-fg">{error}</p>
            </div>
          ) : null}
        </div>
      )}
      <div className="flex flex-wrap items-center gap-2 border-t border-line bg-surface/90 px-3 py-2.5">
        {youtube ? (
          <p className="text-sm text-muted">Volume and quality are inside the YouTube player.</p>
        ) : (
          <>
            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? "Pause" : "Play"}
              className="grid h-11 w-11 place-items-center rounded-full bg-surface-2 text-fg transition-colors hover:bg-brass hover:text-brass-fg"
            >
              {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
            </button>
            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? "Unmute" : "Mute"}
              className="grid h-11 w-11 place-items-center rounded-full text-fg"
            >
              {muted || volume === 0 ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
            </button>
            <input
              type="range"
              min={0}
              max={100}
              value={muted ? 0 : volume}
              aria-label="Volume"
              className="h-11 w-28"
              onChange={(event) => onVolume(Number(event.target.value))}
            />
          </>
        )}
        <div className="ml-auto flex items-center gap-2">
          {youtube ? null : (
            <label className="flex items-center gap-2 text-sm text-muted">
              Quality
              <select
                value={level}
                aria-label="Video quality"
                onChange={(event) => onQuality(event.target.value)}
                className="h-11 rounded-xl border border-line bg-surface-2 px-2 text-fg"
              >
                <option value="-1">Auto</option>
                {levels.map((item) => (
                  <option key={item.index} value={item.index}>
                    {item.label}
                  </option>
                ))}
              </select>
            </label>
          )}
          <button
            type="button"
            onClick={() => void toggleFs()}
            aria-label={fs ? "Exit fullscreen" : "Fullscreen"}
            className="grid h-11 min-w-11 place-items-center rounded-full bg-surface-2 px-3 text-sm text-fg transition-colors hover:bg-brass hover:text-brass-fg"
          >
            {fs ? <Minimize className="size-4" /> : <Maximize className="size-4" />}
          </button>
        </div>
      </div>
    </div>
  );
}
