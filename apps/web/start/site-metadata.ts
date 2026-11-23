import { investmentOgImage } from "#lib/invest/seo";
import { siteOrigins, type SiteId } from "#lib/site-routing";
import type { Metadata } from "./metadata";

export const siteMetadata = {
  home: {
    metadataBase: new URL(siteOrigins.home),
    title: "Jamie — Jongmin Chung",
    description:
      "Jongmin Chung builds software that turns shared language into clear models, public APIs, and verifiable change.",
    openGraph: {
      title: "Jamie — Jongmin Chung",
      description: "Complex systems should explain themselves.",
      siteName: "Jamie",
      type: "website",
      images: [
        {
          url: "/og",
          width: 1200,
          height: 630,
          alt: "Jamie — Jongmin Chung",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Jamie — Jongmin Chung",
      description: "Complex systems should explain themselves.",
      images: ["/og"],
    },
  },
  invest: {
    metadataBase: new URL(siteOrigins.invest),
    title: { default: "Investment Notes", template: "%s · Investment Notes" },
    description:
      "Investment essays grounded in 13F filings, books, interviews, and original sources.",
    openGraph: {
      siteName: "Investment Notes",
      type: "website",
      images: [
        {
          url: investmentOgImage,
          width: 1200,
          height: 630,
          alt: "Investment Notes research journal",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      images: [investmentOgImage],
    },
  },
  tech: {
    metadataBase: new URL(siteOrigins.tech),
    title: {
      default: "Engineering Notes",
      template: "%s · Engineering Notes",
    },
    description:
      "Bilingual engineering articles organized as Handbook and Deep Dive series.",
  },
} satisfies Record<SiteId, Metadata>;
