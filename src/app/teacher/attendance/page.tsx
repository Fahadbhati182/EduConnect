"use client";

import * as React from "react";
import { Check, CheckCircle2, Clock, Send, X } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAuth } from "@/contexts/auth-context";
import { useAppData } from "@/contexts/app-data-context";
import { formatDate, todayISO } from "@/lib/utils";
import type { AttendanceStatus } from "@/types";

export default function TeacherAttendancePage() {
  const { user } = useAuth();
  const { db, saveBatchAttendance } = useAppData();

  const teacherId = user?.linkedEntityId ?? "TCH-001";
  const teacher = db.teachers.find((t) => t.id === teacherId);
  const myBatches = db.batches.filter((b) =>
    (teacher?.assignedBatchIds ?? []).includes(b.id)
  );

  const [batchId, setBatchId] = React.useState(myBatches[0]?.id ?? "BCH-001");
  const [date, setDate] = React.useState(todayISO());
  const [entries, setEntries] = React.useState<Record<string, AttendanceStatus>>({});

  const roster = React.useMemo(
    () => db.students.filter((s) => s.batchId === batchId),
    [db.students, batchId]
  );

  React.useEffect(() => {
    const map: Record<string, AttendanceStatus> = {};
    for (const s of roster) {
      const existing = db.attendance.find(
        (a) => a.studentId === s.id && a.batchId === batchId && a.date === date
      );
      map[s.id] = existing?.status ?? "Present";
    }
    setEntries(map);
  }, [batchId, date, roster, db.attendance]);

  const counts = React.useMemo(() => {
    let p = 0, a = 0, l = 0;
    for (const v of Object.values(entries)) {
      if (v === "Present") p++;
      else if (v === "Absent") a++;
      else l++;
    }
    return { p, a, l };
  }, [entries]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Take Attendance"
        description="Select a batch and date to mark student attendance quickly."
        actions={
          <Button
            onClick={() => {
              saveBatchAttendance(batchId, date, entries, teacherId);
              toast.success(`Attendance submitted for ${formatDate(date)}!`);
            }}
          >
            <Send className="h-4 w-4" /> Submit Attendance
          </Button>
        }
      />

      <div className="flex flex-wrap items-end gap-4 rounded-lg border border-border bg-card p-4 shadow-card">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-muted-foreground">Batch</p>
          <Select value={batchId} onValueChange={setBatchId}>
            <SelectTrigger className="w-[220px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {myBatches.map((b) => (
                <SelectItem key={b.id} value={b.id}>{b.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-muted-foreground">Date</p>
          <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-[170px]" />
        </div>
        <div className="sm:ml-auto flex flex-wrap items-center gap-3 text-xs font-medium">
          <span className="rounded-md bg-success-soft px-2.5 py-1.5 text-success-foreground">Present: {counts.p}</span>
          <span className="rounded-md bg-destructive-soft px-2.5 py-1.5 text-destructive-foreground">Absent: {counts.a}</span>
          <span className="rounded-md bg-warning-soft px-2.5 py-1.5 text-warning-foreground">Late: {counts.l}</span>
        </div>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Roster ({roster.length} students)</CardTitle>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              const all: Record<string, AttendanceStatus> = {};
              for (const s of roster) all[s.id] = "Present";
              setEntries(all);
            }}
          >
            Mark All Present
          </Button>
        </CardHeader>
        <CardContent className="p-0 divide-y divide-border">
          {roster.map((student) => {
            const val = entries[student.id] ?? "Present";
            return (
              <div
                key={student.id}
                className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="text-sm font-semibold text-foreground">{student.name}</p>
                  <p className="text-xs font-mono text-muted-foreground">{student.rollNumber}</p>
                </div>
                <div className="inline-flex rounded-md border border-border bg-background p-1 gap-1">
                  {([
                    { status: "Present" as const, icon: CheckCircle2, activeClass: "bg-success text-white" },
                    { status: "Absent" as const, icon: X, activeClass: "bg-destructive text-white" },
                    { status: "Late" as const, icon: Clock, activeClass: "bg-warning text-white" },
                  ]).map((btn) => {
                    const Icon = btn.icon;
                    const isActive = val === btn.status;
                    return (
                      <button
                        key={btn.status}
                        type="button"
                        onClick={() => setEntries((prev) => ({ ...prev, [student.id]: btn.status }))}
                        className={`inline-flex items-center gap-1.5 rounded-sm px-3 py-1.5 text-xs font-medium transition-colors ${
                          isActive ? btn.activeClass : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        {btn.status}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
          {roster.length === 0 && (
            <div className="p-8 text-center text-xs text-muted-foreground">
              <Check className="mx-auto mb-2 h-5 w-5 opacity-40" />
              No students found for this batch.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
