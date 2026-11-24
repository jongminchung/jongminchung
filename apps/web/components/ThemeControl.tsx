"use client";

import IconButton from "@mui/material/IconButton";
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
    <IconButton
      aria-label={label}
      title={label}
      className="size-11 gap-2 p-0 text-sm"
      onClick={() => setMode(nextMode[mode])}
      type="button"
    >
      <ModeIcon aria-hidden="true" className="size-4" />
    </IconButton>
  );
}
