"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/themes/theme-provider";
import { cn } from "@/lib/utils";

interface AppearanceToggleProps {
  className?: string;
  fullWidth?: boolean;
  size?: "sm" | "md";
}

export function AppearanceToggle({
  className,
  fullWidth = false,
  size = "md",
}: AppearanceToggleProps) {
  const { mode, setMode } = useTheme();

  return (
    <div
      role="group"
      aria-label="Appearance mode"
      className={cn(
        "inline-flex items-center rounded-md border border-border bg-muted p-0.5",
        fullWidth && "w-full",
        className
      )}
    >
      <button
        type="button"
        onClick={() => setMode("light")}
        aria-pressed={mode === "light"}
        className={cn(
          "inline-flex items-center justify-center gap-1.5 rounded-sm font-medium transition-all duration-200",
          fullWidth && "flex-1",
          size === "sm" ? "px-2.5 py-1 text-xs" : "px-3 py-1.5 text-xs",
          mode === "light"
            ? "bg-card text-primary shadow-sm"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        <Sun className="h-3.5 w-3.5" />
        <span>Light</span>
      </button>
      <button
        type="button"
        onClick={() => setMode("dark")}
        aria-pressed={mode === "dark"}
        className={cn(
          "inline-flex items-center justify-center gap-1.5 rounded-sm font-medium transition-all duration-200",
          fullWidth && "flex-1",
          size === "sm" ? "px-2.5 py-1 text-xs" : "px-3 py-1.5 text-xs",
          mode === "dark"
            ? "bg-card text-primary shadow-sm"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        <Moon className="h-3.5 w-3.5" />
        <span>Dark</span>
      </button>
    </div>
  );
}
