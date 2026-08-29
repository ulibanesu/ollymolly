import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { radioShows } from "../data/content";
import { formatTime, useRadio } from "../lib/radio";
import { lockBodyScroll } from "../lib/scrollLock";

export function Radio() {
  const { open, setOpen, playing, toggle, progress, duration, seek, show } =
    useRadio();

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
          aria-label="Close radio"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[69] bg-ink/50"
        />
        <motion.aside
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-y-0 right-0 z-[70] flex w-full max-w-md flex-col bg-ink text-paper shadow-2xl pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]"
        >
          <div className="flex items-center justify-between border-b border-paper/10 px-5 py-4 sm:px-6 sm:py-5">
            <div className="flex items-center gap-3">
              <img
                src="/images/brand/logo-water.png"
                alt="Olly Molly"
                className="h-10 w-auto sm:h-12"
              />
              <p className="text-[11px] uppercase tracking-[0.32em]">Radio</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="min-h-11 px-2 text-[11px] uppercase tracking-[0.26em] text-sand"
            >
              Close
            </button>
          </div>

          <div className="flex-1 overflow-y-auto overscroll-contain [-webkit-overflow-scrolling:touch] px-5 py-6 sm:px-6 sm:py-8">
            <p className="text-[11px] uppercase tracking-[0.28em] text-sunset">
              Now playing
            </p>
            <div className="mt-5 flex gap-4 sm:gap-5">
              <img
                src={show.cover}
                alt=""
                className="h-24 w-24 shrink-0 object-cover sm:h-28 sm:w-28"
              />
              <div className="min-w-0">
                <h3 className="serif text-2xl leading-none sm:text-3xl">{show.title}</h3>
                <p className="mt-3 text-sm text-sand">{show.host}</p>
              </div>
            </div>

            <div className="mt-8">
              <button
                type="button"
                className="relative h-6 w-full"
                onClick={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  seek((e.clientX - r.left) / r.width);
                }}
              >
                <span className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-paper/20" />
                <span
                  className="absolute left-0 top-1/2 h-[2px] -translate-y-1/2 bg-sunset"
                  style={{
                    width: duration ? `${(progress / duration) * 100}%` : "0%",
                  }}
                />
              </button>
              <div className="mt-2 flex justify-between text-[11px] tracking-[0.18em] text-muted">
                <span>{formatTime(progress)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={toggle}
              className="mt-6 min-h-12 w-full border border-paper px-4 py-3 text-[11px] uppercase tracking-[0.32em]"
            >
              {playing ? "Pause" : "Play"}
            </button>

            <div className="mt-12">
              <p className="text-[11px] uppercase tracking-[0.28em] text-muted">
                Programme
              </p>
              <ul className="mt-4 divide-y divide-paper/10">
                {radioShows.map((item) => (
                  <li key={item.id} className="flex items-center gap-4 py-4">
                    <img src={item.cover} alt="" className="h-12 w-12 object-cover" />
                    <div className="flex-1">
                      <p className="text-sm">{item.title}</p>
                      <p className="text-[11px] uppercase tracking-[0.18em] text-muted">
                        {item.host}
                      </p>
                    </div>
                    <span className="text-[11px] text-sand">{item.length}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
