"use client";

import * as React from "react";
import { CheckCircle2, ClipboardCheck, Clock, XCircle } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { AttendanceCalendar } from "@/components/shared/attendance-calendar";
import { useAuth } from "@/contexts/auth-context";
import { useAppData } from "@/contexts/app-data-context";

export default function StudentAttendancePage() {
  const { user } = useAuth();
  const { db } = useAppData();
  const studentId = user?.linkedEntityId ?? "STU-001";

  const records = React.useMemo(
    () => db.attendance.filter((a) => a.studentId === studentId),
    [db.attendance, studentId]
  );
  const present = records.filter((r) => r.status === "Present").length;
  const absent = records.filter((r) => r.status === "Absent").length;
  const late = records.filter((r) => r.status === "Late").length;
  const pct = records.length
    ? Math.round(((present + late * 0.5) / records.length) * 1000) / 10
    : 0;

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Attendance"
        description="Monthly attendance calendar with daily present, absent, and holiday status."
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Attendance Percentage" value={`${pct}%`} icon={ClipboardCheck} highlight />
        <StatCard label="Present Days" value={present} icon={CheckCircle2} />
        <StatCard label="Absent Days" value={absent} icon={XCircle} />
        <StatCard label="Late Arrivals" value={late} icon={Clock} />
      </div>
      <AttendanceCalendar records={records} />
    </div>
  );
}
