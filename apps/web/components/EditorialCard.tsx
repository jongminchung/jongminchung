import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@jongminchung/ui/components/card";
import type { ReactNode } from "react";
import type { EditorialItem } from "#lib/editorial";
import { EditorialGraphic } from "./EditorialGraphic";
import { EditorialImage } from "./EditorialImage";
import { IntentLink } from "./IntentLink";

export interface EditorialCardProps {
  readonly item: EditorialItem;
  readonly eager?: boolean;
}

/** 카드 사이에서 동일한 이미지 로딩 계약만 공유함. */
export function EditorialCardMedia({
  item,
  eager = false,
  fallback,
}: EditorialCardProps & { readonly fallback?: ReactNode }): React.JSX.Element {
  return item.image === undefined ? (
    <>{fallback ?? <EditorialGraphic seed={item.mediaSeed} />}</>
  ) : (
    <EditorialImage
      alt={item.image.alt}
      className="aspect-[1.6] w-full border-b object-cover"
      data-editorial-image="true"
      eager={eager}
      height={1000}
      sizes="(max-width: 560px) calc(100vw - 32px), (max-width: 840px) calc((100vw - 68px) / 2), 373px"
      src={item.image.src}
      width={1600}
    />
  );
}

export function EditorialCardMetadata({
  item,
}: Pick<EditorialCardProps, "item">): React.JSX.Element {
  return (
    <span className="flex flex-wrap items-center gap-2 font-mono text-metadata tracking-metadata text-muted-foreground uppercase">
      <span>{item.kind}</span>
      <span aria-hidden="true">·</span>
      <time dateTime={item.publishedAt}>{item.publishedAt}</time>
    </span>
  );
}

/** 기본 editorial 카드의 type·date·title·summary 읽기 순서를 유지함. */
export function EditorialCard({
  item,
  eager = false,
}: EditorialCardProps): React.JSX.Element {
  return (
    <IntentLink
      className="group block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      href={item.href}
    >
      <Card className="h-full gap-0 border p-0 ring-0 transition-[border-color,background-color] group-hover:border-input group-hover:bg-muted/35">
        <EditorialCardMedia item={item} eager={eager} />
        <CardHeader className="gap-3 p-5 pb-0">
          <EditorialCardMetadata item={item} />
          <CardTitle className="text-[20px] leading-[1.18] tracking-[-.025em]">
            {item.title}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-5 pt-3">
          <CardDescription>{item.description}</CardDescription>
        </CardContent>
      </Card>
    </IntentLink>
  );
}
