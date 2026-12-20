"use client";

import * as React from "react";
import { useTheme } from "@/themes/theme-provider";
import { ThemePreviewCard } from "./ThemePreviewCard";
import { cn } from "@/lib/utils";
import type { ThemeId } from "@/themes/types";

interface ThemeSelectorProps {
  compact?: boolean;
  onSelect?: (themeId: ThemeId) => void;
  className?: string;
}

export function ThemeSelector({
  compact = false,
  onSelect,
  className,
}: ThemeSelectorProps) {
  const { themes, themeId, mode, setThemeId } = useTheme();

  const handleSelect = (id: ThemeId) => {
    setThemeId(id);
    onSelect?.(id);
  };

  return (
    <div
      className={cn(
        "grid gap-3.5",
        compact
          ? "grid-cols-2"
          : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
        className
      )}
    >
      {themes.map((theme) => (
        <ThemePreviewCard
          key={theme.id}
          theme={theme}
          mode={mode}
          selected={theme.id === themeId}
          onSelect={handleSelect}
          compact={compact}
        />
      ))}
    </div>
  );
}
