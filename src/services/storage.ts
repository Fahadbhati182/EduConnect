import { INITIAL_DATABASE, SEED_VERSION } from "@/data/mock-data";
import type { AppDatabase } from "@/types";

const DB_KEY = "ember_academy_db_v1";

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

export function loadDatabase(): AppDatabase {
  if (typeof window === "undefined") {
    return clone(INITIAL_DATABASE);
  }
  try {
    const raw = window.localStorage.getItem(DB_KEY);
    if (!raw) {
      const fresh = clone(INITIAL_DATABASE);
      window.localStorage.setItem(DB_KEY, JSON.stringify(fresh));
      return fresh;
    }
    const parsed = JSON.parse(raw) as AppDatabase;
    if (!parsed || parsed.version !== SEED_VERSION) {
      const fresh = clone(INITIAL_DATABASE);
      window.localStorage.setItem(DB_KEY, JSON.stringify(fresh));
      return fresh;
    }
    return parsed;
  } catch {
    return clone(INITIAL_DATABASE);
  }
}

export function saveDatabase(db: AppDatabase): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(DB_KEY, JSON.stringify(db));
  } catch {
    // Ignore storage quota errors in demo mode
  }
}

export function resetDatabase(): AppDatabase {
  const fresh = clone(INITIAL_DATABASE);
  saveDatabase(fresh);
  return fresh;
}
