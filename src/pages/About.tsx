import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Logo } from "../components/Logo";
import { Seo } from "../components/Seo";
import { manifesto } from "../data/content";
import { Magnetic, Reveal, SplitTitle, ease } from "../lib/fx";
import { absoluteUrl, breadcrumbJsonLd, site } from "../lib/site";

export function About() {
  const hero = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: hero,
    offset: ["start start", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  return (
    <div className="about-page overflow-x-hidden bg-ink text-paper">
      <Seo
        title="About"
        description={`${manifesto.lede} ${site.tagline}. Corsica-born, London-based deep house.`}
        path="/about"
        image="/images/atmosphere/about.jpg"
        imageAlt="Olly Molly in the studio"
        type="profile"
        jsonLd={[
          {
            "@type": "AboutPage",
            "@id": `${absoluteUrl("/about")}#webpage`,
            name: "About Olly Molly",
            url: absoluteUrl("/about"),
            description: `${manifesto.lede} ${site.tagline}. Corsica-born, London-based deep house.`,
            isPartOf: { "@id": `${site.url}/#website` },
            mainEntity: { "@id": `${site.url}/#artist` },
            primaryImageOfPage: absoluteUrl("/images/atmosphere/about.jpg"),
          },
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
        ]}
      />

      <section
        ref={hero}
        className="relative flex h-[62svh] min-h-[340px] max-h-[680px] items-end overflow-hidden sm:h-[70svh] sm:min-h-[400px]"
      >
        <motion.div
          className="absolute inset-0"
          style={{ scale }}
        >
          <img
            src="/images/atmosphere/about.jpg"
            alt="Olly Molly in the studio"
            className="h-full w-full object-cover"
          />
        </motion.div>
        <div className="about-hero-veil absolute inset-0" />
        <div className="about-scan absolute inset-0" aria-hidden />
        <div className="about-laser absolute inset-x-0 top-[38%]" aria-hidden />
        <div
          className="about-orb -left-12 top-20 h-48 w-48 bg-[#2f8fff]/30"
          aria-hidden
        />
        <div
          className="about-orb -right-8 bottom-16 h-40 w-40 bg-[#6ec8ff]/22"
          style={{ animationDelay: "1.2s" }}
          aria-hidden
        />

        <motion.div
          style={{ opacity: heroOpacity }}
          className="relative z-10 w-full px-4 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-[max(5.5rem,calc(env(safe-area-inset-top)+4rem))] sm:px-6 sm:pb-14 md:px-10 lg:pl-[16vw]"
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease }}
            className="mb-4 flex items-center gap-3"
          >
            <Magnetic strength={0.25}>
              <Logo className="h-12 w-auto max-w-[42vw] sm:h-16" />
            </Magnetic>
            <p className="text-[10px] uppercase tracking-[0.4em] text-water">
              About
            </p>
          </motion.div>

          <h1 className="statement max-w-[18ch] text-[clamp(2rem,5.5vw,3.25rem)]">
            <SplitTitle text={"Making\nGreat Music Again"} />
          </h1>
        </motion.div>
      </section>

      <section className="relative px-4 py-16 sm:px-6 sm:py-20 md:px-10">
        <div
          className="about-orb pointer-events-none absolute right-[8%] top-24 h-64 w-64 bg-[#2f8fff]/12"
          aria-hidden
        />

        <div className="relative mx-auto max-w-2xl">
          <Reveal>
            <p className="serif text-[clamp(1.35rem,3vw,1.85rem)] italic leading-snug text-paper">
              East is not a sample. West is not a template.{" "}
              <span className="text-water">The floor</span> is the only border
              that matters.
            </p>
          </Reveal>

          <div className="mt-12 space-y-8 sm:mt-14 sm:space-y-10">
            {manifesto.paragraphs.map((p, i) => (
              <Reveal key={p} delay={i * 0.06} y={28}>
                <p className="about-bio-line text-[15px] leading-8 text-paper/75 sm:text-base sm:leading-8">
                  {p}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2} className="mt-14 border-t border-paper/10 pt-8">
            <p className="text-[10px] uppercase tracking-[0.36em] text-water">
              {site.tagline}
            </p>
            <p className="serif mt-3 text-lg italic text-paper/60">
              Corsica / London · Olly Molly Records
            </p>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
