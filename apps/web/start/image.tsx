import type { ComponentProps } from "react";

export type ImageProps = ComponentProps<"img"> & { readonly alt: string };

export function Image({ alt, ...props }: ImageProps) {
  return <img {...props} alt={alt} />;
}
