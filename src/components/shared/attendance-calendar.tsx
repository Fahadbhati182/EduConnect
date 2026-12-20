"use client";

import * as React from "react";
import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  format,
  getDay,
  startOfMonth,
  subMonths,
} from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { AttendanceRecord } from "@/types";

interface AttendanceCalendarProps {
  records: AttendanceRecord[];
  initialMonth?: Date;
}

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const HOLIDAYS = new Set(["2026-12-25", "2026-11-24"]);

export function AttendanceCalendar({
  records,
  initialMonth = new Date("2026-12-01T00:00:00"),
}: AttendanceCalendarProps) {
  const [currentMonth, setCurrentMonth] = React.useState(initialMonth);

  const byDate = React.useMemo(() => {
    const map = new Map<string, AttendanceRecord>();
    for (const r of records) {
      map.set(r.date, r);
    }
    return map;
  }, [records]);

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });
  const leadingBlanks = getDay(monthStart);

  return (
    <div className="rounded-lg border border-border bg-card p-4 sm:p-5 shadow-card">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-sm font-semibold text-foreground">
          {format(currentMonth, "MMMM yyyy")}
        </h3>
        <div className="flex items-center gap-1.5">
          <Button
            variant="outline"
            size="icon-sm"
            onClick={() => setCurrentMonth((m) => subMonths(m, 1))}
            aria-label="Previous month"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon-sm"
            onClick={() => setCurrentMonth((m) => addMonths(m, 1))}
            aria-label="Next month"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1.5 text-center">
        {WEEKDAYS.map((wd) => (
          <div
            key={wd}
            className="py-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground"
          >
            {wd}
          </div>
        ))}
        {Array.from({ length: leadingBlanks }).map((_, i) => (
          <div key={`blank-${i}`} className="h-12 sm:h-14 rounded-md bg-transparent" />
        ))}
        {days.map((day) => {
          const iso = format(day, "yyyy-MM-dd");
          const rec = byDate.get(iso);
          const isSunday = day.getDay() === 0;
          const isHoliday = HOLIDAYS.has(iso) || isSunday;

          let bg = "bg-background border-border text-foreground";
          let label = "";
          if (rec?.status === "Present") {
            bg = "bg-success-soft border-success-border text-success-foreground";
            label = "P";
          } else if (rec?.status === "Absent") {
            bg = "bg-destructive-soft border-destructive-border text-destructive-foreground";
            label = "A";
          } else if (rec?.status === "Late") {
            bg = "bg-warning-soft border-warning-border text-warning-foreground";
            label = "L";
          } else if (isHoliday) {
            bg = "bg-accent-soft/60 border-accent-border/60 text-accent-foreground";
            label = isSunday ? "Off" : "Hol";
          }

          return (
            <div
              key={iso}
              className={cn(
                "flex h-12 sm:h-14 flex-col items-center justify-center rounded-md border text-xs transition-colors",
                bg
              )}
              title={`${format(day, "dd MMM yyyy")}${rec ? ` — ${rec.status}` : isHoliday ? " — Holiday" : ""}`}
            >
              <span className="font-semibold">{format(day, "d")}</span>
              {label && (
                <span className="mt-0.5 text-[10px] font-medium opacity-90">
                  {label}
                </span>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-border pt-3 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-success" /> Present
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-destructive" /> Absent
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-warning" /> Late
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-accent-border" /> Holiday / Sunday
        </span>
      </div>
    </div>
  );
}
