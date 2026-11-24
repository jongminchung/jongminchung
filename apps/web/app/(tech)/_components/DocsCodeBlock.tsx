"use client";

import { cn } from "@jongminchung/ui/lib/utils";
import Check from "@mui/icons-material/Check";
import ContentCopy from "@mui/icons-material/ContentCopy";
import IconButton from "@mui/material/IconButton";
import { useEffect, useId, useRef, useState, type ComponentProps } from "react";

type CodeBlockProps = ComponentProps<"figure"> & {
  readonly allowCopy?: boolean | "true" | "false";
  readonly icon?: React.ReactNode;
  readonly keepBackground?: boolean;
  readonly viewportProps?: ComponentProps<"div">;
  readonly "data-line-numbers"?: boolean | string;
  readonly "data-line-numbers-start"?: number | string;
};

export function DocsCodeBlock({
  allowCopy = true,
  children,
  className,
  icon,
  keepBackground,
  title,
  viewportProps,
  ...props
}: CodeBlockProps) {
  const regionId = useId();
  const pre = useRef<HTMLPreElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">(
    "idle",
  );
  useEffect(
    () => () => {
      if (timer.current !== null) clearTimeout(timer.current);
    },
    [],
  );

  const copy = async () => {
    try {
      const source = pre.current?.cloneNode(true) as HTMLPreElement | undefined;
      source
        ?.querySelectorAll(".nd-copy-ignore")
        .forEach((node) => node.replaceWith("\n"));
      await navigator.clipboard.writeText(source?.textContent ?? "");
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
    if (timer.current !== null) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopyState("idle"), 2000);
  };

  const copyButton =
    allowCopy === false || allowCopy === "false" ? null : (
      <IconButton
        className="size-8 text-muted-foreground"
        onClick={() => void copy()}
        aria-live="polite"
      >
        {copyState === "copied" ? (
          <Check className="size-4" />
        ) : (
          <ContentCopy className="size-4" />
        )}
        <span className="sr-only">
          {copyState === "copied"
            ? "Copied Text"
            : copyState === "failed"
              ? "Could not copy text"
              : "Copy Text"}
        </span>
      </IconButton>
    );

  return (
    <figure
      {...props}
      data-docs-code-block="true"
      dir="ltr"
      className={cn(
        "shiki relative my-4 overflow-hidden rounded-xl border bg-card text-sm",
        keepBackground && "bg-(--shiki-light-bg) dark:bg-(--shiki-dark-bg)",
        className,
      )}
    >
      {title ? (
        <div className="flex min-h-10 items-center gap-2 border-b px-4 text-muted-foreground">
          {typeof icon === "string" ? (
            <span
              aria-hidden="true"
              className="[&_svg]:size-3.5"
              dangerouslySetInnerHTML={{ __html: icon }}
            />
          ) : (
            icon
          )}
          <figcaption className="min-w-0 flex-1 truncate">{title}</figcaption>
          {copyButton}
        </div>
      ) : copyButton ? (
        <div className="absolute top-1 right-1 z-10 rounded-md bg-card/90">
          {copyButton}
        </div>
      ) : null}
      <div
        /* oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Make horizontal code scrolling available to the keyboard. */
        tabIndex={0}
        role="region"
        aria-label={
          title
            ? `Code block: ${title} (${regionId})`
            : `Code block ${regionId}`
        }
        {...viewportProps}
        className={cn(
          "max-h-[600px] overflow-auto py-3.5 focus-visible:outline-2 focus-visible:-outline-offset-2",
          viewportProps?.className,
        )}
        style={{
          ...viewportProps?.style,
          ...(props["data-line-numbers"]
            ? {
                counterReset: `line ${Number(props["data-line-numbers-start"] ?? 1) - 1}`,
              }
            : {}),
          fontSize: "13px",
          letterSpacing: "0px",
          lineHeight: "1.6",
        }}
      >
        <pre ref={pre} className="m-0 w-max min-w-full px-4 font-mono">
          <>{children}</>
        </pre>
      </div>
    </figure>
  );
}
