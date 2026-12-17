import {
  motion,
  useMotionValue,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Seo } from "../components/Seo";
import { VinylDisc } from "../components/VinylDisc";
import { gallery } from "../data/content";
import { Magnetic, TiltCard, ease } from "../lib/fx";
import { absoluteUrl, breadcrumbJsonLd, pageTitle, site } from "../lib/site";

const campaigns = [
  {
    to: "/releases/the-homecoming",
    image: "/images/covers/the-homecoming.jpg",
    title: "The Homecoming",
    text: "The new album. Twenty-three tracks. Out now.",
    layout: "left-high",
    accent: "#ffb15a",
  },
  {
    to: "/dates",
    image: "/images/covers/first-light.jpeg",
    title: "Ola Ibiza",
    text: "The second night of the season. Pacha, 3 October.",
    layout: "left-low",
    accent: "#ff7c7c",
  },
  {
    to: "/shop",
    image: "/images/shop/merch-4.png",
    title: "New drop",
    text: "Embroidery, hardware, the Monopoly cap. In the shop now.",
    layout: "right-high",
    accent: "#6ec8ff",
  },
  {
    to: "/releases/habibi",
    image: "/images/covers/habibi.png",
    title: "Habibi",
    text: "Olly Molly is landing this one for Umm Kulthum.",
    layout: "center-tilt",
    accent: "#e8b89a",
  },
  {
    to: "/releases/bella-hadid",
    image: "/images/covers/bella.png",
    title: "Bella Hadid",
    text: "Fashion-house deep house. The A-side is on the radio.",
    layout: "left-high",
    accent: "#84ffdc",
  },
  {
    to: "/releases/the-monopoly-of-heart",
    image: "/images/covers/tmoh.png",
    title: "The Monopoly of Heart",
    text: "The first album. Seventeen tracks. One sitting.",
    layout: "right-low",
    accent: "#ffee91",
  },
  {
    to: "/releases/africa",
    image: "/images/covers/africa.png",
    title: "Africa",
    text: "African sounds for a deep music.",
    layout: "offset",
    accent: "#2f8fff",
  },
] as const;

/** Mobile: stacked, readable. Desktop: asymmetric poster layouts. */
const layoutClass: Record<(typeof campaigns)[number]["layout"], string> = {
  "left-low":
    "items-start justify-end pb-[max(4rem,env(safe-area-inset-bottom))] pt-24 text-left sm:pb-20 sm:pt-32 lg:pl-[16vw] lg:pr-[8vw]",
  "right-high":
    "items-start justify-start pb-[max(5rem,env(safe-area-inset-bottom))] pt-20 text-left sm:items-end sm:justify-start sm:pb-28 sm:pt-24 sm:text-right lg:pl-[22vw] lg:pr-[6vw]",
  "center-tilt":
    "items-center justify-center py-20 text-center sm:py-24 lg:pl-[12vw] lg:pr-[8vw]",
  "left-high":
    "items-start justify-start pb-[max(5rem,env(safe-area-inset-bottom))] pt-16 text-left sm:pb-28 sm:pt-20 lg:pl-[18vw] lg:pr-[20vw]",
  "right-low":
    "items-start justify-end pb-[max(4rem,env(safe-area-inset-bottom))] pt-24 text-left sm:items-end sm:pb-16 sm:pt-36 sm:text-right lg:pl-[20vw] lg:pr-[5vw]",
  offset:
    "items-start justify-center py-20 text-left sm:ml-[8vw] sm:py-28 lg:pl-[20vw] lg:pr-[14vw]",
};

const blockClass: Record<(typeof campaigns)[number]["layout"], string> = {
  "left-low": "max-w-[min(100%,480px)] items-start",
  "right-high":
    "max-w-[min(100%,500px)] items-start sm:items-end sm:ml-auto",
  "center-tilt": "max-w-[min(100%,440px)] items-center",
  "left-high": "max-w-[min(100%,460px)] items-start",
  "right-low":
    "max-w-[min(100%,520px)] items-start sm:items-end sm:ml-auto",
  offset:
    "max-w-[min(100%,420px)] items-start sm:translate-x-6 md:translate-x-12",
};

function CampaignBlock({
  c,
  index,
}: {
  c: (typeof campaigns)[number];
  index: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const amp = useMotionValue(16);
  const ghostPeak = useMotionValue(0.04);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => {
      amp.set(mq.matches ? 48 : 16);
      ghostPeak.set(mq.matches ? 0.08 : 0.035);
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [amp, ghostPeak]);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const mediaY = useTransform([scrollYProgress, amp], ([p, a]) => {
    const progress = p as number;
    const amount = a as number;
    return amount * (1 - 2 * progress);
  });
  const ghostX = useTransform(
    scrollYProgress,
    [0, 1],
    c.layout.includes("right") ? ["8%", "-6%"] : ["-6%", "8%"],
  );
  const ghostOpacity = useTransform(
    [scrollYProgress, ghostPeak],
    ([p, peak]) => {
      const progress = p as number;
      const max = peak as number;
      if (progress < 0.15) return 0;
      if (progress < 0.45) return ((progress - 0.15) / 0.3) * max;
      if (progress < 0.85) return max * (1 - (progress - 0.45) / 0.4);
      return 0;
    },
  );
  const lineScale = useTransform(scrollYProgress, [0.2, 0.55], [0, 1]);

  const isRelease = c.to.startsWith("/releases/");
  const isRight = c.layout.includes("right");

  return (
    <section
      ref={ref}
      className={`home-campaign relative flex min-h-[78svh] flex-col overflow-hidden px-4 sm:min-h-[85svh] sm:px-6 lg:min-h-dvh ${layoutClass[c.layout]}`}
      style={{ ["--campaign-accent" as string]: c.accent }}
    >
      <motion.p
        className="home-campaign-ghost pointer-events-none absolute top-1/2 -translate-y-1/2 select-none"
        style={{ x: ghostX, opacity: ghostOpacity }}
        aria-hidden
      >
        {c.title}
      </motion.p>

      <div
        className={`home-campaign-orb pointer-events-none absolute h-40 w-40 rounded-full blur-3xl sm:h-72 sm:w-72 ${
          isRight ? "-right-12 top-20 sm:-right-16 sm:top-24" : "-left-12 bottom-24 sm:-left-16 sm:bottom-28"
        }`}
        style={{ background: c.accent }}
        aria-hidden
      />

      <Link
        to={c.to}
        className={`home-campaign-link group relative z-10 flex w-full flex-col ${blockClass[c.layout]}`}
      >
        <motion.div style={{ y: mediaY }} className="w-full">
          {isRelease ? (
            <motion.div
              className={`home-campaign-media w-full max-w-[min(100%,340px)] sm:max-w-[380px] ${
                isRight ? "sm:ml-auto sm:pl-[8%]" : "sm:pr-[10%]"
              }`}
              initial={{ rotate: isRight ? 3 : -3, y: 28 }}
              whileInView={{ rotate: 0, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 1.05, ease }}
            >
              <Magnetic strength={0.18}>
                <VinylDisc cover={c.image} title={c.title} />
              </Magnetic>
            </motion.div>
          ) : (
            <TiltCard
              className={`home-campaign-media w-full max-w-[min(100%,480px)] ${
                isRight ? "sm:ml-auto" : ""
              }`}
              max={8}
            >
              <div className="overflow-hidden">
                <motion.img
                  src={c.image}
                  alt={c.title}
                  className="w-full object-cover transition duration-700 group-hover:scale-105"
                  initial={{ scale: 1.08, y: 20 }}
                  whileInView={{ scale: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 1.1, ease }}
                />
              </div>
            </TiltCard>
          )}
        </motion.div>

        <motion.div
          className={`home-campaign-line mt-5 h-px origin-left sm:mt-6 ${
            isRight ? "sm:ml-auto sm:origin-right" : ""
          }`}
          style={{
            scaleX: lineScale as MotionValue<number>,
            background: c.accent,
            width: "4.5rem",
          }}
        />

        <motion.h2
          className={`poster mt-3 max-w-full text-balance text-[clamp(2rem,9.5vw,6.5rem)] sm:mt-4 sm:text-[clamp(2.75rem,12vw,6.5rem)] ${
            isRight ? "sm:self-end sm:text-right" : ""
          }`}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.85, delay: 0.08, ease }}
        >
          <span className="home-campaign-title">{c.title}</span>
        </motion.h2>

        <motion.p
          className={`mt-2 max-w-sm text-[13px] uppercase leading-relaxed tracking-[0.04em] sm:text-[15px] ${
            isRight ? "sm:ml-auto" : ""
          }`}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.18, ease }}
        >
          {c.text}
        </motion.p>

        <motion.span
          className={`home-campaign-cta mt-4 text-[10px] uppercase tracking-[0.32em] ${
            isRight ? "sm:self-end" : ""
          }`}
          style={{ color: c.accent }}
        >
          Explore →
        </motion.span>
      </Link>

      <span
        className="pointer-events-none absolute bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 font-statement text-[10px] uppercase tracking-[0.3em] text-ink/20 sm:bottom-8 sm:right-8"
        aria-hidden
      >
        {String(index + 1).padStart(2, "0")} /{" "}
        {String(campaigns.length).padStart(2, "0")}
      </span>
    </section>
  );
}

export function Home() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.35]);

  return (
    <div className="kmn-home text-ink">
      <Seo
        title={site.name}
        description={site.description}
        path="/"
        image="/images/brand/og-default.jpg"
        imageAlt="Olly Molly performing live — Make Great Music Again"
        jsonLd={[
          {
            "@type": "WebPage",
            "@id": `${absoluteUrl("/")}/#webpage`,
            url: absoluteUrl("/"),
            name: pageTitle(site.name),
            description: site.description,
            isPartOf: { "@id": `${site.url}/#website` },
            about: { "@id": `${site.url}/#artist` },
            primaryImageOfPage: absoluteUrl("/images/brand/og-default.jpg"),
            inLanguage: site.language,
          },
          breadcrumbJsonLd([{ name: "Home", path: "/" }]),
        ]}
      />

      <section
        ref={heroRef}
        className="home-hero relative h-dvh min-h-[100svh] overflow-hidden bg-black"
      >
        <motion.div className="absolute inset-0" style={{ scale: heroScale }}>
          <video
            className="h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/images/atmosphere/stage.jpg"
            aria-hidden
          >
            <source src="/video/hero.mp4" type="video/mp4" />
          </video>
        </motion.div>
        <div
          className="pointer-events-none absolute inset-0 bg-black/35"
          aria-hidden
        />
        <div className="home-hero-grain pointer-events-none absolute inset-0" aria-hidden />
        <div className="home-hero-vignette pointer-events-none absolute inset-0" aria-hidden />
        <div className="home-hero-eq pointer-events-none absolute inset-x-0 bottom-24 flex justify-center gap-1.5 sm:bottom-28" aria-hidden>
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i} style={{ animationDelay: `${i * 0.08}s` }} />
          ))}
        </div>
        <div className="home-hero-scan pointer-events-none absolute inset-0" aria-hidden />
        <motion.div
          style={{ opacity: heroOpacity }}
          className="pointer-events-none absolute inset-x-0 bottom-[max(1.5rem,env(safe-area-inset-bottom))] flex justify-center sm:bottom-8"
        >
          <span className="home-scroll-cue text-[10px] uppercase tracking-[0.36em] text-paper/60">
            Scroll
          </span>
        </motion.div>
      </section>

      <div className="home-strip overflow-hidden border-y border-ink/10 bg-ink py-3 text-paper" aria-hidden>
        <div className="marquee-track home-strip-track">
          {Array.from({ length: 14 }, (_, i) => (
            <span key={i} className="mx-6 text-2xl uppercase italic tracking-wide sm:text-3xl" style={{ fontFamily: "var(--font-poster)" }}>
              Make Great Music Again · Olly Molly Records ·
            </span>
          ))}
        </div>
      </div>

      {campaigns.map((c, i) => (
        <CampaignBlock key={c.to + c.title} c={c} index={i} />
      ))}

      <div className="home-strip home-strip-alt overflow-hidden py-3" aria-hidden>
        <div className="marquee-track marquee-reverse home-strip-track">
          {campaigns.map((c, i) => (
            <span key={`${c.title}-${i}`} className="mx-6 text-2xl uppercase tracking-wide sm:text-3xl" style={{ fontFamily: "var(--font-poster)" }}>
              {c.title} ·
            </span>
          ))}
          {campaigns.map((c, i) => (
            <span key={`dup-${c.title}-${i}`} className="mx-6 text-2xl uppercase tracking-wide sm:text-3xl" style={{ fontFamily: "var(--font-poster)" }}>
              {c.title} ·
            </span>
          ))}
        </div>
      </div>

      <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
        {gallery.map((shot, i) => (
          <Link
            key={shot.src}
            to="/about"
            className={`home-gallery-cell group relative aspect-square overflow-hidden ${
              i === gallery.length - 1 ? "col-span-2 sm:col-span-1" : ""
            }`}
          >
            <img
              src={shot.src}
              alt={shot.alt}
              className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
              loading="lazy"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
            />
            <span className="home-gallery-veil" aria-hidden />
          </Link>
        ))}
      </section>

      <a
        href="https://www.instagram.com/ollymollymusic/"
        target="_blank"
        rel="noreferrer"
        className="home-ig block overflow-hidden py-3 sm:py-4"
      >
        <div className="marquee-track kmn-ticker">
          {Array.from({ length: 20 }, (_, i) => (
            <span key={i} className="mx-8">
              Follow us on Instagram
            </span>
          ))}
        </div>
      </a>
    </div>
  );
}
