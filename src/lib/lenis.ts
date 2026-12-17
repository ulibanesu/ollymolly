import type Lenis from "lenis";

let current: Lenis | null = null;

export function registerLenis(instance: Lenis | null) {
  current = instance;
}

/** Put the page back at the top, including Lenis's own scroll position. */
export function scrollPageToTop() {
  current?.scrollTo(0, { immediate: true, force: true });
  window.scrollTo(0, 0);
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}
