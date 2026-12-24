import { cn } from "@jongminchung/ui/lib/utils";
import type { ComponentProps } from "react";
import { FootnoteReference } from "#components/FootnoteReference";
import { Highlight, MarkdownAlert } from "#components/ReadingAnnotations";
import {
  Details,
  Summary,
  Glossary,
  Term,
  Definition,
  CodeNotes,
  CodeExample,
  CodeNote,
  Comparison,
  ComparisonItem,
  ExpectedResult,
} from "#components/ReadingBlocks";
import { Simulation } from "#components/Simulation";
import { investmentMarkdownComponents } from "#invest-components/markdown-components";
import type { MarkdownComponents } from "#lib/markdown/types";
import { Link } from "#navigation";
import {
  docsMarkdownTypographyComponents,
  sharedMarkdownContentComponents,
} from "#tech-components/markdown-components";
import * as architecture from "#tech-components/PlatformArchitectureVisuals";

function MarkdownLink({
  href = "",
  children,
  onClick,
  onMouseEnter,
  onTouchStart,
  ...props
}: ComponentProps<"a">) {
  if ("data-footnote-ref" in props) {
    return (
      <FootnoteReference
        {...props}
        href={href}
        onClick={onClick}
        onMouseEnter={onMouseEnter}
        onTouchStart={onTouchStart}
      >
        {children}
      </FootnoteReference>
    );
  }

  const isExternal = href.startsWith("http://") || href.startsWith("https://");
  return (
    <Link
      {...props}
      {...(onClick === undefined ? {} : { onClick })}
      {...(onMouseEnter === undefined ? {} : { onMouseEnter })}
      {...(onTouchStart === undefined ? {} : { onTouchStart })}
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noreferrer" : undefined}
    >
      {children}
    </Link>
  );
}

function ArticleMarkdownHeading2({ children, className, ...props }: ComponentProps<"h2">) {
  return (
    <h2
      {...props}
      className={cn(
        "mt-[52px] mb-[26px] scroll-mt-20 text-[26px] leading-[1.5] font-semibold tracking-[-.023em]",
        className,
      )}
    >
      {children}
    </h2>
  );
}

function ArticleMarkdownHeading3({ children, className, ...props }: ComponentProps<"h3">) {
  return (
    <h3
      {...props}
      className={cn(
        "mt-10 mb-3 scroll-mt-20 text-[20px] leading-[1.4] font-semibold tracking-[-.01em]",
        className,
      )}
    >
      {children}
    </h3>
  );
}

/** 모든 콘텐츠 유형이 공유하는 링크·코드·표·목록 semantics를 제공함 */
export const sharedMarkdownComponents = {
  ...architecture,
  Simulation,
  a: MarkdownLink,
  Details,
  Summary,
  Glossary,
  Term,
  Definition,
  CodeNotes,
  CodeExample,
  CodeNote,
  Comparison,
  ComparisonItem,
  ExpectedResult,
  Highlight,
  MarkdownAlert,
  ...sharedMarkdownContentComponents,
  ...investmentMarkdownComponents,
} satisfies MarkdownComponents;

/** 빠른 탐색과 실행을 위한 Docs Markdown 구성을 제공함 */
export const docsMarkdownComponents = {
  ...sharedMarkdownComponents,
  ...docsMarkdownTypographyComponents,
} satisfies MarkdownComponents;

/** Tech Blog와 Invest Note의 장문 읽기 리듬을 제공함 */
export const articleMarkdownComponents = {
  ...sharedMarkdownComponents,
  h2: ArticleMarkdownHeading2,
  h3: ArticleMarkdownHeading3,
} satisfies MarkdownComponents;

/** `useMarkdownComponents` 훅 상태와 제어 함수를 제공함 */
export function useMarkdownComponents(): MarkdownComponents {
  return docsMarkdownComponents;
}
