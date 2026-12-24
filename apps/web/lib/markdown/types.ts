import type { ComponentType, ReactNode } from "react";
export type MarkdownComponents = Record<string, ComponentType<never> | string>;
export type MarkdownContent = (props: { components: MarkdownComponents }) => ReactNode;
