import type { Metadata } from "next";
import { site } from "./site";

const defaultImage = {
  url: "/images/og-image.png",
  width: 1200,
  height: 630,
  alt: "velacore digital — Cabinet de conseil et transformation digitale à Casablanca",
};

type PageSeo = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogType?: "website" | "article";
  publishedTime?: string;
  tags?: string[];
};

/**
 * Builds complete per-page metadata. Next.js replaces nested `openGraph`
 * objects instead of merging them, so shared fields (locale, site name,
 * image, twitter card) must be set on every page.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  ogType = "website",
  publishedTime,
  tags,
}: PageSeo): Metadata {
  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical: path },
    openGraph: {
      type: ogType,
      locale: site.ogLocale,
      siteName: site.name,
      url: path,
      title,
      description,
      images: [defaultImage],
      ...(publishedTime ? { publishedTime } : {}),
      ...(tags ? { tags } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [defaultImage.url],
    },
  };
}
