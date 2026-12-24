import { Table, TableCell, TableHead } from "@jongminchung/ui/components/table";
import { cn } from "@jongminchung/ui/lib/utils";
import { isValidElement, type ComponentProps, type HTMLAttributes, type ReactNode } from "react";
import { classifyMarkdownCodeBlock } from "#lib/markdown-code";
import type { MarkdownComponents } from "#lib/markdown/types";
import { DocsCodeBlock } from "./DocsCodeBlock";
import { Callout, Card, Cards, Step, Steps } from "./DocsMarkdownPrimitives";
import { ExcalidrawAssetDiagram } from "./ExcalidrawAssetDiagram";
import { ExcalidrawDiagram } from "./ExcalidrawDiagram";
import { OverviewCards, OverviewCta, OverviewHero, QuickStart } from "./OverviewBlocks";

/* oxlint-disable jsx-a11y/no-noninteractive-tabindex -- Horizontal table scrollers need Safari keyboard access. */

interface CodeElementProps {
  readonly children?: ReactNode;
  readonly className?: string;
}

/** Blog와 Docs에서 사용하는 코드 블록을 렌더링함 */
function SharedMarkdownPre({ ref: _ref, children, ...props }: ComponentProps<"pre">) {
  if (isValidElement<CodeElementProps>(children)) {
    const block = classifyMarkdownCodeBlock(children.props.className, children.props.children);
    if (block.kind === "excalidraw") {
      return <ExcalidrawDiagram source={block.source} />;
    }
  }
  return <DocsCodeBlock {...props}>{children}</DocsCodeBlock>;
}

function DocsMarkdownHeading2({ children, className, ...props }: ComponentProps<"h2">) {
  return (
    <h2
      {...props}
      className={cn(
        "mt-7 mb-2 scroll-mt-20 text-[20px] leading-[26px] font-semibold tracking-[-.01em]",
        className,
      )}
    >
      {children}
    </h2>
  );
}

function DocsMarkdownHeading3({ children, className, ...props }: ComponentProps<"h3">) {
  return (
    <h3
      {...props}
      className={cn(
        "mt-7 mb-2 scroll-mt-20 text-[18px] leading-6 font-semibold tracking-[-.01em]",
        className,
      )}
    >
      {children}
    </h3>
  );
}

function SharedMarkdownParagraph({ className, ...props }: ComponentProps<"p">) {
  return <p {...props} className={cn("mt-0 mb-4", className)} />;
}

function SharedMarkdownUnorderedList({ className, ...props }: ComponentProps<"ul">) {
  return (
    <ul
      {...props}
      className={cn(
        "mt-0 mb-6 list-disc pl-[26px] [&:lang(en)>li]:leading-[1.6] [&:lang(ko)>li]:leading-7 [&:lang(ko)>li+li]:mt-2 [&>li]:my-0 [&>li]:pl-1.5 [&>li]:marker:text-border",
        className,
      )}
    />
  );
}

function SharedMarkdownOrderedList({ className, ...props }: ComponentProps<"ol">) {
  return (
    <ol
      {...props}
      className={cn(
        "mt-0 mb-6 list-decimal pl-[26px] [&:lang(en)>li]:leading-[1.6] [&:lang(ko)>li]:leading-7 [&:lang(ko)>li+li]:mt-2 [&>li]:my-0 [&>li]:pl-1.5 [&>li]:marker:text-muted-foreground",
        className,
      )}
    />
  );
}

function SharedMarkdownBlockquote({ className, ...props }: ComponentProps<"blockquote">) {
  return (
    <blockquote
      {...props}
      className={cn(
        "my-7 border-l-4 border-input bg-transparent py-0 pl-4 text-foreground [&>p:last-child]:mb-0",
        className,
      )}
    />
  );
}

function DocsMarkdownBlockquote({ className, ...props }: ComponentProps<"blockquote">) {
  return <SharedMarkdownBlockquote {...props} className={cn("my-[1.6em]", className)} />;
}

export function SharedMarkdownTable({ className, ...props }: ComponentProps<"table">) {
  return (
    <Table
      {...props}
      containerProps={{
        className: "my-6 max-w-full overscroll-x-contain",
        tabIndex: 0,
        "data-docs-table-scroll": "true",
      }}
      className={cn(
        "min-w-[560px] border-collapse max-[680px]:text-[13px] [&_td:first-child]:whitespace-nowrap",
        className,
      )}
    />
  );
}

function SharedMarkdownDataCell({ className, ...props }: ComponentProps<"td">) {
  return (
    <TableCell
      {...props}
      className={cn("border px-3 py-2.5 text-left align-baseline whitespace-normal", className)}
    />
  );
}

function SharedMarkdownHeaderCell({ className, ...props }: ComponentProps<"th">) {
  return (
    <TableHead
      {...props}
      className={cn("h-auto border bg-muted px-3 py-2.5 align-baseline font-semibold", className)}
    />
  );
}

function SharedMarkdownDiv({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div {...props} className={cn("my-4", className)} />;
}

export const sharedMarkdownContentComponents = {
  blockquote: SharedMarkdownBlockquote,
  div: SharedMarkdownDiv,
  ol: SharedMarkdownOrderedList,
  p: SharedMarkdownParagraph,
  pre: SharedMarkdownPre,
  table: SharedMarkdownTable,
  td: SharedMarkdownDataCell,
  th: SharedMarkdownHeaderCell,
  ul: SharedMarkdownUnorderedList,
  Callout,
  Card,
  Cards,
  ExcalidrawDiagram,
  ExcalidrawAssetDiagram,
  OverviewCards,
  OverviewCta,
  OverviewHero,
  QuickStart,
  Step,
  Steps,
} satisfies MarkdownComponents;

/** 빠른 탐색과 절차 확인을 위한 Docs 본문 typography를 제공함 */
export const docsMarkdownTypographyComponents = {
  blockquote: DocsMarkdownBlockquote,
  h2: DocsMarkdownHeading2,
  h3: DocsMarkdownHeading3,
} satisfies MarkdownComponents;
