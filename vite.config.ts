import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import type { Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, loadEnv } from "vite";
import { products, releases } from "./src/data/content";

const root = dirname(fileURLToPath(import.meta.url));

function buildSitemapXml(origin: string, lastmod: string): string {
  const base = origin.replace(/\/$/, "");
  const entries: { path: string; changefreq: string; priority: string }[] = [
    { path: "/", changefreq: "weekly", priority: "1.0" },
    { path: "/about", changefreq: "monthly", priority: "0.9" },
    { path: "/releases", changefreq: "weekly", priority: "0.9" },
    { path: "/shop", changefreq: "weekly", priority: "0.9" },
    { path: "/dates", changefreq: "weekly", priority: "0.8" },
    { path: "/news", changefreq: "weekly", priority: "0.7" },
    { path: "/contact", changefreq: "monthly", priority: "0.6" },
    ...releases.flatMap((r) => [
      {
        path: `/releases/${r.slug}`,
        changefreq: "monthly",
        priority: "0.8",
      },
      ...(r.links?.length
        ? [
            {
              path: `/listen/${r.slug}`,
              changefreq: "monthly",
              priority: "0.8",
            },
          ]
        : []),
    ]),
    ...products.map((p) => ({
      path: `/shop/${p.slug}`,
      changefreq: "monthly",
      priority: "0.7",
    })),
  ];

  const body = entries
    .map(
      (e) => `  <url>
    <loc>${base}${e.path === "/" ? "/" : e.path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`,
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;
}

function seoStaticFiles(origin: string): Plugin {
  const write = () => {
    const lastmod = new Date().toISOString().slice(0, 10);
    const sitemap = buildSitemapXml(origin, lastmod);
    const robots = `User-agent: *
Allow: /

# SPA shell only — real 404s are handled client-side with noindex
Disallow: /404

Sitemap: ${origin.replace(/\/$/, "")}/sitemap.xml
`;
    const publicDir = resolve(root, "public");
    mkdirSync(publicDir, { recursive: true });
    writeFileSync(resolve(publicDir, "sitemap.xml"), sitemap);
    writeFileSync(resolve(publicDir, "robots.txt"), robots);
  };

  return {
    name: "olly-seo-static-files",
    buildStart() {
      write();
    },
    configureServer() {
      write();
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, root, "");
  const origin = (env.VITE_SITE_URL || "https://ollymollymusic.com").replace(
    /\/$/,
    "",
  );

  return {
    plugins: [react(), tailwindcss(), seoStaticFiles(origin)],
  };
});
