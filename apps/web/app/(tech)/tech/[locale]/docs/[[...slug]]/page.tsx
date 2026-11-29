import { Badge } from "@jongminchung/ui/components/badge";
import { buttonVariants } from "@jongminchung/ui/components/button";
import { cn } from "@jongminchung/ui/lib/utils";
import { findNeighbour } from "fumadocs-core/page-tree";
import { StructuredData } from "#components/StructuredData";
import {
  displayTitleFor,
  isLocale,
  type DocumentKind,
  type Locale,
} from "#lib/content-model";
import { docsSource } from "#lib/fumadocs-source";
import { documentOutlineLabelsFor } from "#lib/i18n-messages";
import { docsProseClassName } from "#lib/mdx-styles";
import { createDocsArticleStructuredData } from "#lib/structured-data";
import { getTechMessages } from "#lib/tech/copy";
import { getDocsCategory } from "#lib/tech/docs";
import {
  loadResolvedTechDocsPage,
  resolveTechDocsPage,
} from "#lib/tech/docs-page";
import { documentKindLabel } from "#lib/tech/document-kind";
import { techPageMetadata } from "#lib/tech/metadata";
import { publicPageTreeForArea } from "#lib/tech/publication";
import { docsMdxComponents } from "#mdx-components";
import Link from "#navigation";
import { notFound, permanentRedirect } from "#start/navigation.server";
import type { PageProps } from "#start/page-props";
import { DocsLandingPage } from "#tech-components/DocsPortal";
import { DocsShell } from "#tech-components/DocsShell";
import { DocumentOutline } from "#tech-components/DocumentOutline";
import {
  Arc42CoverageMap,
  C4ArchitectureMap,
  ObservabilityPipelineFlow,
  PlatformConvergenceFlow,
  TelemetryStorageLifecycle,
} from "#tech-components/PlatformArchitectureVisuals";
import { TechDocsMobileToc } from "#tech-components/TechDocsMobileToc";
import { TechDocsSidebar } from "#tech-components/TechDocsSidebar";

const kindLabel: Readonly<Record<DocumentKind, string>> = {
  tutorial: "Tutorial",
  "how-to": "How-to",
  reference: "Reference",
  explanation: "Explanation",
};

const docsPageMdxComponents = {
  ...docsMdxComponents,
  Arc42CoverageMap,
  C4ArchitectureMap,
  ObservabilityPipelineFlow,
  PlatformConvergenceFlow,
  TelemetryStorageLifecycle,
};

function editHref(locale: Locale, slugs: readonly string[]): string {
  const path = slugs.length === 0 ? "index" : slugs.join("/");
  return `https://github.com/jongminchung/jongminchung/edit/main/apps/web/content/tech/docs/${locale}/${path}.mdx`;
}

/** Docs canonical·hreflang·TechArticle 메타데이터를 생성함 */
export async function generateMetadata({
  params,
}: PageProps<"/tech/[locale]/docs/[[...slug]]">) {
  const { locale, slug = [] } = await params;
  if (!isLocale(locale)) notFound();
  const model = await resolveTechDocsPage(locale, slug);
  if (model.kind === "not-found" || model.kind === "redirect") return {};
  const { page, alternatePage } = model;
  return techPageMetadata({
    title: displayTitleFor(page),
    description: page.description,
    locale,
    canonical: page.href,
    alternatePaths: {
      [locale]: page.href,
      [alternatePage.locale]: alternatePage.href,
    } as Record<Locale, string>,
    imageId: ["docs", ...slug].join("/"),
    article: page,
  });
}

/** Docs TOC·page tree 이전/다음 탐색으로 문서를 렌더링함 */
export default async function TechDocsPage({
  params,
}: PageProps<"/tech/[locale]/docs/[[...slug]]">) {
  const { locale, slug = [] } = await params;
  if (!isLocale(locale)) notFound();
  const model = await resolveTechDocsPage(locale, slug);
  if (model.kind === "redirect") permanentRedirect(model.destination);
  if (model.kind === "not-found") notFound();
  if (model.kind === "landing") {
    return (
      <DocsShell
        active="docs"
        alternateHref={model.alternatePage.href}
        locale={locale}
      >
        <DocsLandingPage documents={model.documents} locale={locale} />
      </DocsShell>
    );
  }
  const document = await loadResolvedTechDocsPage(model);
  const { Content, metadata } = document;
  if (metadata.area === undefined || metadata.documentKind === undefined)
    notFound();
  const category = getDocsCategory(metadata.area, locale);
  const text = getTechMessages(locale).docs;
  const tree = publicPageTreeForArea(
    docsSource.getPageTree(locale),
    metadata.area,
    model.publicUrls,
  );
  const { previous, next } = findNeighbour(tree, metadata.href);
  const outlineLabels = documentOutlineLabelsFor(locale);
  const pagerLabels = getTechMessages(locale).article;
  return (
    <DocsShell
      active="docs"
      alternateHref={model.alternatePage.href}
      docsCategory={metadata.area}
      locale={locale}
    >
      <nav aria-label="Skip links">
        <a
          href="#nd-page"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:border focus:bg-background focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
      </nav>
      <div id="nd-docs-layout" className="docs-layout">
        <StructuredData value={createDocsArticleStructuredData(metadata)} />
        <TechDocsSidebar locale={locale} tree={tree} current={metadata.href} />
        <TechDocsMobileToc locale={locale} toc={document.toc} />
        <main className="mx-auto w-full max-w-4xl min-w-0 md:col-start-2">
          <article
            id="nd-page"
            tabIndex={-1}
            className="px-5 pt-10 pb-20 md:px-8"
          >
            <nav
              aria-label={text.breadcrumb}
              className="mb-5 flex flex-wrap items-center gap-2 text-sm text-muted-foreground"
            >
              <Link href={`/${locale}/docs`}>Docs</Link>
              <span aria-hidden="true">/</span>
              <Link href={`/${locale}/docs/${metadata.area}`}>
                {category.title}
              </Link>
              <span aria-hidden="true">/</span>
              <span>{documentKindLabel(locale, metadata.documentKind)}</span>
            </nav>
            <div className="mb-5 flex min-h-6 flex-wrap items-center gap-2">
              <Badge variant="secondary">
                {kindLabel[metadata.documentKind]}
              </Badge>
              <Badge variant="outline">{category.title}</Badge>
            </div>
            <h1 className="text-3xl font-semibold tracking-[-.04em] text-balance md:text-4xl">
              {displayTitleFor(metadata)}
            </h1>
            <p className="mt-3 text-lg text-muted-foreground">
              {metadata.description}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-b pb-7 text-sm text-muted-foreground">
              <span>
                {text.updated}{" "}
                <time dateTime={metadata.updatedAt}>{metadata.updatedAt}</time>
              </span>
              <span>
                {text.verified}{" "}
                <time dateTime={metadata.verifiedAt}>
                  {metadata.verifiedAt}
                </time>
              </span>
              <a href={metadata.sourceUrl} rel="noreferrer" target="_blank">
                {text.source}
              </a>
              <Link href={editHref(locale, metadata.slugs)}>{text.edit}</Link>
            </div>
            <div
              className={docsProseClassName(locale)}
              data-docs-prose="true"
              lang={locale}
            >
              <Content components={docsPageMdxComponents} />
            </div>
            {(previous || next) && (
              <nav
                aria-label={pagerLabels.pagination}
                className="mt-14 grid grid-cols-2 gap-3 border-t pt-6"
              >
                {(
                  [
                    [previous, pagerLabels.previous],
                    [next, pagerLabels.next],
                  ] as const
                ).map(([item, label], index) =>
                  item ? (
                    <Link
                      key={index}
                      href={item.url}
                      className={cn(
                        buttonVariants({ variant: "outline" }),
                        "grid h-auto min-h-16 min-w-0 grid-cols-[minmax(0,1fr)] justify-start gap-1 px-4 py-2 text-start wrap-anywhere whitespace-normal",
                      )}
                    >
                      <small className="text-muted-foreground">{label}</small>
                      {item.name}
                    </Link>
                  ) : (
                    <span key={index} />
                  ),
                )}
              </nav>
            )}
          </article>
        </main>
        {document.toc.length > 0 && (
          <aside
            id="nd-toc"
            className="sticky top-16 col-start-3 hidden max-h-[calc(100dvh-4rem)] self-start overflow-y-auto px-4 py-7 xl:block"
          >
            <p className="px-3 text-sm font-semibold">
              {outlineLabels.onThisPage}
            </p>
            <DocumentOutline
              items={document.toc}
              labels={outlineLabels}
              maxDepth={6}
            />
          </aside>
        )}
      </div>
    </DocsShell>
  );
}
