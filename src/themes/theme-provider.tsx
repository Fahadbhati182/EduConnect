"use client";

import * as React from "react";
import { useAuth } from "@/contexts/auth-context";
import {
  DEFAULT_APPEARANCE_MODE,
  DEFAULT_THEME_ID,
  THEME_MAP,
  THEMES,
} from "./theme-config";
import { loadUserThemePreference, saveUserThemePreference } from "./theme-storage";
import { applyThemeToDocument, getThemeTokens } from "./theme-utils";
import type { AppearanceMode, ThemeDefinition, ThemeId, ThemeTokens } from "./types";

interface ThemeContextValue {
  themeId: ThemeId;
  mode: AppearanceMode;
  theme: ThemeDefinition;
  tokens: ThemeTokens;
  themes: ThemeDefinition[];
  lastSavedAt: string | null;
  setThemeId: (id: ThemeId) => void;
  setMode: (mode: AppearanceMode) => void;
  toggleMode: () => void;
  resetTheme: () => void;
}

const ThemeContext = React.createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { user, loading: authLoading } = useAuth();
  const activeUserId = user?.id ?? null;

  const [themeId, setThemeIdState] = React.useState<ThemeId>(DEFAULT_THEME_ID);
  const [mode, setModeState] = React.useState<AppearanceMode>(DEFAULT_APPEARANCE_MODE);
  const [lastSavedAt, setLastSavedAt] = React.useState<string | null>(null);
  const initializedForRef = React.useRef<string | undefined>(undefined);

  // Load user-specific theme preference whenever the authenticated user changes
  React.useEffect(() => {
    if (authLoading) return;
    const key = activeUserId ?? "__guest__";
    if (initializedForRef.current === key) return;
    initializedForRef.current = key;

    const pref = loadUserThemePreference(activeUserId);
    setThemeIdState(pref.themeId);
    setModeState(pref.mode);
    setLastSavedAt(pref.updatedAt);
    applyThemeToDocument(pref.themeId, pref.mode);
  }, [activeUserId, authLoading]);

  // Apply CSS vars whenever themeId/mode changes
  React.useEffect(() => {
    applyThemeToDocument(themeId, mode);
  }, [themeId, mode]);

  const setThemeId = React.useCallback(
    (nextTheme: ThemeId) => {
      setThemeIdState(nextTheme);
      const saved = saveUserThemePreference(activeUserId, nextTheme, mode);
      setLastSavedAt(saved.updatedAt);
      applyThemeToDocument(nextTheme, mode);
    },
    [activeUserId, mode]
  );

  const setMode = React.useCallback(
    (nextMode: AppearanceMode) => {
      setModeState(nextMode);
      const saved = saveUserThemePreference(activeUserId, themeId, nextMode);
      setLastSavedAt(saved.updatedAt);
      applyThemeToDocument(themeId, nextMode);
    },
    [activeUserId, themeId]
  );

  const toggleMode = React.useCallback(() => {
    const next: AppearanceMode = mode === "dark" ? "light" : "dark";
    setMode(next);
  }, [mode, setMode]);

  const resetTheme = React.useCallback(() => {
    setThemeIdState(DEFAULT_THEME_ID);
    setModeState(DEFAULT_APPEARANCE_MODE);
    const saved = saveUserThemePreference(
      activeUserId,
      DEFAULT_THEME_ID,
      DEFAULT_APPEARANCE_MODE
    );
    setLastSavedAt(saved.updatedAt);
    applyThemeToDocument(DEFAULT_THEME_ID, DEFAULT_APPEARANCE_MODE);
  }, [activeUserId]);

  const value = React.useMemo<ThemeContextValue>(() => {
    const theme = THEME_MAP[themeId] ?? THEME_MAP[DEFAULT_THEME_ID];
    const tokens = getThemeTokens(theme.id, mode);
    return {
      themeId: theme.id,
      mode,
      theme,
      tokens,
      themes: THEMES,
      lastSavedAt,
      setThemeId,
      setMode,
      toggleMode,
      resetTheme,
    };
  }, [themeId, mode, lastSavedAt, setThemeId, setMode, toggleMode, resetTheme]);

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = React.useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }
  return ctx;
}
