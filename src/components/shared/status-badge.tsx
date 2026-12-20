import * as React from "react";
import { Badge } from "@/components/ui/badge";

const STATUS_VARIANTS: Record<
  string,
  "default" | "solid" | "success" | "warning" | "error" | "neutral" | "outline"
> = {
  // General
  Active: "success",
  Inactive: "neutral",
  Completed: "success",
  Upcoming: "default",
  Scheduled: "default",
  Ongoing: "warning",
  "Marks Pending": "warning",
  // Leads
  "New Inquiry": "default",
  Contacted: "neutral",
  "Demo Booked": "warning",
  "Demo Attended": "default",
  Enrolled: "success",
  Lost: "error",
  // Fees
  Paid: "success",
  Partial: "warning",
  Pending: "warning",
  Overdue: "error",
  Failed: "error",
  // Attendance
  Present: "success",
  Absent: "error",
  Late: "warning",
  // Results
  Pass: "success",
  Fail: "error",
};

interface StatusBadgeProps {
  status: string;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const variant = STATUS_VARIANTS[status] ?? "neutral";
  return (
    <Badge variant={variant} className={className}>
      <span
        className={
          "mr-1.5 inline-block h-1.5 w-1.5 rounded-full " +
          (variant === "success"
            ? "bg-success"
            : variant === "warning"
              ? "bg-warning"
              : variant === "error"
                ? "bg-destructive"
                : variant === "default"
                  ? "bg-primary"
                  : "bg-[#77736E]")
        }
      />
      {status}
    </Badge>
  );
}
