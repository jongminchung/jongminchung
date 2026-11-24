import { expect, it } from "vite-plus/test";
import { materialTheme } from "./lib/material-theme";

it("binds MUI to the shared light and dark CSS tokens", () => {
  expect(materialTheme.palette.primary.main).toBe("var(--primary)");
  expect(materialTheme.palette.background.paper).toBe("var(--card)");
  expect(materialTheme.palette.text.primary).toBe("var(--foreground)");
  expect(materialTheme.typography.fontFamily).toBe("var(--font-family-body)");
});
