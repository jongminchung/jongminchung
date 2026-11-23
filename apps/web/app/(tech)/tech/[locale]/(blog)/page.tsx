import { isLocale } from "#lib/content-model";
import { getLocalizedDocuments } from "#lib/documents";
import { alternateLocale } from "#lib/locale";
import { blogIndexMetadata } from "#lib/tech/metadata";
import { notFound } from "#start/navigation.server";
import type { PageProps } from "#start/page-props";
import { BlogIndex } from "#tech-components/BlogIndex";
import { DocsShell } from "#tech-components/DocsShell";

/** Blog index 메타데이터를 생성함 */
export async function generateMetadata({
  params,
}: PageProps<"/tech/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return blogIndexMetadata(locale);
}

/** 독립 Blog index를 렌더링함 */
export default async function BlogPage({
  params,
  searchParams,
}: PageProps<"/tech/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const alternate = alternateLocale(locale);
  return (
    <DocsShell alternateHref={`/${alternate}`} locale={locale}>
      <BlogIndex
        documents={await getLocalizedDocuments(locale)}
        locale={locale}
        searchParams={await searchParams}
      />
    </DocsShell>
  );
}
