// Day / night sky: the sun by day, the moon by night.
// It follows the visitor's clock unless they pick one with the
// navbar button (remembered for this visit only).
// The choice is stored as <html data-sky="day|night">, so CSS
// can swap the sun for the moon.

const DAY_STARTS = 7; // 7 AM
const NIGHT_STARTS = 19; // 7 PM
const STORAGE_KEY = "junniverse-sky";

export function skyFromClock(date = new Date()) {
  const hour = date.getHours();
  return hour >= DAY_STARTS && hour < NIGHT_STARTS ? "day" : "night";
}

function savedSky() {
  try {
    const value = sessionStorage.getItem(STORAGE_KEY);
    return value === "day" || value === "night" ? value : null;
  } catch {
    return null;
  }
}

export function getSky() {
  return document.documentElement.dataset.sky ?? savedSky() ?? skyFromClock();
}

export function setSky(sky, { remember = true } = {}) {
  document.documentElement.dataset.sky = sky;
  if (!remember) return;
  try {
    sessionStorage.setItem(STORAGE_KEY, sky);
  } catch {
    // Storage blocked: the choice still applies until the page reloads
  }
}

const SET_DURATION = 650; // must match skySet in NightSky.css

// Animated switch: the current sun/moon sets, then the sky flips
// and the new one rises. Calls onFlip when the sky changes.
export function switchSky(sky, onFlip) {

  const root = document.documentElement;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduced) {
    setSky(sky);
    onFlip?.();
    return;
  }

  root.dataset.skyChanging = "out";

  setTimeout(() => {
    setSky(sky);
    delete root.dataset.skyChanging;
    onFlip?.();
  }, SET_DURATION);
}

// Run once before the first render, so there is no flash of the wrong sky
export function initSky() {
  setSky(savedSky() ?? skyFromClock(), { remember: false });
}
