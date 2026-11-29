# @jongminchung/ui

Shared shadcn/ui components built on Base UI, semantic CSS tokens, and a Tailwind CSS v4 entry point.

Import components from public subpaths such as `@jongminchung/ui/components/button`. Import `cn` from `@jongminchung/ui/lib/utils`. Components use the `base-nova` style and Lucide icons.

The stylesheet entry point is `@jongminchung/ui/globals.css`. Register the consuming application's sources explicitly.

```css
@import "@jongminchung/ui/globals.css";
@import "./theme.css";

@source "../**/*.{ts,tsx}";
@source not "../**/*.{test,spec}.{ts,tsx}";
```

Set `data-theme="dark"` on the document root to apply dark tokens to Tailwind utilities and components. Applications may override the semantic CSS variables in their own stylesheets.

`@jongminchung/ui/theme.css` exports the light and dark values. `@jongminchung/ui/tokens.css` exports the Tailwind mappings. `@jongminchung/ui/root.css` is a compatibility entry point for the same global styles.

For package and application checks, see [Contributing](../../CONTRIBUTING.md) and [the design system](../../DESIGN_SYSTEM.md).
