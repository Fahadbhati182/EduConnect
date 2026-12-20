"use client";

import * as React from "react";
import Link from "next/link";
import { Bell, Moon, Palette, Settings, Sun } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/themes/theme-provider";
import { useAuth } from "@/contexts/auth-context";
import { AppearanceToggle } from "./AppearanceToggle";
import { ThemeSelector } from "./ThemeSelector";
import { cn } from "@/lib/utils";

interface SidebarThemeControlsProps {
  collapsed?: boolean;
  isMobile?: boolean;
}

export function SidebarThemeControls({
  collapsed = false,
  isMobile = false,
}: SidebarThemeControlsProps) {
  const { theme, mode, toggleMode } = useTheme();
  const { user } = useAuth();
  const [open, setOpen] = React.useState(false);

  const settingsHref = user ? `/${user.role}/settings` : "/login";
  const notificationsHref =
    user?.role === "admin"
      ? "/admin/notifications"
      : user
        ? `/${user.role}/announcements`
        : "/login";

  if (collapsed && !isMobile) {
    return (
      <div className="mb-2 flex flex-col items-center gap-1.5">
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <button
              type="button"
              title={`Theme: ${theme.name}`}
              aria-label="Open theme selector"
              className="flex h-8 w-8 items-center justify-center rounded-md text-sidebar-muted transition-colors hover:bg-sidebar-hover hover:text-sidebar-foreground"
            >
              <Palette className="h-4 w-4" />
            </button>
          </PopoverTrigger>
          <PopoverContent
            side="right"
            align="end"
            className="w-[330px] max-h-[82vh] overflow-y-auto p-3.5"
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <div>
                <p className="text-sm font-semibold text-foreground">Appearance</p>
                <p className="text-[11px] text-muted-foreground">
                  {theme.name} · {mode === "dark" ? "Dark" : "Light"}
                </p>
              </div>
              <AppearanceToggle size="sm" />
            </div>
            <ThemeSelector compact />
            <div className="mt-3 border-t border-border pt-2.5">
              <Button variant="outline" size="sm" className="w-full" asChild>
                <Link href={settingsHref} onClick={() => setOpen(false)}>
                  <Settings className="h-3.5 w-3.5" />
                  Full Appearance Settings
                </Link>
              </Button>
            </div>
          </PopoverContent>
        </Popover>

        <button
          type="button"
          onClick={toggleMode}
          title={mode === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
          aria-label="Toggle light and dark mode"
          className="flex h-8 w-8 items-center justify-center rounded-md text-sidebar-muted transition-colors hover:bg-sidebar-hover hover:text-sidebar-foreground"
        >
          {mode === "dark" ? (
            <Sun className="h-4 w-4" />
          ) : (
            <Moon className="h-4 w-4" />
          )}
        </button>
      </div>
    );
  }

  return (
    <div className="mb-2 flex items-center justify-between gap-1 rounded-md bg-sidebar-hover/70 p-1.5 border border-sidebar-border">
      {/* Palette Popover */}
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <button
            type="button"
            title={`Theme: ${theme.name}`}
            aria-label="Open theme selector"
            className={cn(
              "flex flex-1 items-center justify-center gap-1.5 rounded-sm px-2 py-1.5 text-[11px] font-medium transition-colors",
              open
                ? "bg-sidebar-active text-sidebar-active-foreground"
                : "text-sidebar-foreground/85 hover:bg-sidebar-hover hover:text-sidebar-foreground"
            )}
          >
            <Palette className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">Theme</span>
          </button>
        </PopoverTrigger>
        <PopoverContent
          side={isMobile ? "top" : "right"}
          align="end"
          className="w-[310px] sm:w-[340px] max-h-[80vh] overflow-y-auto p-3.5"
        >
          <div className="mb-3 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-sm font-semibold text-foreground">Appearance</p>
                <p className="text-[11px] text-muted-foreground">
                  Active: <strong className="text-primary">{theme.name}</strong>
                </p>
              </div>
              <span
                className="h-4 w-4 rounded-full border border-border"
                style={{ backgroundColor: theme.swatches[0] }}
              />
            </div>
            <AppearanceToggle fullWidth size="sm" />
          </div>

          <ThemeSelector compact />

          <div className="mt-3 border-t border-border pt-2.5">
            <Button variant="outline" size="sm" className="w-full" asChild>
              <Link href={settingsHref} onClick={() => setOpen(false)}>
                <Settings className="h-3.5 w-3.5" />
                Open Appearance Settings
              </Link>
            </Button>
          </div>
        </PopoverContent>
      </Popover>

      {/* Notifications Shortcut */}
      <Link
        href={notificationsHref}
        title="Notifications"
        aria-label="Notifications"
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-sm text-sidebar-muted transition-colors hover:bg-sidebar-hover hover:text-sidebar-foreground"
      >
        <Bell className="h-3.5 w-3.5" />
      </Link>

      {/* Settings Shortcut */}
      <Link
        href={settingsHref}
        title="Appearance Settings"
        aria-label="Appearance Settings"
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-sm text-sidebar-muted transition-colors hover:bg-sidebar-hover hover:text-sidebar-foreground"
      >
        <Settings className="h-3.5 w-3.5" />
      </Link>

      {/* Light/Dark Toggle */}
      <button
        type="button"
        onClick={toggleMode}
        title={mode === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
        aria-label="Toggle light and dark mode"
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-sm text-sidebar-muted transition-colors hover:bg-sidebar-hover hover:text-sidebar-foreground"
      >
        {mode === "dark" ? (
          <Sun className="h-3.5 w-3.5" />
        ) : (
          <Moon className="h-3.5 w-3.5" />
        )}
      </button>
    </div>
  );
}
