import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useCart } from "../lib/cart";
import { lockBodyScroll } from "../lib/scrollLock";

export function Cart() {
  const { open, setOpen, lines, total, setQty, remove, clear } = useCart();
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!open) return;
    document.body.classList.add("drawer-open");
    const unlock = lockBodyScroll();
    return () => {
      document.body.classList.remove("drawer-open");
      unlock();
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <>
        <motion.button
          type="button"
          aria-label="Close cart"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => {
            setOpen(false);
            setSent(false);
          }}
          className="fixed inset-0 z-[69] bg-ink/50"
        />
        <motion.aside
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-y-0 right-0 z-[70] flex w-full max-w-md flex-col bg-paper text-ink pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]"
        >
          <div className="flex items-center justify-between border-b border-ink/10 px-5 py-4 sm:px-6 sm:py-5">
            <p className="text-[11px] uppercase tracking-[0.32em]">Cart</p>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                setSent(false);
              }}
              className="min-h-11 px-2 text-[11px] uppercase tracking-[0.26em]"
            >
              Close
            </button>
          </div>

          <div className="flex-1 overflow-y-auto overscroll-contain [-webkit-overflow-scrolling:touch] px-5 py-5 sm:px-6 sm:py-6">
            {sent ? (
              <div className="py-10">
                <p className="serif text-3xl sm:text-4xl">Request received.</p>
                <p className="mt-4 text-sm leading-7 text-muted">
                  The shop is a private counter. Management will confirm stock and
                  shipping to the address you send to{" "}
                  <a href="mailto:mgmt@ollymollymusic.com" className="underline">
                    mgmt@ollymollymusic.com
                  </a>
                  .
                </p>
              </div>
            ) : lines.length === 0 ? (
              <p className="serif text-2xl text-muted sm:text-3xl">The bag is empty.</p>
            ) : (
              <ul className="divide-y divide-ink/10">
                {lines.map((line) => (
                  <li key={line.product.slug} className="flex gap-4 py-5">
                    <img
                      src={line.product.image}
                      alt=""
                      className="h-20 w-20 shrink-0 object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm">{line.product.title}</p>
                      <p className="mt-1 text-[12px] text-muted">
                        €{line.product.price}
                      </p>
                      <div className="mt-3 flex items-center gap-3 text-[12px]">
                        <button
                          type="button"
                          className="flex h-9 w-9 items-center justify-center border border-ink/15"
                          onClick={() => setQty(line.product.slug, line.qty - 1)}
                        >
                          −
                        </button>
                        <span>{line.qty}</span>
                        <button
                          type="button"
                          className="flex h-9 w-9 items-center justify-center border border-ink/15"
                          onClick={() => setQty(line.product.slug, line.qty + 1)}
                        >
                          +
                        </button>
                        <button
                          type="button"
                          className="ml-auto min-h-9 uppercase tracking-[0.18em]"
                          onClick={() => remove(line.product.slug)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {!sent && lines.length > 0 && (
            <div className="border-t border-ink/10 px-5 py-5 sm:px-6 sm:py-6">
              <div className="mb-4 flex justify-between text-[12px] uppercase tracking-[0.22em]">
                <span>Total</span>
                <span>€{total}</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSent(true);
                  clear();
                }}
                className="min-h-12 w-full bg-ink py-3 text-[11px] uppercase tracking-[0.32em] text-paper"
              >
                Request order
              </button>
            </div>
          )}
        </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
