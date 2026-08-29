/** Body scroll lock while menus/drawers are open.
 * Avoids position:fixed (easy to leave stuck after HMR / route changes).
 */
let locks = 0;

function applyLock() {
  const html = document.documentElement;
  const body = document.body;
  html.style.overflow = "hidden";
  body.style.overflow = "hidden";
  body.classList.add("scroll-locked");
}

function clearLock() {
  const html = document.documentElement;
  const body = document.body;
  html.style.overflow = "";
  body.style.overflow = "";
  // Clear any leftover fixed-lock styles from older builds
  body.style.position = "";
  body.style.top = "";
  body.style.left = "";
  body.style.right = "";
  body.style.width = "";
  body.classList.remove("scroll-locked", "menu-open", "drawer-open");
}

/** Force-unlock — safe to call on route change / mount. */
export function forceUnlockBodyScroll() {
  locks = 0;
  clearLock();
}

export function lockBodyScroll() {
  if (typeof document === "undefined") return () => {};
  if (locks === 0) applyLock();
  locks += 1;
  return () => {
    locks = Math.max(0, locks - 1);
    if (locks === 0) clearLock();
  };
}
