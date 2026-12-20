import {
  DEFAULT_APPEARANCE_MODE,
  DEFAULT_THEME_ID,
  isValidMode,
  isValidThemeId,
} from "./theme-config";
import type { AppearanceMode, ThemeId, UserThemePreference } from "./types";

const USER_PREFIX = "user-theme-";
const GUEST_THEME_KEY = "user-theme-guest";

export function getUserThemeStorageKey(userId?: string | null): string {
  if (!userId) return GUEST_THEME_KEY;
  return `${USER_PREFIX}${userId}`;
}

export function getDefaultPreference(): UserThemePreference {
  return {
    themeId: DEFAULT_THEME_ID,
    mode: DEFAULT_APPEARANCE_MODE,
    updatedAt: new Date().toISOString(),
  };
}

export function loadUserThemePreference(
  userId?: string | null
): UserThemePreference {
  if (typeof window === "undefined") {
    return getDefaultPreference();
  }
  try {
    const key = getUserThemeStorageKey(userId);
    const raw = window.localStorage.getItem(key);
    if (!raw) return getDefaultPreference();
    const parsed = JSON.parse(raw) as Partial<UserThemePreference>;
    const themeId: ThemeId = isValidThemeId(parsed.themeId)
      ? parsed.themeId
      : DEFAULT_THEME_ID;
    const mode: AppearanceMode = isValidMode(parsed.mode)
      ? parsed.mode
      : DEFAULT_APPEARANCE_MODE;
    return {
      themeId,
      mode,
      updatedAt: parsed.updatedAt ?? new Date().toISOString(),
    };
  } catch {
    return getDefaultPreference();
  }
}

export function saveUserThemePreference(
  userId: string | null | undefined,
  themeId: ThemeId,
  mode: AppearanceMode
): UserThemePreference {
  const pref: UserThemePreference = {
    themeId,
    mode,
    updatedAt: new Date().toISOString(),
  };
  if (typeof window === "undefined") return pref;
  try {
    const key = getUserThemeStorageKey(userId);
    window.localStorage.setItem(key, JSON.stringify(pref));
  } catch {
    // Ignore storage quota errors in demo mode
  }
  return pref;
}
