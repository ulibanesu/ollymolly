import { useEffect } from "react";
import {
  absoluteUrl,
  organizationGraph,
  pageTitle,
  site,
} from "../lib/site";

type SeoProps = {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageType?: string;
  type?: "website" | "article" | "music.album" | "product" | "profile";
  noindex?: boolean;
  /** Optional ISO date for article/product freshness signals. */
  publishedTime?: string;
  modifiedTime?: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
};

function upsertMeta(
  attr: "name" | "property",
  key: string,
  content: string,
) {
  let el = document.head.querySelector<HTMLMetaElement>(
    `meta[${attr}="${key}"]`,
  );
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function removeMeta(attr: "name" | "property", key: string) {
  document.head
    .querySelectorAll(`meta[${attr}="${key}"]`)
    .forEach((el) => el.remove());
}

function upsertLink(rel: string, href: string, attrs?: Record<string, string>) {
  const selector = attrs?.hreflang
    ? `link[rel="${rel}"][hreflang="${attrs.hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector<HTMLLinkElement>(selector);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    }
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

function upsertJsonLd(id: string, data: unknown) {
  let el = document.getElementById(id) as HTMLScriptElement | null;
  if (!el) {
    el = document.createElement("script");
    el.type = "application/ld+json";
    el.id = id;
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}

function stripContext(node: Record<string, unknown>): Record<string, unknown> {
  const { ["@context"]: _ctx, ...rest } = node;
  return rest;
}

export function Seo({
  title,
  description = site.description,
  path = "/",
  image = site.defaultImage,
  imageAlt = site.defaultImageAlt,
  imageWidth = site.defaultImageWidth,
  imageHeight = site.defaultImageHeight,
  imageType = site.defaultImageType,
  type = "website",
  noindex = false,
  publishedTime,
  modifiedTime,
  jsonLd,
}: SeoProps) {
  useEffect(() => {
    const fullTitle = pageTitle(title);
    const url = absoluteUrl(path);
    const imageUrl = absoluteUrl(image);
    const robots = noindex
      ? "noindex, nofollow"
      : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

    document.title = fullTitle;
    document.documentElement.lang = site.language;

    upsertMeta("name", "description", description);
    upsertMeta("name", "robots", robots);
    upsertMeta("name", "googlebot", robots);
    upsertMeta("name", "bingbot", robots);
    upsertMeta("name", "author", site.name);
    upsertMeta("name", "theme-color", site.themeColor);
    upsertMeta("name", "application-name", site.name);
    upsertMeta("name", "apple-mobile-web-app-title", site.name);
    upsertMeta("name", "keywords", site.keywords.join(", "));
    upsertMeta("name", "format-detection", "telephone=no");
    upsertMeta("name", "referrer", "strict-origin-when-cross-origin");

    upsertLink("canonical", url);
    upsertLink("alternate", url, { hreflang: "en" });
    upsertLink("alternate", url, { hreflang: "x-default" });

    upsertMeta("property", "og:site_name", site.name);
    upsertMeta("property", "og:locale", site.locale);
    upsertMeta("property", "og:type", type);
    upsertMeta("property", "og:title", fullTitle);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:url", url);
    upsertMeta("property", "og:image", imageUrl);
    upsertMeta("property", "og:image:secure_url", imageUrl);
    upsertMeta("property", "og:image:alt", imageAlt);
    upsertMeta("property", "og:image:type", imageType);
    upsertMeta("property", "og:image:width", String(imageWidth));
    upsertMeta("property", "og:image:height", String(imageHeight));

    if (publishedTime) {
      upsertMeta("property", "article:published_time", publishedTime);
    } else {
      removeMeta("property", "article:published_time");
    }
    if (modifiedTime) {
      upsertMeta("property", "article:modified_time", modifiedTime);
    } else {
      removeMeta("property", "article:modified_time");
    }

    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", fullTitle);
    upsertMeta("name", "twitter:description", description);
    upsertMeta("name", "twitter:image", imageUrl);
    upsertMeta("name", "twitter:image:alt", imageAlt);
    if (site.twitterHandle) {
      upsertMeta("name", "twitter:site", site.twitterHandle);
      upsertMeta("name", "twitter:creator", site.twitterHandle);
    }

    const pageNodes = (Array.isArray(jsonLd) ? jsonLd : jsonLd ? [jsonLd] : [])
      .filter(Boolean)
      .map(stripContext);

    upsertJsonLd("olly-molly-jsonld", {
      "@context": "https://schema.org",
      "@graph": [...organizationGraph(), ...pageNodes],
    });
  }, [
    title,
    description,
    path,
    image,
    imageAlt,
    imageWidth,
    imageHeight,
    imageType,
    type,
    noindex,
    publishedTime,
    modifiedTime,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    JSON.stringify(jsonLd ?? null),
  ]);

  return null;
}
