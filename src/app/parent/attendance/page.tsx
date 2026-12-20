"use client";

import * as React from "react";
import { CheckCircle2, ClipboardCheck, Clock, XCircle } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { StatusBadge } from "@/components/shared/status-badge";
import { AttendanceCalendar } from "@/components/shared/attendance-calendar";
import { ParentChildSelector, useParentChildren } from "@/components/shared/parent-child-selector";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAppData } from "@/contexts/app-data-context";
import { formatDate } from "@/lib/utils";

export default function ParentAttendancePage() {
  const { db } = useAppData();
  const { activeChild } = useParentChildren();

  const records = React.useMemo(
    () =>
      activeChild
        ? db.attendance
            .filter((a) => a.studentId === activeChild.id)
            .sort((a, b) => (a.date < b.date ? 1 : -1))
        : [],
    [db.attendance, activeChild]
  );

  if (!activeChild) return null;

  const present = records.filter((r) => r.status === "Present").length;
  const absent = records.filter((r) => r.status === "Absent").length;
  const late = records.filter((r) => r.status === "Late").length;
  const pct = records.length
    ? Math.round(((present + late * 0.5) / records.length) * 1000) / 10
    : 0;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Child Attendance"
        description={`Attendance calendar and history for ${activeChild.name}.`}
        actions={<ParentChildSelector />}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Attendance Rate" value={`${pct}%`} icon={ClipboardCheck} highlight />
        <StatCard label="Present" value={present} icon={CheckCircle2} />
        <StatCard label="Absent" value={absent} icon={XCircle} />
        <StatCard label="Late" value={late} icon={Clock} />
      </div>

      <AttendanceCalendar records={records} />

      <Card>
        <CardHeader><CardTitle>Recent Attendance Log</CardTitle></CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-y border-border bg-background text-[11px] uppercase text-muted-foreground">
                <tr>
                  <th className="px-5 py-2.5">Date</th>
                  <th className="px-4 py-2.5">Student</th>
                  <th className="px-5 py-2.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {records.slice(0, 15).map((r) => (
                  <tr key={r.id}>
                    <td className="px-5 py-2.5">{formatDate(r.date)}</td>
                    <td className="px-4 py-2.5 font-medium text-foreground">{activeChild.name}</td>
                    <td className="px-5 py-2.5"><StatusBadge status={r.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
