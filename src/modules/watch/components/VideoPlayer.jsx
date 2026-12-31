"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Loader2,
  Maximize,
  Minimize,
  Pause,
  PictureInPicture2,
  Play,
  RotateCcw,
  RotateCw,
  SkipForward,
  TriangleAlert,
  Volume1,
  Volume2,
  VolumeX,
} from "lucide-react";
import { cn } from "@/shared/lib/cn";
import { EASE_OUT } from "@/shared/lib/motion";
import {
  clearProgress,
  formatTime,
  getProgress,
  saveProgress,
} from "../lib/progress";

const RATES = [1, 1.25, 1.5, 2, 0.75];
const IDLE_MS = 2600;
const SAVE_EVERY = 5; // seconds of playback between progress saves

/**
 * Full video player for the free films: custom lemon controls over a native
 * <video>. Remembers where you stopped, resumes there, and offers the next
 * film at the end.
 *
 * Keys: Space/K play · ←/→ 5s · J/L 10s · ↑/↓ volume · M mute ·
 * F full screen · 0–9 jump to 0–90%.
 */
export function VideoPlayer({ movie, next, autoPlay = false }) {
  const rootRef = useRef(null);
  const videoRef = useRef(null);
  const idleTimer = useRef(null);
  const lastSaved = useRef(0);
  const clickTimer = useRef(null);
  const pointerType = useRef("mouse");

  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [buffered, setBuffered] = useState(0);
  const [volume, setVolume] = useState(1);
  const [muted, setMuted] = useState(false);
  const [rate, setRate] = useState(1);
  const [waiting, setWaiting] = useState(false);
  const [ended, setEnded] = useState(false);
  const [error, setError] = useState(false);
  const [idle, setIdle] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [resumedAt, setResumedAt] = useState(null);
  const [pipSupported, setPipSupported] = useState(false);

  /* ---------------- actions (refs only, so they never go stale) -------- */

  const wake = useCallback(() => {
    setIdle(false);
    clearTimeout(idleTimer.current);
    if (videoRef.current && !videoRef.current.paused) {
      idleTimer.current = setTimeout(() => setIdle(true), IDLE_MS);
    }
  }, []);

  const toggle = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused || v.ended) v.play().catch(() => {});
    else v.pause();
  }, []);

  const seek = useCallback((time) => {
    const v = videoRef.current;
    if (!v || !Number.isFinite(v.duration)) return;
    v.currentTime = Math.min(Math.max(time, 0), v.duration - 0.1);
  }, []);

  const skip = useCallback(
    (delta) => seek((videoRef.current?.currentTime ?? 0) + delta),
    [seek],
  );

  const changeVolume = useCallback((value) => {
    const v = videoRef.current;
    if (!v) return;
    const next = Math.min(Math.max(value, 0), 1);
    v.volume = next;
    v.muted = next === 0;
  }, []);

  const toggleMute = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    if (v.muted || v.volume === 0) {
      v.muted = false;
      if (v.volume === 0) v.volume = 0.6;
    } else {
      v.muted = true;
    }
  }, []);

  const toggleFullscreen = useCallback(() => {
    const root = rootRef.current;
    const v = videoRef.current;
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
    } else if (root?.requestFullscreen) {
      root.requestFullscreen().catch(() => {});
    } else {
      v?.webkitEnterFullscreen?.(); // iPhone Safari
    }
  }, []);

  const togglePip = useCallback(async () => {
    const v = videoRef.current;
    try {
      if (document.pictureInPictureElement) await document.exitPictureInPicture();
      else await v?.requestPictureInPicture();
    } catch {
      /* not allowed right now */
    }
  }, []);

  const cycleRate = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    v.playbackRate = RATES[(RATES.indexOf(v.playbackRate) + 1) % RATES.length];
  }, []);

  const retry = useCallback(() => {
    const v = videoRef.current;
    setError(false);
    v?.load();
    v?.play().catch(() => {});
  }, []);

  /* ---------------- persistence ---------------- */

  const persist = useCallback(() => {
    const v = videoRef.current;
    if (!v || !v.duration || v.ended) return;
    if (v.currentTime > 5) saveProgress(movie.slug, v.currentTime, v.duration);
  }, [movie.slug]);

  useEffect(() => {
    window.addEventListener("pagehide", persist);
    return () => {
      window.removeEventListener("pagehide", persist);
      persist();
    };
  }, [persist]);

  /* ---------------- global listeners ---------------- */

  useEffect(() => {
    const onFs = () => setFullscreen(document.fullscreenElement === rootRef.current);
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  useEffect(() => {
    // feature check after mount: PiP exists only in some browsers
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time capability check
    setPipSupported(Boolean(document.pictureInPictureEnabled));
    return () => {
      clearTimeout(idleTimer.current);
      clearTimeout(clickTimer.current);
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
      if (document.querySelector('[aria-modal="true"]')) return; // a dialog is open
      const t = e.target;
      const tag = t?.tagName;
      if (tag === "TEXTAREA" || tag === "SELECT" || t?.isContentEditable) return;
      if (tag === "INPUT" && t.type !== "range") return;
      // focused buttons and links handle Space / Enter themselves
      if ((e.key === " " || e.key === "Enter") && (tag === "BUTTON" || tag === "A")) return;
      // sliders move themselves with the arrow keys
      if (tag === "INPUT" && e.key.startsWith("Arrow")) return;

      const inPlayer =
        rootRef.current?.contains(document.activeElement) ||
        document.fullscreenElement === rootRef.current;
      const v = videoRef.current;
      const key = e.key.toLowerCase();

      if (key === " " || key === "k") toggle();
      else if (key === "arrowleft") skip(-5);
      else if (key === "arrowright") skip(5);
      else if (key === "j") skip(-10);
      else if (key === "l") skip(10);
      else if (key === "m") toggleMute();
      else if (key === "f") toggleFullscreen();
      else if (key === "arrowup" && inPlayer) changeVolume((v?.volume ?? 1) + 0.1);
      else if (key === "arrowdown" && inPlayer) changeVolume((v?.volume ?? 1) - 0.1);
      else if (/^[0-9]$/.test(key) && v?.duration) seek((v.duration * Number(key)) / 10);
      else return;

      e.preventDefault();
      wake();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggle, skip, seek, toggleMute, toggleFullscreen, changeVolume, wake]);

  // the resume chip goes away by itself
  useEffect(() => {
    if (resumedAt === null) return undefined;
    const timer = setTimeout(() => setResumedAt(null), 6000);
    return () => clearTimeout(timer);
  }, [resumedAt]);

  /* ---------------- video events ---------------- */

  const onLoadedMetadata = () => {
    const v = videoRef.current;
    setDuration(v.duration);
    const saved = getProgress(movie.slug);
    if (saved && saved.t > 15 && saved.t < v.duration - 30) {
      v.currentTime = saved.t;
      setCurrent(saved.t);
      setResumedAt(saved.t);
    }
    if (autoPlay) v.play().catch(() => {});
  };

  const onTimeUpdate = () => {
    const v = videoRef.current;
    setCurrent(v.currentTime);
    if (Math.abs(v.currentTime - lastSaved.current) >= SAVE_EVERY) {
      lastSaved.current = v.currentTime;
      persist();
    }
  };

  const onProgress = () => {
    const v = videoRef.current;
    const ranges = v.buffered;
    for (let i = 0; i < ranges.length; i++) {
      if (ranges.start(i) <= v.currentTime + 0.5 && ranges.end(i) >= v.currentTime) {
        setBuffered(ranges.end(i));
        return;
      }
    }
  };

  const onEnded = () => {
    setPlaying(false);
    setEnded(true);
    setIdle(false);
    clearProgress(movie.slug);
    if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
  };

  /* ---------------- clicks on the picture ---------------- */

  // single click / tap plays or pauses, double click goes full screen;
  // on touch, the first tap only brings the controls back
  const onSurfaceClick = () => {
    if (pointerType.current === "touch" && idle) {
      wake();
      return;
    }
    if (clickTimer.current) {
      clearTimeout(clickTimer.current);
      clickTimer.current = null;
      toggleFullscreen();
      return;
    }
    clickTimer.current = setTimeout(() => {
      clickTimer.current = null;
      toggle();
    }, 220);
    wake();
  };

  const showControls = !playing || !idle || ended || error;
  const VolumeIcon = muted || volume === 0 ? VolumeX : volume < 0.5 ? Volume1 : Volume2;
  const pct = (n) => (duration ? `${(n / duration) * 100}%` : "0%");

  return (
    <div
      ref={rootRef}
      onPointerMove={(e) => {
        pointerType.current = e.pointerType;
        wake();
      }}
      onPointerDown={(e) => {
        pointerType.current = e.pointerType;
      }}
      onFocus={wake}
      className={cn(
        "group/player relative aspect-video w-full overflow-hidden bg-black text-white select-none",
        fullscreen ? "rounded-none" : "rounded-[1.25rem] sm:rounded-[1.75rem]",
        !showControls && "cursor-none",
      )}
    >
      <video
        ref={videoRef}
        src={movie.src}
        poster={movie.art}
        preload="metadata"
        playsInline
        className="absolute inset-0 size-full object-contain"
        onLoadedMetadata={onLoadedMetadata}
        onDurationChange={() => setDuration(videoRef.current.duration)}
        onTimeUpdate={onTimeUpdate}
        onProgress={onProgress}
        onPlay={() => {
          setPlaying(true);
          setStarted(true);
          setEnded(false);
          wake();
        }}
        onPause={() => {
          setPlaying(false);
          setIdle(false);
          clearTimeout(idleTimer.current);
          persist();
        }}
        onWaiting={() => setWaiting(true)}
        onPlaying={() => setWaiting(false)}
        onCanPlay={() => setWaiting(false)}
        onSeeked={onProgress}
        onVolumeChange={() => {
          setVolume(videoRef.current.volume);
          setMuted(videoRef.current.muted);
        }}
        onRateChange={() => setRate(videoRef.current.playbackRate)}
        onEnded={onEnded}
        onError={() => {
          setError(true);
          setWaiting(false);
        }}
      />

      {/* poster with title until the first play */}
      {!started && !error ? (
        <div className="pointer-events-none absolute inset-0">
          <Image src={movie.art} alt="" fill priority sizes="100vw" className="object-cover" />
          <span className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-black/20" />
        </div>
      ) : null}

      {/* click / tap surface */}
      <button
        type="button"
        tabIndex={-1}
        aria-hidden
        onClick={onSurfaceClick}
        className="absolute inset-0 cursor-[inherit]"
      />

      {/* centre: big play, or a spinner while buffering */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <AnimatePresence>
          {waiting && playing ? (
            <motion.span
              key="wait"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex size-16 items-center justify-center rounded-full bg-black/40 backdrop-blur-sm"
            >
              <Loader2 aria-hidden className="size-7 animate-spin text-white" />
              <span className="sr-only">Loading</span>
            </motion.span>
          ) : !playing && !ended && !error ? (
            <motion.button
              key="play"
              type="button"
              onClick={toggle}
              aria-label={`Play ${movie.title}`}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.15 }}
              transition={{ duration: 0.3, ease: EASE_OUT }}
              className="pointer-events-auto flex size-16 items-center justify-center rounded-full bg-lemon text-ink shadow-[0_20px_50px_-12px_rgba(0,0,0,0.7)] transition-transform hover:scale-105 sm:size-20"
            >
              <Play aria-hidden className="size-6 translate-x-0.5 fill-current sm:size-7" />
            </motion.button>
          ) : null}
        </AnimatePresence>
      </div>

      {/* title strip in full screen */}
      <div
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 bg-linear-to-b from-black/70 to-transparent px-5 pb-12 pt-5 transition-opacity duration-300",
          fullscreen && showControls ? "opacity-100" : "opacity-0",
        )}
      >
        <p className="text-body font-semibold">{movie.title}</p>
        <p className="text-small text-white/60">
          {movie.year} · {movie.genre}
        </p>
      </div>

      {/* resume chip */}
      <AnimatePresence>
        {resumedAt !== null && !ended ? (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: EASE_OUT }}
            className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-black/65 py-1 pl-3.5 pr-1 text-small backdrop-blur-md sm:left-5 sm:top-5"
          >
            Resumed at {formatTime(resumedAt)}
            <button
              type="button"
              onClick={() => {
                seek(0);
                setResumedAt(null);
              }}
              className="ml-1 h-7 rounded-full bg-white/15 px-3 text-caption font-semibold transition-colors hover:bg-white/25"
            >
              Start over
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* end card */}
      <AnimatePresence>
        {ended ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <div className="flex w-full max-w-md flex-col items-center gap-4 text-center sm:gap-5">
              {next && next.slug !== movie.slug ? (
                <>
                  <p className="text-caption font-semibold uppercase tracking-[0.16em] text-white/55">
                    Up next
                  </p>
                  <Link
                    href={`/dashboard/free-movies/${next.slug}`}
                    className="group/next relative hidden aspect-video w-56 overflow-hidden rounded-xl ring-1 ring-white/15 sm:block"
                  >
                    <Image src={next.art} alt="" fill sizes="224px" className="object-cover transition-[scale] duration-500 group-hover/next:scale-105" />
                  </Link>
                  <p className="text-heading font-semibold">{next.title}</p>
                </>
              ) : (
                <p className="text-heading font-semibold">Thanks for watching</p>
              )}
              <div className="flex flex-wrap justify-center gap-2.5">
                {next && next.slug !== movie.slug ? (
                  <Link
                    href={`/dashboard/free-movies/${next.slug}`}
                    className="flex h-11 items-center gap-2 rounded-full bg-lemon px-5 text-small font-semibold text-ink transition-transform hover:scale-[1.03]"
                  >
                    <SkipForward aria-hidden className="size-4 fill-current" /> Play next
                  </Link>
                ) : null}
                <button
                  type="button"
                  onClick={() => {
                    seek(0);
                    videoRef.current?.play().catch(() => {});
                  }}
                  className="flex h-11 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 text-small font-semibold transition-colors hover:bg-white/20"
                >
                  <RotateCcw aria-hidden className="size-4" /> Watch again
                </button>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* load error */}
      {error ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/85 p-6 text-center">
          <TriangleAlert aria-hidden className="size-8 text-lemon" />
          <p className="text-body font-semibold">This film couldn&apos;t load</p>
          <p className="max-w-sm text-small text-white/60">
            The video host may be busy, or your connection dropped.
          </p>
          <div className="mt-1 flex flex-wrap justify-center gap-2.5">
            <button
              type="button"
              onClick={retry}
              className="h-10 rounded-full bg-lemon px-5 text-small font-semibold text-ink"
            >
              Try again
            </button>
            <a
              href={movie.source}
              target="_blank"
              rel="noreferrer"
              className="flex h-10 items-center rounded-full border border-white/25 px-5 text-small font-semibold"
            >
              Open on Internet Archive
            </a>
          </div>
        </div>
      ) : null}

      {/* controls */}
      <div
        className={cn(
          "absolute inset-x-0 bottom-0 bg-linear-to-t from-black/85 via-black/45 to-transparent px-2.5 pb-2 pt-14 transition-opacity duration-300 sm:px-5 sm:pb-4",
          showControls && !ended && !error && started
            ? "opacity-100"
            : "pointer-events-none opacity-0",
        )}
      >
        <ScrubBar
          current={current}
          duration={duration}
          buffered={buffered}
          onSeek={seek}
          fill={pct(current)}
          buffer={pct(buffered)}
        />
        <div className="flex items-center gap-0.5 sm:gap-1.5">
          <ControlButton label={playing ? "Pause (K)" : "Play (K)"} onClick={toggle}>
            {playing ? (
              <Pause aria-hidden className="size-5 fill-current" />
            ) : (
              <Play aria-hidden className="size-5 fill-current" />
            )}
          </ControlButton>
          <ControlButton label="Back 10 seconds (J)" onClick={() => skip(-10)}>
            <RotateCcw aria-hidden className="size-[1.125rem]" />
          </ControlButton>
          <ControlButton label="Forward 10 seconds (L)" onClick={() => skip(10)}>
            <RotateCw aria-hidden className="size-[1.125rem]" />
          </ControlButton>

          <div className="group/vol flex items-center">
            <ControlButton label={muted ? "Unmute (M)" : "Mute (M)"} onClick={toggleMute}>
              <VolumeIcon aria-hidden className="size-5" />
            </ControlButton>
            <div className="hidden w-0 overflow-hidden transition-[width] duration-300 ease-out-expo group-hover/vol:w-20 group-focus-within/vol:w-20 sm:block">
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={muted ? 0 : volume}
                onChange={(e) => changeVolume(Number(e.target.value))}
                aria-label="Volume"
                aria-valuetext={`${Math.round((muted ? 0 : volume) * 100)}%`}
                className="player-range mx-1 w-[4.5rem]"
                style={{
                  "--fill": `${(muted ? 0 : volume) * 100}%`,
                  "--buffer": `${(muted ? 0 : volume) * 100}%`,
                }}
              />
            </div>
          </div>

          <p className="ml-1 whitespace-nowrap text-caption tabular-nums text-white/80 sm:ml-2 sm:text-small">
            {formatTime(current)}
            <span className="text-white/45"> / {formatTime(duration)}</span>
          </p>

          <span className="flex-1" />

          <button
            type="button"
            onClick={cycleRate}
            aria-label={`Playback speed ${rate}×`}
            className="h-8 min-w-12 rounded-full px-2 text-caption font-semibold tabular-nums text-white/85 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-lemon"
          >
            {rate}×
          </button>
          {pipSupported ? (
            <ControlButton label="Picture in picture" onClick={togglePip} className="hidden sm:flex">
              <PictureInPicture2 aria-hidden className="size-[1.125rem]" />
            </ControlButton>
          ) : null}
          <ControlButton
            label={fullscreen ? "Exit full screen (F)" : "Full screen (F)"}
            onClick={toggleFullscreen}
          >
            {fullscreen ? (
              <Minimize aria-hidden className="size-[1.125rem]" />
            ) : (
              <Maximize aria-hidden className="size-[1.125rem]" />
            )}
          </ControlButton>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

function ControlButton({ label, onClick, children, className }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={cn(
        "flex size-10 shrink-0 items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-lemon",
        className,
      )}
    >
      {children}
    </button>
  );
}

/** Seek bar with a time bubble that follows the pointer. */
function ScrubBar({ current, duration, onSeek, fill, buffer }) {
  const [hover, setHover] = useState(null);

  return (
    <div
      className="relative px-1"
      onPointerMove={(e) => {
        if (!duration) return;
        const r = e.currentTarget.getBoundingClientRect();
        const x = Math.min(Math.max(e.clientX - r.left, 0), r.width);
        setHover({ x, w: r.width, t: (x / r.width) * duration });
      }}
      onPointerLeave={() => setHover(null)}
    >
      {hover ? (
        <span
          className="pointer-events-none absolute bottom-full mb-1 -translate-x-1/2 rounded-md bg-black/80 px-2 py-0.5 text-caption tabular-nums text-white"
          style={{ left: Math.min(Math.max(hover.x, 24), hover.w - 24) }}
        >
          {formatTime(hover.t)}
        </span>
      ) : null}
      <input
        type="range"
        min={0}
        max={duration || 0}
        step={0.1}
        value={Math.min(current, duration || 0)}
        onChange={(e) => onSeek(Number(e.target.value))}
        aria-label="Seek"
        aria-valuetext={`${formatTime(current)} of ${formatTime(duration)}`}
        className="player-range"
        style={{ "--fill": fill, "--buffer": buffer }}
      />
    </div>
  );
}
