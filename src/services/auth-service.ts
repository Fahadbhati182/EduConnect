import { DEMO_ACCOUNTS } from "@/lib/constants";
import { getInitials } from "@/lib/utils";
import type { AuthUser } from "@/types";

const SESSION_KEY = "ember_academy_session_v1";

export const authService = {
  login(identifier: string, password: string): AuthUser {
    const normalized = identifier.trim().toLowerCase();
    const cleanedPhone = identifier.replace(/\s+/g, "");
    const match = DEMO_ACCOUNTS.find(
      (acc) =>
        (acc.email.toLowerCase() === normalized ||
          acc.phone.replace(/\s+/g, "") === cleanedPhone) &&
        acc.password === password
    );
    if (!match) {
      throw new Error("Invalid email/mobile number or password. Please check the demo credentials.");
    }
    const user: AuthUser = {
      id: `USR-${match.role.toUpperCase()}`,
      name: match.name,
      email: match.email,
      phone: match.phone,
      role: match.role,
      avatarInitials: getInitials(match.name),
      linkedEntityId: match.linkedEntityId,
    };
    if (typeof window !== "undefined") {
      window.localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    }
    return user;
  },

  getSession(): AuthUser | null {
    if (typeof window === "undefined") return null;
    try {
      const raw = window.localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      return JSON.parse(raw) as AuthUser;
    } catch {
      return null;
    }
  },

  logout(): void {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(SESSION_KEY);
    }
  },
};
