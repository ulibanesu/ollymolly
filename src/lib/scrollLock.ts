/** iOS-safe body scroll lock while menus/drawers are open. */
let locks = 0;
let scrollY = 0;

export function lockBodyScroll() {
  if (typeof document === "undefined") return () => {};
  if (locks === 0) {
    scrollY = window.scrollY;
    const body = document.body;
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    body.classList.add("scroll-locked");
  }
  locks += 1;
  return () => {
    locks = Math.max(0, locks - 1);
    if (locks === 0) {
      const body = document.body;
      body.style.position = "";
      body.style.top = "";
      body.style.left = "";
      body.style.right = "";
      body.style.width = "";
      body.classList.remove("scroll-locked");
      window.scrollTo(0, scrollY);
    }
  };
}
