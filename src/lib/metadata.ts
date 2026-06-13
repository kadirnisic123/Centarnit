import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

interface PageMetaOptions {
  title: string;
  description: string;
  path?: string;
}

export function createMetadata({
  title,
  description,
  path = "/",
}: PageMetaOptions): Metadata {
  const url = `${siteConfig.url}${path}`;
  const fullTitle =
    path === "/" ? `${siteConfig.name} — Tehnološki hub i biznis inkubator` : `${title} | ${siteConfig.name}`;

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "website",
      locale: "sr_RS",
      url,
      siteName: siteConfig.name,
      title: fullTitle,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
