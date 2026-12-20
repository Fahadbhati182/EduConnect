"use client";

import * as React from "react";
import { Check } from "lucide-react";
import type { AppearanceMode, ThemeDefinition } from "@/themes/types";
import { cn } from "@/lib/utils";

interface ThemePreviewCardProps {
  theme: ThemeDefinition;
  mode: AppearanceMode;
  selected: boolean;
  onSelect: (id: ThemeDefinition["id"]) => void;
  compact?: boolean;
}

export function ThemePreviewCard({
  theme,
  mode,
  selected,
  onSelect,
  compact = false,
}: ThemePreviewCardProps) {
  const tokens = mode === "dark" ? theme.dark : theme.light;

  return (
    <button
      type="button"
      onClick={() => onSelect(theme.id)}
      aria-pressed={selected}
      className={cn(
        "group relative flex w-full flex-col overflow-hidden rounded-lg border text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        selected
          ? "border-primary bg-accent-soft/60 shadow-card-hover ring-1 ring-primary/40"
          : "border-border bg-card hover:border-primary/50 hover:shadow-card-hover",
        compact ? "p-2" : "p-2.5"
      )}
    >
      {/* Miniature Dashboard Preview */}
      <div
        className={cn(
          "relative flex w-full overflow-hidden rounded-md border",
          compact ? "h-16" : "h-24"
        )}
        style={{
          backgroundColor: tokens.background,
          borderColor: tokens.border,
        }}
      >
        {/* Mini Sidebar */}
        <div
          className="flex h-full w-[26%] flex-col gap-1.5 border-r p-1.5"
          style={{
            backgroundColor: tokens.sidebar,
            borderColor: tokens.sidebarBorder,
          }}
        >
          {/* Logo dot */}
          <div className="flex items-center gap-1">
            <span
              className="h-2.5 w-2.5 rounded-[3px] shrink-0"
              style={{ backgroundColor: tokens.primary }}
            />
            <span
              className="h-1.5 w-6 rounded-full opacity-70"
              style={{ backgroundColor: tokens.sidebarForeground }}
            />
          </div>
          {/* Nav items */}
          <div className="mt-1 flex flex-col gap-1">
            <span
              className="h-1.5 w-full rounded-sm"
              style={{ backgroundColor: tokens.primary }}
            />
            <span
              className="h-1.5 w-4/5 rounded-sm opacity-45"
              style={{ backgroundColor: tokens.sidebarMuted }}
            />
            <span
              className="h-1.5 w-3/4 rounded-sm opacity-35"
              style={{ backgroundColor: tokens.sidebarMuted }}
            />
            {!compact && (
              <span
                className="h-1.5 w-2/3 rounded-sm opacity-25"
                style={{ backgroundColor: tokens.sidebarMuted }}
              />
            )}
          </div>
        </div>

        {/* Mini Main Area */}
        <div className="flex flex-1 flex-col p-1.5 gap-1.5 min-w-0">
          {/* Mini Header */}
          <div className="flex items-center justify-between gap-1">
            <span
              className="h-1.5 w-10 rounded-full opacity-75"
              style={{ backgroundColor: tokens.foreground }}
            />
            <div className="flex items-center gap-1">
              <span
                className="h-1.5 w-3 rounded-full opacity-40"
                style={{ backgroundColor: tokens.mutedForeground }}
              />
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: tokens.primary }}
              />
            </div>
          </div>

          {/* Two Mini Dashboard Cards */}
          <div className="grid flex-1 grid-cols-2 gap-1.5 min-h-0">
            <div
              className="flex flex-col justify-between rounded-[4px] border p-1.5"
              style={{
                backgroundColor: tokens.card,
                borderColor: tokens.border,
              }}
            >
              <span
                className="h-1.5 w-3/5 rounded-full opacity-55"
                style={{ backgroundColor: tokens.mutedForeground }}
              />
              <div className="flex items-end gap-0.5 h-4">
                <span
                  className="w-1/4 rounded-t-[1px] h-1/2 opacity-60"
                  style={{ backgroundColor: tokens.chart2 }}
                />
                <span
                  className="w-1/4 rounded-t-[1px] h-3/4 opacity-80"
                  style={{ backgroundColor: tokens.chart1 }}
                />
                <span
                  className="w-1/4 rounded-t-[1px] h-full"
                  style={{ backgroundColor: tokens.primary }}
                />
                <span
                  className="w-1/4 rounded-t-[1px] h-2/3 opacity-75"
                  style={{ backgroundColor: tokens.chart3 }}
                />
              </div>
            </div>
            <div
              className="flex flex-col justify-between rounded-[4px] border p-1.5"
              style={{
                backgroundColor: tokens.card,
                borderColor: tokens.border,
              }}
            >
              <span
                className="h-1.5 w-2/3 rounded-full opacity-55"
                style={{ backgroundColor: tokens.mutedForeground }}
              />
              <div className="space-y-1">
                <span
                  className="block h-1 w-full rounded-full opacity-40"
                  style={{ backgroundColor: tokens.border }}
                />
                <span
                  className="block h-1 w-4/5 rounded-full"
                  style={{ backgroundColor: tokens.accent }}
                />
                {!compact && (
                  <span
                    className="block h-1 w-3/5 rounded-full opacity-50"
                    style={{ backgroundColor: tokens.mutedForeground }}
                  />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Selected Check Indicator */}
        {selected && (
          <span
            className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full shadow-sm"
            style={{
              backgroundColor: tokens.primary,
              color: tokens.primaryForeground,
            }}
          >
            <Check className="h-2.5 w-2.5 stroke-[3]" />
          </span>
        )}
      </div>

      {/* Meta Footer */}
      <div className={cn("flex items-start justify-between gap-2", compact ? "mt-2" : "mt-2.5")}>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <span
              className={cn(
                "truncate font-semibold",
                compact ? "text-[11px]" : "text-xs",
                selected ? "text-primary" : "text-foreground"
              )}
            >
              {theme.name}
            </span>
          </div>
          {!compact && (
            <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
              {theme.description}
            </p>
          )}
        </div>
        {/* Radio indicator */}
        <span
          className={cn(
            "mt-0.5 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border transition-colors",
            selected
              ? "border-primary bg-primary"
              : "border-muted-foreground/40 bg-transparent group-hover:border-primary/60"
          )}
        >
          {selected && (
            <span className="h-1.5 w-1.5 rounded-full bg-primary-foreground" />
          )}
        </span>
      </div>

      {/* Color Swatch Dots */}
      {!compact && (
        <div className="mt-2 flex items-center gap-1">
          {theme.swatches.map((hex, i) => (
            <span
              key={i}
              className="h-2 w-4 rounded-sm border border-black/10"
              style={{ backgroundColor: hex }}
            />
          ))}
        </div>
      )}
    </button>
  );
}
