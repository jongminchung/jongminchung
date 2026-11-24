# @jongminchung/ui

Shared Material UI theme, semantic CSS tokens, and Tailwind CSS entry point for the applications in this repository.

Use Material UI components directly in applications. The package exports `materialTheme` from `@jongminchung/ui/lib/material-theme` and `cn` from `@jongminchung/ui/lib/utils`.

The stylesheet entry point is `@jongminchung/ui/globals.css`. Register the consuming application's sources explicitly.

```css
@import "@jongminchung/ui/globals.css";
@import "./theme.css";

@source "../**/*.{ts,tsx}";
@source not "../**/*.{test,spec}.{ts,tsx}";
```

The layer order is `theme, base, mui, components, utilities`. Set `data-theme="dark"` on the document root to apply dark tokens in both MUI and Tailwind. Applications may override the semantic CSS variables in their own stylesheets.

`@jongminchung/ui/theme.css` exports the light and dark values. `@jongminchung/ui/tokens.css` exports the Tailwind mappings. `@jongminchung/ui/root.css` is a compatibility entry point for the same global styles.

For package and application checks, see [Contributing](../../CONTRIBUTING.md) and [the design system](../../DESIGN_SYSTEM.md).
