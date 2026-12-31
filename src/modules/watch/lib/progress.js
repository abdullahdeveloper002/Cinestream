"use client";

import { useSyncExternalStore } from "react";

/**
 * Where each free film was left off, kept in localStorage as
 * { [slug]: { t: seconds, d: duration, at: timestamp } }.
 */
const KEY = "cs:watch-progress";
const EVENT = "cs:watch-progress";
const EMPTY = Object.freeze({});

let cachedRaw = null;
let cachedValue = EMPTY;

function read() {
  const raw = window.localStorage.getItem(KEY);
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    try {
      cachedValue = raw ? JSON.parse(raw) ?? EMPTY : EMPTY;
    } catch {
      cachedValue = EMPTY;
    }
  }
  return cachedValue;
}

function write(next) {
  window.localStorage.setItem(KEY, JSON.stringify(next));
  window.dispatchEvent(new Event(EVENT));
}

export function getProgress(slug) {
  return read()[slug] ?? null;
}

export function saveProgress(slug, time, duration) {
  if (!duration || !Number.isFinite(duration)) return;
  write({ ...read(), [slug]: { t: Math.floor(time), d: Math.floor(duration), at: Date.now() } });
}

export function clearProgress(slug) {
  const { [slug]: _removed, ...rest } = read();
  write(rest);
}

function subscribe(onChange) {
  window.addEventListener("storage", onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(EVENT, onChange);
  };
}

/** Live map of saved positions; empty during server render. */
export function useWatchProgress() {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

/** 0–1 share watched, or 0 when nothing worth resuming is saved. */
export function progressShare(entry) {
  if (!entry?.d || entry.t < 10) return 0;
  return Math.min(entry.t / entry.d, 1);
}

export function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const s = Math.floor(seconds % 60);
  const m = Math.floor(seconds / 60) % 60;
  const h = Math.floor(seconds / 3600);
  const ss = String(s).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${ss}` : `${m}:${ss}`;
}
