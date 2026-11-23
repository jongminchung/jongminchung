"use client";

import { FrameworkProvider } from "fumadocs-core/framework";
import { DocsLayout, type DocsLayoutProps } from "fumadocs-ui/layouts/docs";
import { Container } from "fumadocs-ui/layouts/docs/slots/container";
import { RootProvider } from "fumadocs-ui/provider/base";
import { Children, type ComponentProps, type ReactNode } from "react";
import { useParams, usePathname, useRouter } from "#navigation";

function DocsContainer({ children, ...props }: ComponentProps<"div">) {
  // Fumadocs 16.18 places its skip link first, outside the page landmarks.
  const [skipLink, ...content] = Children.toArray(children);
  return (
    <Container {...props}>
      <nav aria-label="Skip links" className="contents">
        {skipLink}
      </nav>
      {content}
    </Container>
  );
}

export function TechDocsLayout(props: DocsLayoutProps) {
  return (
    <DocsLayout
      {...props}
      slots={{ ...props.slots, container: DocsContainer }}
    />
  );
}

/** Fumadocs 탐색 상태가 공개 URL을 기준으로 동작하도록 framework adapter를 제공함 */
export function TechFumadocsProvider({
  children,
}: {
  readonly children: ReactNode;
}) {
  "use no memo";
  // Fumadocs는 Hook 함수를 adapter prop으로 받으므로 이 연결부는 자동 최적화에서 제외함.
  return (
    <FrameworkProvider
      useParams={useParams}
      usePathname={usePathname}
      useRouter={useRouter}
    >
      <RootProvider search={{ enabled: false }} theme={{ enabled: false }}>
        {children}
      </RootProvider>
    </FrameworkProvider>
  );
}
