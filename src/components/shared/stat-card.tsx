import * as React from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string | number;
  subtext?: string;
  trend?: string;
  trendType?: "positive" | "negative" | "neutral";
  icon: LucideIcon;
  highlight?: boolean;
  className?: string;
}

export function StatCard({
  label,
  value,
  subtext,
  trend,
  trendType = "neutral",
  icon: Icon,
  highlight = false,
  className,
}: StatCardProps) {
  return (
    <div
      className={cn(
        "rounded-lg border bg-card p-4 sm:p-5 shadow-card transition-shadow hover:shadow-card-hover",
        highlight ? "border-accent-border" : "border-border",
        className
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium text-muted-foreground truncate">{label}</p>
          <p
            className={cn(
              "mt-2 text-2xl font-semibold tracking-tight",
              highlight ? "text-accent-foreground" : "text-foreground"
            )}
          >
            {value}
          </p>
        </div>
        <div
          className={cn(
            "flex h-9 w-9 shrink-0 items-center justify-center rounded-md",
            highlight
              ? "bg-primary text-white"
              : "bg-accent-soft text-primary"
          )}
        >
          <Icon className="h-[18px] w-[18px]" />
        </div>
      </div>
      {(trend || subtext) && (
        <div className="mt-3 flex items-center gap-2 text-xs">
          {trend && (
            <span
              className={cn(
                "font-medium",
                trendType === "positive"
                  ? "text-success"
                  : trendType === "negative"
                    ? "text-destructive"
                    : "text-muted-foreground"
              )}
            >
              {trend}
            </span>
          )}
          {subtext && (
            <span className="text-muted-foreground truncate">{subtext}</span>
          )}
        </div>
      )}
    </div>
  );
}
