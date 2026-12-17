import { artist, products, releases } from "../data/content";

/** Production origin — override with VITE_SITE_URL at build time. */
export const SITE_URL = (
  import.meta.env.VITE_SITE_URL ?? "https://ollymollymusic.com"
).replace(/\/$/, "");

export const site = {
  name: artist.name,
  legalName: "Olly Molly",
  tagline: artist.tagline,
  description:
    "Olly Molly — Corsica-born, London-based DJ and producer. Deep house with global sounds on Olly Molly Records. Make Great Music Again.",
  shortDescription:
    "Deep house from Corsica to London. East meeting West on the floor.",
  url: SITE_URL,
  locale: "en_GB",
  language: "en",
  email: artist.email,
  origin: artist.origin,
  label: artist.label,
  twitterHandle: "",
  /** Prefer 1200×630 social share image. */
  defaultImage: "/images/brand/og-default.jpg",
  defaultImageAlt: "Olly Molly performing live — Make Great Music Again",
  defaultImageWidth: 1200,
  defaultImageHeight: 630,
  defaultImageType: "image/jpeg",
  logoImage: "/images/brand/logo-water.png",
  logoImageAlt: "Olly Molly — liquid water wordmark logo",
  themeColor: "#0d0c0b",
  keywords: [
    "Olly Molly",
    "deep house",
    "DJ",
    "producer",
    "Corsica",
    "London",
    "Olly Molly Records",
    "electronic music",
    "Habibi",
    "Bella Hadid",
    "The Homecoming",
    "The Monopoly of Heart",
    "Make Great Music Again",
  ],
  socials: [artist.website, ...artist.socials.map((s) => s.href)],
} as const;

export type SitemapEntry = {
  path: string;
  changefreq: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority: number;
  lastmod?: string;
};

/** All indexable marketing routes — keeps sitemap + internal links in sync. */
export function publicSitemapEntries(lastmod = new Date().toISOString().slice(0, 10)): SitemapEntry[] {
  const pages: SitemapEntry[] = [
    { path: "/", changefreq: "weekly", priority: 1, lastmod },
    { path: "/about", changefreq: "monthly", priority: 0.9, lastmod },
    { path: "/releases", changefreq: "weekly", priority: 0.9, lastmod },
    { path: "/shop", changefreq: "weekly", priority: 0.9, lastmod },
    { path: "/dates", changefreq: "weekly", priority: 0.8, lastmod },
    { path: "/news", changefreq: "weekly", priority: 0.7, lastmod },
    { path: "/contact", changefreq: "monthly", priority: 0.6, lastmod },
  ];

  for (const r of releases) {
    pages.push({
      path: `/releases/${r.slug}`,
      changefreq: "monthly",
      priority: 0.8,
      lastmod,
    });
    if (r.links?.length) {
      pages.push({
        path: `/listen/${r.slug}`,
        changefreq: "monthly",
        priority: 0.8,
        lastmod,
      });
    }
  }
  for (const p of products) {
    pages.push({
      path: `/shop/${p.slug}`,
      changefreq: "monthly",
      priority: 0.7,
      lastmod,
    });
  }
  return pages;
}

/** Fan-facing smart link for a release that has streaming links. */
export function listenPath(slug: string): string {
  return `/listen/${slug}`;
}

export function absoluteUrl(path = "/"): string {
  if (/^https?:\/\//i.test(path)) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

export function pageTitle(title?: string): string {
  if (!title || title === site.name) return `${site.name} | ${site.tagline}`;
  return `${title} | ${site.name}`;
}

/** Convert mm:ss track times to ISO 8601 duration (PT4M12S). */
export function isoDuration(time?: string): string | undefined {
  if (!time) return undefined;
  const parts = time.split(":").map((n) => Number.parseInt(n, 10));
  if (parts.some((n) => Number.isNaN(n))) return undefined;
  if (parts.length === 2) return `PT${parts[0]}M${parts[1]}S`;
  if (parts.length === 3) return `PT${parts[0]}H${parts[1]}M${parts[2]}S`;
  return undefined;
}

export function breadcrumbJsonLd(
  crumbs: { name: string; path: string }[],
): Record<string, unknown> {
  return {
    "@type": "BreadcrumbList",
    "@id": `${absoluteUrl(crumbs[crumbs.length - 1]?.path ?? "/")}#breadcrumb`,
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}

export function buildSitemapXml(entries = publicSitemapEntries()): string {
  const urls = entries
    .map(
      (e) => `  <url>
    <loc>${absoluteUrl(e.path)}</loc>
    <lastmod>${e.lastmod ?? new Date().toISOString().slice(0, 10)}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority.toFixed(1)}</priority>
  </url>`,
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

/** Core entity graph shared by index.html + runtime Seo. */
export function organizationGraph(): Record<string, unknown>[] {
  return [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: site.name,
      url: SITE_URL,
      description: site.description,
      inLanguage: site.language,
      publisher: { "@id": `${SITE_URL}/#artist` },
      copyrightHolder: { "@id": `${SITE_URL}/#artist` },
    },
    {
      "@type": ["Person", "MusicGroup"],
      "@id": `${SITE_URL}/#artist`,
      name: site.name,
      alternateName: ["OLLY MOLLY", "Olly Molly Music"],
      description: site.description,
      url: SITE_URL,
      email: site.email,
      image: absoluteUrl(site.logoImage),
      logo: absoluteUrl(site.logoImage),
      genre: ["Deep House", "Electronic", "House"],
      foundingLocation: {
        "@type": "Place",
        name: site.origin,
      },
      sameAs: [...site.socials],
      memberOf: { "@id": `${SITE_URL}/#label` },
    },
    {
      "@type": "RecordLabel",
      "@id": `${SITE_URL}/#label`,
      name: site.label,
      url: SITE_URL,
      parentOrganization: { "@id": `${SITE_URL}/#artist` },
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: site.name,
      url: SITE_URL,
      logo: absoluteUrl(site.logoImage),
      email: site.email,
      sameAs: [...site.socials],
      contactPoint: {
        "@type": "ContactPoint",
        email: site.email,
        contactType: "customer support",
        availableLanguage: ["English", "French"],
      },
    },
  ];
}
