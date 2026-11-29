"use client";

import { Button } from "@jongminchung/ui/components/button";
import type { ThemeMode } from "#lib/theme";
import { DarkThemeIcon, LightThemeIcon, SystemThemeIcon } from "./ThemeIcons";
import { useTheme } from "./ThemeProvider";

const nextMode: Readonly<Record<ThemeMode, ThemeMode>> = {
  system: "light",
  light: "dark",
  dark: "system",
};

const modeIcon = {
  system: SystemThemeIcon,
  light: LightThemeIcon,
  dark: DarkThemeIcon,
};

/** `ThemeControl` UI 컴포넌트를 렌더링함 */
export function ThemeControl({
  labelTemplate,
}: {
  readonly labelTemplate: string;
}) {
  const { mode, setMode } = useTheme();
  const ModeIcon = modeIcon[mode];
  const label = labelTemplate.replace("{mode}", mode);
  return (
    <Button
      aria-label={label}
      className="size-11"
      onClick={() => setMode(nextMode[mode])}
      type="button"
      variant="ghost"
      size="icon"
    >
      <ModeIcon aria-hidden="true" />
    </Button>
  );
}
