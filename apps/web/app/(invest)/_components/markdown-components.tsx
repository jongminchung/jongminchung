import type { ReactNode } from "react";
import { Image } from "#image";
import type { MarkdownComponents } from "#lib/markdown/types";

function ArticleFigure({
  src,
  alt,
  caption,
  width = 1536,
  height = 1024,
  eager = false,
}: {
  readonly src: string;
  readonly alt: string;
  readonly caption: string;
  readonly width?: number;
  readonly height?: number;
  readonly eager?: boolean;
}) {
  return (
    <figure className="my-10">
      <Image
        alt={alt}
        className="h-auto w-full border object-cover"
        height={height}
        loading={eager ? "eager" : "lazy"}
        sizes="(max-width: 600px) calc(100vw - 32px), (max-width: 824px) calc(100vw - 64px), 760px"
        src={src}
        width={width}
      />
      <figcaption className="mt-3 text-xs leading-5 text-muted-foreground">{caption}</figcaption>
    </figure>
  );
}

function KeyPoints({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="my-10 border-y py-6" aria-label={title}>
      <p className="m-0 font-mono text-[11px] font-semibold tracking-[.1em] text-primary uppercase">
        {title}
      </p>
      <ul className="mt-5 mb-0 grid list-none gap-4 p-0">{children}</ul>
    </section>
  );
}
function KeyPoint({ number, children }: { number: string; children: ReactNode }) {
  return (
    <li className="grid grid-cols-[28px_1fr] gap-3">
      <span className="font-mono text-xs text-primary">{number}</span>
      <span className="leading-[1.65]">{children}</span>
    </li>
  );
}

function VideoEmbed({ id, title }: { readonly id: string; readonly title: string }) {
  return (
    <figure className="my-10">
      <div className="aspect-video overflow-hidden border bg-black">
        <iframe
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="h-full w-full"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          src={`https://www.youtube-nocookie.com/embed/${id}`}
          title={title}
        />
      </div>
    </figure>
  );
}

export const investmentMarkdownComponents = {
  ArticleFigure,
  KeyPoint,
  KeyPoints,
  VideoEmbed,
} satisfies MarkdownComponents;
