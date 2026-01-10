import { Platform } from "react-native";

// Accent blue used in the screenshot
const accentBlue = "#2F80FF";

export const Colors = {
  light: {
    // main text
    text: "#0F172A",

    // page background
    background: "#F6F8FC",

    // cards / sections
    surface: "#FFFFFF",
    surface2: "#F1F5F9",

    // primary accent (buttons, icons, selected state)
    tint: accentBlue,

    // secondary text / icons
    icon: "#64748B",
    muted: "#94A3B8",

    // borders / dividers
    divider: "rgba(15, 23, 42, 0.08)",
    border: "rgba(15, 23, 42, 0.10)",

    // tabs
    tabIconDefault: "#64748B",
    tabIconSelected: accentBlue,
  },

  dark: {
    // main text
    text: "#EAF0FF",

    // page background (deep navy)
    background: "#0B1622",

    // cards / sections (slightly lighter navy)
    surface: "#132433",
    surface2: "#0F1F2C",

    // primary accent (blue)
    tint: accentBlue,

    // secondary text / icons
    icon: "#8FA3B8",
    muted: "#6F869D",

    // borders / dividers (subtle)
    divider: "rgba(255, 255, 255, 0.08)",
    border: "rgba(255, 255, 255, 0.10)",

    // tabs
    tabIconDefault: "#8FA3B8",
    tabIconSelected: accentBlue,
  },
};

export const Fonts = Platform.select({
  ios: {
    sans: "system-ui",
    serif: "ui-serif",
    rounded: "ui-rounded",
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
