import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@jongminchung/ui/components/table";
import type { MDXComponents } from "mdx/types";
import Image from "#image";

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
      <figcaption className="mt-3 text-xs leading-5 text-muted-foreground">
        {caption}
      </figcaption>
    </figure>
  );
}

function KeyPoints({
  title,
  items,
}: {
  readonly title: string;
  readonly items: readonly string[];
}) {
  return (
    <section className="my-10 border-y py-6" aria-label={title}>
      <p className="m-0 font-mono text-[11px] font-semibold tracking-[.1em] text-primary uppercase">
        {title}
      </p>
      <ul className="mt-5 mb-0 grid list-none gap-4 p-0">
        {items.map((item, index) => (
          <li className="grid grid-cols-[28px_1fr] gap-3" key={item}>
            <span className="font-mono text-xs text-primary">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="leading-[1.65]">{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ComparisonTable({
  caption,
  headers,
  rows,
  note,
}: {
  readonly caption: string;
  readonly headers: readonly string[];
  readonly rows: readonly (readonly string[])[];
  readonly note?: string;
}) {
  return (
    <figure className="my-8">
      <Table
        className="min-w-[620px] caption-top border-collapse text-left"
        containerProps={{ className: "border" }}
      >
        <TableCaption className="mt-0 border-b bg-muted/45 px-4 py-3 text-left font-medium">
          {caption}
        </TableCaption>
        <TableHeader>
          <TableRow className="border-b">
            {headers.map((header) => (
              <TableHead
                className="h-auto px-4 py-3 font-mono text-[11px] font-semibold tracking-[.04em] text-muted-foreground uppercase"
                key={header}
                scope="col"
              >
                {header}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow className="border-b last:border-0" key={row.join(":")}>
              {row.map((cell, index) => (
                <TableCell
                  className="px-4 py-3 align-top whitespace-normal first:font-medium"
                  key={`${String(index)}:${cell}`}
                >
                  {cell}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {note === undefined ? null : (
        <figcaption className="mt-3 text-xs leading-5 text-muted-foreground">
          {note}
        </figcaption>
      )}
    </figure>
  );
}

function VideoEmbed({
  id,
  title,
}: {
  readonly id: string;
  readonly title: string;
}) {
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

export const investmentMdxComponents = {
  ArticleFigure,
  ComparisonTable,
  KeyPoints,
  VideoEmbed,
} satisfies MDXComponents;
