import { InvestmentNotePage } from "#invest-components/InvestmentNotePage";
import { findInvestmentNote, getInvestmentNotes, loadInvestmentNote } from "#lib/invest/notes";
import { alternateLocale, getLocaleProtocol } from "#lib/locale";
import { isLocale, siteOrigins } from "#lib/site-routing";
import { articleMarkdownComponents } from "#markdown-components";
import type { Metadata } from "#start/metadata";
import { notFound } from "#start/navigation.server";
import type { PageProps } from "#start/page-props";

/** 정적 생성에 사용할 경로 매개변수를 반환함 */
/** 경로 매개변수에 맞는 페이지 메타데이터를 생성함 */
export async function generateMetadata({
  params,
}: PageProps<"/invest/[locale]/notes/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const metadata = findInvestmentNote(locale, slug);
  if (metadata === null) notFound();
  const protocol = getLocaleProtocol(locale);
  return {
    title: metadata.title,
    description: metadata.description,
    alternates: {
      canonical: metadata.href,
      languages: {
        ko: `/ko/notes/${slug}`,
        en: `/en/notes/${slug}`,
        "x-default": `/en/notes/${slug}`,
      },
      types: { "application/rss+xml": `/${locale}/rss.xml` },
    },
    openGraph: {
      type: "article",
      title: metadata.title,
      description: metadata.description,
      url: metadata.href,
      locale: protocol.openGraph,
      alternateLocale: [getLocaleProtocol(alternateLocale(locale)).openGraph],
      publishedTime: metadata.publishedAt,
      modifiedTime: metadata.updatedAt,
      authors: [siteOrigins.home],
      tags: [...metadata.tags],
      images: [{ url: metadata.image, alt: metadata.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: metadata.title,
      description: metadata.description,
      images: [metadata.image],
    },
  };
}

/** `NotePage` 페이지 UI를 렌더링함 */
export default async function NotePage({
  params,
}: PageProps<"/invest/[locale]/notes/[slug]">): Promise<React.JSX.Element> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const loaded = await loadInvestmentNote(locale, slug);
  if (loaded === null) notFound();
  return (
    <InvestmentNotePage
      locale={locale}
      note={loaded.metadata}
      related={getInvestmentNotes(locale)}
      toc={loaded.toc}
    >
      <loaded.Content components={articleMarkdownComponents} />
    </InvestmentNotePage>
  );
}
