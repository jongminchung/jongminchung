import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
  useMatches,
} from "@tanstack/react-router";
import { NotFoundPage } from "#components/NotFoundPage";
import { ThemeProvider } from "#components/ThemeProvider";
import { themeStorageKeys } from "#lib/theme";
import { localeFontClassName, pretendardStylesheetHref } from "../../app/fonts";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
    ],
    links: [
      { rel: "icon", href: "/icon.svg" },
      { rel: "stylesheet", href: pretendardStylesheetHref },
    ],
  }),
  component: Outlet,
  shellComponent: Document,
  notFoundComponent: () => <NotFoundPage locale="en" />,
});

function Document({ children }: { children: React.ReactNode }) {
  const page = useMatches({
    select: (matches) =>
      matches.find((match) => match.routeId === "/$")?.loaderData,
  });
  const site = page?.site ?? "tech";
  const locale = page?.locale ?? "en";
  return (
    <html
      lang={locale}
      className={localeFontClassName(locale)}
      data-site={site}
      data-theme="light"
      suppressHydrationWarning
    >
      <head>
        {/* SSR에서 라우트 스타일시트와 MUI 스타일보다 레이어 순서를 먼저 선언함. */}
        <style>{"@layer theme, base, mui, components, utilities;"}</style>
        <HeadContent />
      </head>
      <body>
        <ThemeProvider storageKey={themeStorageKeys[site]}>
          {children}
        </ThemeProvider>
        <Scripts />
      </body>
    </html>
  );
}
