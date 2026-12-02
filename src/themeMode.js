import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

// "dark" is the original monochrome design; "light" is its light counterpart.
// The attribute is set before first paint by the inline script in index.html.
export const THEME_KEY = "nk-theme";
const listeners = new Set();

const read = () => (document.documentElement.dataset.theme === "light" ? "light" : "dark");

const subscribe = (fn) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};

const write = (next) => {
  if (next === "light") document.documentElement.dataset.theme = "light";
  else delete document.documentElement.dataset.theme;
  try {
    localStorage.setItem(THEME_KEY, next);
  } catch {
    // storage blocked: the choice just won't survive a reload
  }
  listeners.forEach((fn) => fn());
};

export const useThemeMode = () => useSyncExternalStore(subscribe, read, () => "dark");

// switches theme; the new palette grows out of (x, y) as a circle where supported
export const setThemeMode = (next, x = window.innerWidth / 2, y = 64) => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || reduce) {
    write(next);
    return;
  }

  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  const transition = document.startViewTransition(() => flushSync(() => write(next)));
  transition.ready
    .then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 750, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" }
      );
    })
    .catch(() => {});
};
