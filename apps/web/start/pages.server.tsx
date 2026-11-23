import { isNotFound, notFound } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { LocalizedNotFoundPage } from "#components/LocalizedNotFoundPage";
import { StructuredData } from "#components/StructuredData";
import { InvestmentLayout } from "#invest-components/InvestmentLayout";
import { getInvestmentMessages } from "#lib/invest/copy";
import type { Locale, SiteId } from "#lib/site-routing";
import { isLocale, siteOrigins } from "#lib/site-routing";
import { createWebsiteStructuredData } from "#lib/structured-data";
import { pageHead, type Metadata } from "./metadata";
import type { PageProps, SearchParams } from "./page-props";
import { siteMetadata } from "./site-metadata";

type Style = "docs" | "article" | "investCode" | "showcase";
type PageModule<Path extends string> = {
  default: (props: PageProps<Path>) => ReactNode | Promise<ReactNode>;
  generateMetadata?: (props: PageProps<Path>) => Metadata | Promise<Metadata>;
  metadata?: Metadata;
};

function page<Path extends string>(
  path: Path,
  load: () => Promise<PageModule<Path>>,
  style?: Style,
) {
  const segments = path.split("/").slice(2);
  return async (input: string[], searchParams: SearchParams) => {
    const params: Record<string, string | string[]> = {};
    for (const [index, segment] of segments.entries()) {
      const value = input[index];
      if (segment.startsWith("[[...")) {
        params[segment.slice(5, -2)] = input.slice(index);
        break;
      }
      if (value === undefined) return undefined;
      if (segment === "[locale]") {
        if (!isLocale(value)) return undefined;
        params.locale = value;
      } else if (segment.startsWith("[")) params[segment.slice(1, -1)] = value;
      else if (segment !== value) return undefined;
    }
    if (
      !segments.at(-1)?.startsWith("[[...") &&
      segments.length !== input.length
    )
      return undefined;
    const module = await load();
    const props = {
      params: Promise.resolve(params),
      searchParams: Promise.resolve(searchParams),
    } as PageProps<Path>;
    const content = await module.default(props);
    const metadata =
      (await module.generateMetadata?.(props)) ?? module.metadata ?? {};
    return { content, metadata, style };
  };
}

const pages = {
  home: [
    page("/home/[locale]", () => import("../app/(home)/home/[locale]/page")),
  ],
  tech: [
    page(
      "/tech/[locale]",
      () => import("../app/(tech)/tech/[locale]/(blog)/page"),
    ),
    page(
      "/tech/[locale]/showcase",
      () => import("../app/(tech)/tech/[locale]/(blog)/showcase/page"),
      "showcase",
    ),
    page(
      "/tech/[locale]/series/[[...slug]]",
      () =>
        import("../app/(tech)/tech/[locale]/(blog)/series/[[...slug]]/page"),
    ),
    page(
      "/tech/[locale]/docs/[[...slug]]",
      () => import("../app/(tech)/tech/[locale]/docs/[[...slug]]/page"),
      "docs",
    ),
    page("/tech/diagrams", () => import("../app/(tech)/tech/diagrams/page")),
    page(
      "/tech/diagrams/[slug]",
      () => import("../app/(tech)/tech/diagrams/[slug]/page"),
    ),
    page(
      "/tech/diagrams/fixtures/excalidraw-transition",
      () =>
        import("../app/(tech)/tech/diagrams/fixtures/excalidraw-transition/page"),
    ),
    page(
      "/tech/fixtures/reading-tools",
      () => import("../app/(tech)/tech/fixtures/reading-tools/page"),
      "docs",
    ),
    page(
      "/tech/fixtures/reading-annotations",
      () => import("../app/(tech)/tech/fixtures/reading-annotations/page"),
    ),
    page(
      "/tech/fixtures/ui-primitives",
      () => import("../app/(tech)/tech/fixtures/ui-primitives/page"),
    ),
    page(
      "/tech/[locale]/[slug]",
      () => import("../app/(tech)/tech/[locale]/(blog)/[slug]/page"),
      "article",
    ),
  ],
  invest: [
    page(
      "/invest/[locale]",
      () => import("../app/(invest)/invest/[locale]/page"),
    ),
    page(
      "/invest/[locale]/notes",
      () => import("../app/(invest)/invest/[locale]/notes/page"),
    ),
    page(
      "/invest/[locale]/notes/[slug]",
      () => import("../app/(invest)/invest/[locale]/notes/[slug]/page"),
      "investCode",
    ),
    page(
      "/invest/[locale]/series",
      () => import("../app/(invest)/invest/[locale]/series/page"),
    ),
    page(
      "/invest/[locale]/series/[slug]",
      () => import("../app/(invest)/invest/[locale]/series/[slug]/page"),
    ),
    page(
      "/invest/[locale]/sources/[kind]",
      () => import("../app/(invest)/invest/[locale]/sources/[kind]/page"),
    ),
    page(
      "/invest/[locale]/tags/[slug]",
      () => import("../app/(invest)/invest/[locale]/tags/[slug]/page"),
    ),
    page(
      "/invest/[locale]/fixtures/code-block",
      () => import("../app/(invest)/invest/[locale]/fixtures/code-block/page"),
      "investCode",
    ),
  ],
};

const noIndex = { index: false, follow: false };

export async function loadPage(site: SiteId, pathname: string, search: string) {
  let segments: string[];
  try {
    segments = pathname
      .split("/")
      .slice(1)
      .filter(Boolean)
      .map(decodeURIComponent);
  } catch {
    throw notFound();
  }
  const [first] = segments;
  const locale: Locale = isLocale(first) ? first : "en";
  const systemPage =
    site === "tech" && (first === "diagrams" || first === "fixtures");
  const query = new URLSearchParams(search);
  const searchParams = Object.fromEntries(
    Array.from(new Set(query.keys()), (key) => {
      const all = query.getAll(key);
      return [key, all.length === 1 ? all[0] : all];
    }),
  );

  try {
    if (isLocale(first) || systemPage) {
      for (const match of pages[site]) {
        const result = await match(segments, searchParams);
        if (result) {
          const { content, style, metadata } = result;
          return {
            content:
              site === "invest" ? (
                <>
                  <StructuredData
                    value={createWebsiteStructuredData({
                      origin: siteOrigins.invest,
                      name: "Investment Notes",
                      description:
                        getInvestmentMessages(locale).siteDescription,
                      locale,
                    })}
                  />
                  <InvestmentLayout locale={locale}>{content}</InvestmentLayout>
                </>
              ) : (
                content
              ),
            site,
            locale,
            systemPage,
            style,
            missing: false,
            head: pageHead(
              siteOrigins[site],
              siteMetadata[site],
              systemPage ? { ...metadata, robots: noIndex } : metadata,
            ),
          };
        }
      }
    }
  } catch (error) {
    if (!isNotFound(error)) throw error;
  }
  return {
    content: <LocalizedNotFoundPage />,
    site,
    locale,
    systemPage,
    style: undefined,
    missing: true,
    head: pageHead(siteOrigins[site], {}, { title: "404", robots: noIndex }),
  };
}
