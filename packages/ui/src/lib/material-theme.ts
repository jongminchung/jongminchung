import { createTheme } from "@mui/material/styles";

export const materialTheme = createTheme({
  cssVariables: { nativeColor: true },
  palette: {
    primary: {
      main: "var(--primary)",
      contrastText: "var(--primary-foreground)",
    },
    background: { default: "var(--background)", paper: "var(--card)" },
    text: {
      primary: "var(--foreground)",
      secondary: "var(--muted-foreground)",
    },
    divider: "var(--border)",
    action: { hover: "var(--accent)", selected: "var(--secondary)" },
  },
  typography: {
    fontFamily: "var(--font-family-body)",
    button: { textTransform: "none", letterSpacing: "inherit" },
  },
  components: {
    MuiButtonBase: {
      defaultProps: { disableRipple: true },
      styleOverrides: {
        root: {
          "&.Mui-focusVisible": {
            outline: "2px solid var(--ring)",
            outlineOffset: 2,
          },
        },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { gap: 6, borderRadius: "var(--radius)", minWidth: 0 },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: { borderRadius: "var(--radius)", color: "inherit" },
      },
    },
    MuiSvgIcon: { defaultProps: { fontSize: "inherit" } },
    MuiPaper: {
      defaultProps: { elevation: 0 },
      styleOverrides: { rounded: { borderRadius: "var(--radius)" } },
    },
    MuiBackdrop: {
      styleOverrides: { root: { backgroundColor: "var(--overlay)" } },
    },
  },
});
