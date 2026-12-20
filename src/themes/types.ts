export type ThemeId =
  | "ember-orange"
  | "ocean-blue"
  | "grove-green"
  | "velvet-lilac"
  | "studio-rose"
  | "copper-slate";

export type AppearanceMode = "light" | "dark";

export interface ThemeTokens {
  primary: string;
  primaryHover: string;
  primaryActive: string;
  primaryForeground: string;
  accent: string;
  accentForeground: string;
  accentSoft: string;
  accentBorder: string;
  background: string;
  foreground: string;
  card: string;
  cardForeground: string;
  popover: string;
  popoverForeground: string;
  sidebar: string;
  sidebarForeground: string;
  sidebarMuted: string;
  sidebarHover: string;
  sidebarBorder: string;
  sidebarActive: string;
  sidebarActiveForeground: string;
  muted: string;
  mutedForeground: string;
  subtleText: string;
  border: string;
  input: string;
  ring: string;
  success: string;
  successSoft: string;
  successBorder: string;
  successForeground: string;
  warning: string;
  warningSoft: string;
  warningBorder: string;
  warningForeground: string;
  destructive: string;
  destructiveSoft: string;
  destructiveBorder: string;
  destructiveForeground: string;
  chart1: string;
  chart2: string;
  chart3: string;
  chart4: string;
  chart5: string;
}

export interface ThemeDefinition {
  id: ThemeId;
  name: string;
  description: string;
  swatches: [string, string, string];
  light: ThemeTokens;
  dark: ThemeTokens;
}

export interface UserThemePreference {
  themeId: ThemeId;
  mode: AppearanceMode;
  updatedAt: string;
}
