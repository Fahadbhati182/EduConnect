"use client";

import * as React from "react";
import { CheckCircle2, Palette, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { formatDistanceToNow, parseISO } from "date-fns";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useTheme } from "@/themes/theme-provider";
import { useAuth } from "@/contexts/auth-context";
import { AppearanceToggle } from "./AppearanceToggle";
import { ThemeSelector } from "./ThemeSelector";

export function ThemeSettingsPanel() {
  const { theme, mode, lastSavedAt, resetTheme } = useTheme();
  const { user } = useAuth();

  return (
    <Card id="appearance">
      <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <Palette className="h-4 w-4 text-primary" />
            <CardTitle>Appearance & Theme Personalization</CardTitle>
            <Badge variant="default" className="text-[11px]">
              {theme.name} · {mode === "dark" ? "Dark" : "Light"}
            </Badge>
          </div>
          <CardDescription>
            Customize your personal workspace theme and light/dark appearance. Saved specifically for{" "}
            <strong className="text-foreground">{user?.name ?? "your account"}</strong> without affecting other roles.
          </CardDescription>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <AppearanceToggle />
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              resetTheme();
              toast.success("Theme reset to Ember Orange (Dark Mode).");
            }}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-border bg-muted/50 px-3.5 py-2.5 text-xs">
          <div className="flex items-center gap-2 text-muted-foreground">
            <CheckCircle2 className="h-4 w-4 text-success shrink-0" />
            <span>
              Preferences apply immediately and persist across logout & login.
            </span>
          </div>
          {lastSavedAt && (
            <span className="text-[11px] text-muted-foreground">
              Saved {formatDistanceToNow(parseISO(lastSavedAt), { addSuffix: true })}
            </span>
          )}
        </div>

        <ThemeSelector
          onSelect={() => {
            toast.success("Theme preference saved for your account.");
          }}
        />
      </CardContent>
    </Card>
  );
}
