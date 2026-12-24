---
documentKind: tutorial
title: "Build a Maintainable Tailwind and shadcn/ui Feature"
description: "Follow a guided exercise to build a status panel with existing primitives and semantic tokens."
publishedAt: "2026-08-27"
updatedAt: "2026-08-27"
verifiedAt: "2026-08-27"
tags: [frontend, tailwindcss, shadcn, design-system, maintainability]
status: stable
publicationStatus: published
sourceUrl: https://news.hada.io/topic?id=32073
---

:::callout{title="Learning outcome" type="success"}

  You will compose the existing `Card` and `Button` so that theme changes and
  product-copy changes have different homes.

:::


This tutorial assumes you are creating a read-only status panel in the `jongminchung` repository. The learning goal is to experience ownership boundaries, not to implement a full product workflow.

## Prerequisites

- Work from the repository root.
- Read `apps/web/components.json` and `DESIGN_SYSTEM.md` first.
- Use the existing `Card` and `Button` instead of installing a registry component.
- Keep the example as a Server Component.

::::steps

:::step

  ### Inspect the current component API

  Read the real exports and variants from source.

  ```bash
  rg -n "export.*Card|buttonVariants" packages/ui/src/components
  vp exec shadcn info --json -c apps/web
  ```

  This prevents a remembered API from creating an unnecessary wrapper or a variant that does not exist.

:::


:::step

### Create a product composition in the app

Let `apps/web` own copy and product state while shared primitives retain reusable appearance and accessibility.

```tsx
import { buttonVariants } from "@jongminchung/ui/components/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@jongminchung/ui/components/card";
import Link from "next/link";
import type { ComponentProps } from "react";

export function DocumentationHealthPanel({
  className,
  ...props
}: ComponentProps<typeof Card>) {
  return (
    <Card {...props} className={className}>
      <CardHeader>
        <CardTitle>Documentation contracts are current</CardTitle>
        <CardDescription>
          Locale pairs and internal links passed the latest build.
        </CardDescription>
      </CardHeader>
      <CardFooter>
        <Link
          className={buttonVariants({ variant: "outline", size: "sm" })}
          href="/en/series"
        >
          Browse series
        </Link>
      </CardFooter>
    </Card>
  );
}
```

The composition owns product copy while `CardHeader` and `CardFooter` own internal spacing. The primitive owns button focus, size, and colors.

:::


:::step

### Express visual meaning with semantic tokens

Use `text-muted-foreground` for supporting text and the existing button variant for the action. Do not add `text-gray-500`, `bg-white dark:bg-*`, or `text-white`.

If a new color seems necessary, first test whether an existing role expresses the meaning. Add a new role only when it recurs across the product, together with light and dark providers, a foreground pair, an adapter, and a contract test.

:::


:::step

### Let the page decide placement only

At the call site, set external width and grid placement.

```tsx
<DocumentationHealthPanel className="max-w-xl lg:col-span-2" />
```

If the component accepts `className`, keep consumer overrides away from internal colors, padding, typography, and interaction states.

:::


:::step

### Run the nearest verification

```bash
vp fmt --check
vp run @jongminchung/web#typecheck
vp run @jongminchung/web#test
vp run @jongminchung/web#build
```

Review light and dark modes at mobile and wide viewports when visuals change. If you edited a shared primitive, expand verification to the UI package and its other consumers.

:::


::::

::simulation{type="flow" steps="Token|Primitive|Composition|Page"}

## Confirm the result

- Product copy and workflow remain in `apps/web`.
- The shared primitive has no product-named variant.
- No raw palette or dynamic class fragment was added.
- Styling alone did not add `"use client"`.
- Formatting, types, focused tests, and the build pass.

:::callout{title="Next lesson" type="info"}

  If an existing screen already contains scattered overrides and raw colors,
  continue with [the audit guide](/en/docs/fe/how-to-audit-tailwind-shadcn).

:::
