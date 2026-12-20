"use client";

import * as React from "react";
import { Clock, MapPin, Pencil, Trash2, User } from "lucide-react";
import { DAYS_OF_WEEK } from "@/lib/constants";
import { cn, formatTime12h } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import type { Batch, DayOfWeek, Teacher, TimetableSlot } from "@/types";

interface TimetableGridProps {
  slots: TimetableSlot[];
  batches: Batch[];
  teachers: Teacher[];
  editable?: boolean;
  onEdit?: (slot: TimetableSlot) => void;
  onDelete?: (slot: TimetableSlot) => void;
  selectedDay?: DayOfWeek | "All";
  onSelectDay?: (day: DayOfWeek | "All") => void;
}

export function TimetableGrid({
  slots,
  batches,
  teachers,
  editable = false,
  onEdit,
  onDelete,
  selectedDay = "All",
  onSelectDay,
}: TimetableGridProps) {
  const [internalDay, setInternalDay] = React.useState<DayOfWeek | "All">(
    selectedDay
  );
  const activeDay = onSelectDay ? selectedDay : internalDay;
  const setDay = onSelectDay ?? setInternalDay;

  const visibleDays =
    activeDay === "All" ? DAYS_OF_WEEK : DAYS_OF_WEEK.filter((d) => d === activeDay);

  const batchMap = React.useMemo(
    () => new Map(batches.map((b) => [b.id, b])),
    [batches]
  );
  const teacherMap = React.useMemo(
    () => new Map(teachers.map((t) => [t.id, t])),
    [teachers]
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => setDay("All")}
          className={cn(
            "rounded-md border px-3 py-1.5 text-xs font-medium transition-colors",
            activeDay === "All"
              ? "border-primary bg-primary text-white"
              : "border-border bg-card text-muted-foreground hover:text-foreground"
          )}
        >
          All Days
        </button>
        {DAYS_OF_WEEK.map((day) => {
          const count = slots.filter((s) => s.day === day).length;
          return (
            <button
              key={day}
              type="button"
              onClick={() => setDay(day)}
              className={cn(
                "rounded-md border px-3 py-1.5 text-xs font-medium transition-colors",
                activeDay === day
                  ? "border-primary bg-accent-soft text-accent-foreground"
                  : "border-border bg-card text-muted-foreground hover:text-foreground"
              )}
            >
              {day.slice(0, 3)}
              <span className="ml-1.5 text-[10px] opacity-75">{count}</span>
            </button>
          );
        })}
      </div>

      <div
        className={cn(
          "grid gap-4",
          activeDay === "All"
            ? "grid-cols-1 md:grid-cols-2 xl:grid-cols-3"
            : "grid-cols-1"
        )}
      >
        {visibleDays.map((day) => {
          const daySlots = slots
            .filter((s) => s.day === day)
            .sort((a, b) => a.startTime.localeCompare(b.startTime));
          const isActive = activeDay === day;

          return (
            <div
              key={day}
              className={cn(
                "rounded-lg border bg-card shadow-card overflow-hidden",
                isActive ? "border-accent-border" : "border-border"
              )}
            >
              <div
                className={cn(
                  "flex items-center justify-between border-b px-4 py-2.5",
                  isActive
                    ? "border-accent-border bg-accent-soft"
                    : "border-border bg-background"
                )}
              >
                <span
                  className={cn(
                    "text-xs font-semibold uppercase tracking-wide",
                    isActive ? "text-accent-foreground" : "text-foreground"
                  )}
                >
                  {day}
                </span>
                <span className="text-[11px] text-muted-foreground">
                  {daySlots.length} {daySlots.length === 1 ? "class" : "classes"}
                </span>
              </div>

              <div className="p-3 space-y-2.5">
                {daySlots.length === 0 ? (
                  <p className="py-6 text-center text-xs text-muted-foreground">
                    No classes scheduled
                  </p>
                ) : (
                  daySlots.map((slot) => {
                    const batch = batchMap.get(slot.batchId);
                    const teacher = teacherMap.get(slot.teacherId);
                    return (
                      <div
                        key={slot.id}
                        className="group rounded-md border border-border border-l-[3px] border-l-primary bg-muted/50 p-3 transition-colors hover:bg-accent-soft/35"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-foreground truncate">
                              {slot.subject}
                            </p>
                            <p className="text-xs font-medium text-accent-foreground truncate">
                              {batch?.name ?? slot.batchId}
                            </p>
                          </div>
                          {editable && (
                            <div className="flex items-center gap-0.5 shrink-0">
                              <Button
                                variant="ghost"
                                size="icon-sm"
                                className="h-7 w-7 text-muted-foreground hover:text-foreground"
                                onClick={() => onEdit?.(slot)}
                              >
                                <Pencil className="h-3.5 w-3.5" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon-sm"
                                className="h-7 w-7 text-muted-foreground hover:text-destructive"
                                onClick={() => onDelete?.(slot)}
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </Button>
                            </div>
                          )}
                        </div>
                        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3 w-3 text-primary" />
                            {formatTime12h(slot.startTime)} –{" "}
                            {formatTime12h(slot.endTime)}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {slot.classroom}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <User className="h-3 w-3" />
                            {teacher?.name ?? slot.teacherId}
                          </span>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
