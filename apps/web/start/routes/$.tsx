import { TooltipProvider } from "@jongminchung/ui/components/tooltip";
import { createFileRoute } from "@tanstack/react-router";
import { IntlProvider } from "use-intl";
import { StructuredData } from "#components/StructuredData";
import { messagesFor } from "#lib/i18n-messages";
import { siteOrigins } from "#lib/site-routing";
import { createWebsiteStructuredData } from "#lib/structured-data";
import { getTechMessages } from "#lib/tech/copy";
import { getPage } from "../load-page";
import home from "../../app/(home)/home.css?url";
import investCode from "../../app/(invest)/invest-code.css?url";
import invest from "../../app/(invest)/invest.css?url";
import docs from "../../app/(tech)/tech-docs.css?url";
import article from "../../app/(tech)/tech-document.css?url";
import showcase from "../../app/(tech)/tech-showcase.css?url";
import tech from "../../app/(tech)/tech.css?url";

const siteStyles = { home, invest, tech };
const pageStyles = { docs, article, investCode, showcase };

export const Route = createFileRoute("/$")({
  validateSearch: (search: Record<string, unknown>) => search,
  loaderDeps: ({ search }) => search,
  loader: ({ location }) =>
    getPage({
      data: { pathname: location.pathname, search: location.searchStr },
    }),
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const { site, style, head } = loaderData;
    return {
      meta: head.meta,
      links: [
        ...head.links,
        { rel: "stylesheet", href: siteStyles[site] },
        ...(style ? [{ rel: "stylesheet", href: pageStyles[style] }] : []),
      ],
    };
  },
  component: SitePage,
});

function SitePage() {
  const { site, locale, systemPage, content } = Route.useLoaderData();
  if (site !== "tech") return <TooltipProvider>{content}</TooltipProvider>;
  if (systemPage) return content;
  return (
    <IntlProvider locale={locale} timeZone="UTC" messages={messagesFor(locale)}>
      <StructuredData
        value={createWebsiteStructuredData({
          origin: siteOrigins.tech,
          name: "Engineering Notes",
          description: getTechMessages(locale).metadata.siteDescription,
          locale,
        })}
      />
      {content}
    </IntlProvider>
  );
}
