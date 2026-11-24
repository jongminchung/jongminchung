"use client";

import Paper from "@mui/material/Paper";
import Popper from "@mui/material/Popper";
import {
  type ComponentProps,
  useEffect,
  useEffectEvent,
  useId,
  useRef,
  useState,
} from "react";
import {
  createFootnotePreviewHtml,
  footnotePreviewLabel,
} from "#lib/footnote-preview";

export function FootnoteReference({
  href = "",
  id,
  children,
  onBlur,
  onClick,
  onFocus,
  onKeyDown,
  onPointerEnter,
  onPointerLeave,
  ref,
  ...props
}: ComponentProps<"a">) {
  const generatedId = useId();
  const triggerId = id ?? generatedId;
  const previewId = `${generatedId}-preview`;
  const trigger = useRef<HTMLAnchorElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [preview, setPreview] = useState<{
    html: string;
    label: string;
  } | null>(null);
  const clearTimer = () => {
    if (timer.current !== null) clearTimeout(timer.current);
  };
  const close = () => {
    clearTimer();
    setPreview(null);
  };
  const show = () => {
    clearTimer();
    const html = createFootnotePreviewHtml(href);
    if (html !== null)
      setPreview({
        html,
        label: footnotePreviewLabel(document.documentElement.lang),
      });
  };
  const delayClose = () => {
    clearTimer();
    timer.current = setTimeout(() => {
      if (!previewRef.current?.contains(document.activeElement)) close();
    }, 150);
  };

  const restoreFocusedPreview = useEffectEvent(() => {
    const element = trigger.current;
    if (
      element &&
      element === document.activeElement &&
      element.matches(":focus-visible")
    )
      show();
  });
  useEffect(() => {
    // Preserve keyboard focus established before the client JavaScript loaded.
    // oxlint-disable-next-line react/set-state-in-effect -- Synchronize DOM focus established before React hydrated.
    restoreFocusedPreview();
    return clearTimer;
  }, []);

  useEffect(() => {
    if (!preview) return;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      if (previewRef.current?.contains(document.activeElement))
        trigger.current?.focus();
      close();
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [preview]);

  return (
    <>
      <a
        {...props}
        ref={(element) => {
          trigger.current = element;
          if (typeof ref === "function") return ref(element);
          if (ref) ref.current = element;
        }}
        href={href}
        id={triggerId}
        aria-details={preview ? previewId : undefined}
        onPointerEnter={(event) => {
          onPointerEnter?.(event);
          if (event.pointerType !== "mouse" || event.defaultPrevented) return;
          clearTimer();
          timer.current = setTimeout(show, 150);
        }}
        onPointerLeave={(event) => {
          onPointerLeave?.(event);
          if (!event.currentTarget.matches(":focus-visible")) delayClose();
        }}
        onFocus={(event) => {
          onFocus?.(event);
          if (event.currentTarget.matches(":focus-visible")) show();
        }}
        onBlur={(event) => {
          onBlur?.(event);
          delayClose();
        }}
        onClick={(event) => {
          onClick?.(event);
          close();
        }}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          if (event.defaultPrevented || event.key !== "Tab" || event.shiftKey)
            return;
          const link =
            previewRef.current?.querySelector<HTMLAnchorElement>("a[href]");
          if (!link) return;
          event.preventDefault();
          link.focus();
        }}
      >
        {children}
      </a>
      <Popper
        anchorEl={preview ? () => trigger.current! : null}
        open={preview !== null}
        placement="top"
        className="z-50"
        modifiers={[{ name: "offset", options: { offset: [0, 8] } }]}
      >
        <Paper
          ref={previewRef}
          id={previewId}
          aria-label={preview?.label}
          className="max-w-[min(24rem,calc(100vw-2rem))] rounded-md border bg-popover p-3 text-sm leading-relaxed text-popover-foreground shadow-lg [&_a]:font-medium [&_a]:text-inherit [&_a]:underline [&_a]:underline-offset-2 [&_code]:rounded-sm [&_code]:bg-muted [&_code]:px-1 [&_p]:m-0"
          data-footnote-preview="true"
          dangerouslySetInnerHTML={{ __html: preview?.html ?? "" }}
          onPointerEnter={clearTimer}
          onPointerLeave={delayClose}
          onBlur={delayClose}
          role="region"
        />
      </Popper>
    </>
  );
}
