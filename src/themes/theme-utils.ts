import { DEFAULT_APPEARANCE_MODE, DEFAULT_THEME_ID, THEME_MAP, THEMES } from "./theme-config";
import type { AppearanceMode, ThemeId, ThemeTokens } from "./types";

export function tokensToCssVariables(tokens: ThemeTokens): Record<string, string> {
  return {
    "--primary": tokens.primary,
    "--primary-hover": tokens.primaryHover,
    "--primary-active": tokens.primaryActive,
    "--primary-foreground": tokens.primaryForeground,
    "--accent": tokens.accent,
    "--accent-foreground": tokens.accentForeground,
    "--accent-soft": tokens.accentSoft,
    "--accent-border": tokens.accentBorder,
    "--background": tokens.background,
    "--foreground": tokens.foreground,
    "--card": tokens.card,
    "--card-foreground": tokens.cardForeground,
    "--popover": tokens.popover,
    "--popover-foreground": tokens.popoverForeground,
    "--sidebar": tokens.sidebar,
    "--sidebar-foreground": tokens.sidebarForeground,
    "--sidebar-muted": tokens.sidebarMuted,
    "--sidebar-hover": tokens.sidebarHover,
    "--sidebar-border": tokens.sidebarBorder,
    "--sidebar-active": tokens.sidebarActive,
    "--sidebar-active-foreground": tokens.sidebarActiveForeground,
    "--muted": tokens.muted,
    "--muted-foreground": tokens.mutedForeground,
    "--subtle-text": tokens.subtleText,
    "--border": tokens.border,
    "--input": tokens.input,
    "--ring": tokens.ring,
    "--success": tokens.success,
    "--success-soft": tokens.successSoft,
    "--success-border": tokens.successBorder,
    "--success-foreground": tokens.successForeground,
    "--warning": tokens.warning,
    "--warning-soft": tokens.warningSoft,
    "--warning-border": tokens.warningBorder,
    "--warning-foreground": tokens.warningForeground,
    "--destructive": tokens.destructive,
    "--destructive-soft": tokens.destructiveSoft,
    "--destructive-border": tokens.destructiveBorder,
    "--destructive-foreground": tokens.destructiveForeground,
    "--chart-1": tokens.chart1,
    "--chart-2": tokens.chart2,
    "--chart-3": tokens.chart3,
    "--chart-4": tokens.chart4,
    "--chart-5": tokens.chart5,
  };
}

export function getThemeTokens(themeId: ThemeId, mode: AppearanceMode): ThemeTokens {
  const def = THEME_MAP[themeId] ?? THEME_MAP[DEFAULT_THEME_ID];
  return mode === "dark" ? def.dark : def.light;
}

export function applyThemeToDocument(themeId: ThemeId, mode: AppearanceMode): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  const tokens = getThemeTokens(themeId, mode);
  const vars = tokensToCssVariables(tokens);
  for (const [key, val] of Object.entries(vars)) {
    root.style.setProperty(key, val);
  }
  root.setAttribute("data-theme", themeId);
  root.setAttribute("data-mode", mode);
  root.classList.toggle("dark", mode === "dark");
  root.style.colorScheme = mode;
}

/**
 * Generates a static stylesheet with all 16 themes × 2 modes
 * so even before hydration (with the early inline script setting
 * data-theme and data-mode), zero flash of wrong theme can occur.
 */
export function buildAllThemesCss(): string {
  const blocks: string[] = [];
  for (const theme of THEMES) {
    for (const mode of ["light", "dark"] as const) {
      const vars = tokensToCssVariables(theme[mode]);
      const decls = Object.entries(vars)
        .map(([k, v]) => `  ${k}: ${v};`)
        .join("\n");
      blocks.push(
        `:root[data-theme="${theme.id}"][data-mode="${mode}"] {\n${decls}\n  color-scheme: ${mode};\n}`
      );
    }
  }
  return blocks.join("\n\n");
}

/**
 * Compact synchronous script injected into <head> to read the current
 * session's user-specific theme preference before first paint.
 */
export const THEME_INIT_SCRIPT = `
(function() {
  try {
    var sessionKey = "ember_academy_session_v1";
    var sessionRaw = localStorage.getItem(sessionKey);
    var userId = null;
    if (sessionRaw) {
      var user = JSON.parse(sessionRaw);
      if (user && user.id) userId = user.id;
    }
    var prefKey = userId ? "user-theme-" + userId : "user-theme-guest";
    var prefRaw = localStorage.getItem(prefKey);
    var themeId = "${DEFAULT_THEME_ID}";
    var mode = "${DEFAULT_APPEARANCE_MODE}";
    if (prefRaw) {
      var pref = JSON.parse(prefRaw);
      if (pref && pref.themeId) themeId = pref.themeId;
      if (pref && (pref.mode === "light" || pref.mode === "dark")) mode = pref.mode;
    }
    var root = document.documentElement;
    root.setAttribute("data-theme", themeId);
    root.setAttribute("data-mode", mode);
    if (mode === "dark") root.classList.add("dark");
    else root.classList.remove("dark");
    root.style.colorScheme = mode;
  } catch (e) {
    document.documentElement.setAttribute("data-theme", "${DEFAULT_THEME_ID}");
    document.documentElement.setAttribute("data-mode", "${DEFAULT_APPEARANCE_MODE}");
    document.documentElement.classList.add("dark");
  }
})();
`.trim();
