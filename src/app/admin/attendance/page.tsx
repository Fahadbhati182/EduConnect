"use client";

import * as React from "react";
import { CheckCircle2, ClipboardCheck, Clock, Save, XCircle } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAppData } from "@/contexts/app-data-context";
import { formatDate } from "@/lib/utils";
import type { AttendanceStatus } from "@/types";

export default function AdminAttendancePage() {
  const { db, saveBatchAttendance } = useAppData();
  const [selectedBatch, setSelectedBatch] = React.useState(db.batches[0]?.id ?? "BCH-001");
  const [selectedDate, setSelectedDate] = React.useState("2026-12-19");
  const [draft, setDraft] = React.useState<Record<string, AttendanceStatus>>({});

  const roster = React.useMemo(
    () => db.students.filter((s) => s.batchId === selectedBatch),
    [db.students, selectedBatch]
  );

  // Hydrate draft from stored attendance whenever batch/date changes
  React.useEffect(() => {
    const map: Record<string, AttendanceStatus> = {};
    for (const s of roster) {
      const existing = db.attendance.find(
        (a) => a.studentId === s.id && a.batchId === selectedBatch && a.date === selectedDate
      );
      map[s.id] = existing?.status ?? "Present";
    }
    setDraft(map);
  }, [selectedBatch, selectedDate, roster, db.attendance]);

  const stats = React.useMemo(() => {
    const total = db.attendance.length || 1;
    const present = db.attendance.filter((a) => a.status === "Present").length;
    const absent = db.attendance.filter((a) => a.status === "Absent").length;
    const late = db.attendance.filter((a) => a.status === "Late").length;
    const pct = Math.round(((present + late * 0.5) / total) * 1000) / 10;
    return { present, absent, late, pct };
  }, [db.attendance]);

  const history = React.useMemo(() => {
    const studentMap = new Map(db.students.map((s) => [s.id, s]));
    const batchMap = new Map(db.batches.map((b) => [b.id, b]));
    return [...db.attendance]
      .filter((a) => a.batchId === selectedBatch)
      .sort((a, b) => (a.date < b.date ? 1 : -1))
      .slice(0, 60)
      .map((a) => ({
        ...a,
        studentName: studentMap.get(a.studentId)?.name ?? a.studentId,
        batchName: batchMap.get(a.batchId)?.name ?? a.batchId,
      }));
  }, [db.attendance, db.students, db.batches, selectedBatch]);

  const handleMarkAll = (status: AttendanceStatus) => {
    const next: Record<string, AttendanceStatus> = {};
    for (const s of roster) next[s.id] = status;
    setDraft(next);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Attendance Management"
        description="Track daily batch attendance, update student logs, and review attendance history."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Overall Attendance" value={`${stats.pct}%`} subtext="Last 30 days" icon={ClipboardCheck} highlight />
        <StatCard label="Total Present" value={stats.present} icon={CheckCircle2} trendType="positive" />
        <StatCard label="Total Absent" value={stats.absent} icon={XCircle} trendType="negative" />
        <StatCard label="Total Late" value={stats.late} icon={Clock} />
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 rounded-lg border border-border bg-card p-4 shadow-card">
        <div className="space-y-1">
          <p className="text-[11px] font-medium text-muted-foreground">Select Batch</p>
          <Select value={selectedBatch} onValueChange={setSelectedBatch}>
            <SelectTrigger className="w-[220px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {db.batches.map((b) => (
                <SelectItem key={b.id} value={b.id}>{b.name} ({b.code})</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1">
          <p className="text-[11px] font-medium text-muted-foreground">Select Date</p>
          <Input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="w-[170px]"
          />
        </div>
        <div className="sm:ml-auto flex flex-wrap items-end gap-2 pt-4 sm:pt-0">
          <Button variant="outline" size="sm" onClick={() => handleMarkAll("Present")}>
            Mark All Present
          </Button>
          <Button
            size="sm"
            onClick={() => {
              saveBatchAttendance(selectedBatch, selectedDate, draft, "ADMIN");
              toast.success(`Attendance saved for ${formatDate(selectedDate)}.`);
            }}
          >
            <Save className="h-3.5 w-3.5" /> Save Attendance
          </Button>
        </div>
      </div>

      <Tabs defaultValue="roster">
        <TabsList>
          <TabsTrigger value="roster">Daily Roster ({roster.length})</TabsTrigger>
          <TabsTrigger value="history">Attendance History</TabsTrigger>
        </TabsList>

        <TabsContent value="roster">
          <Card>
            <CardHeader>
              <CardTitle>
                Student Roster — {formatDate(selectedDate)}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-y border-border bg-background text-[11px] uppercase text-muted-foreground">
                    <tr>
                      <th className="px-5 py-2.5">Roll No.</th>
                      <th className="px-4 py-2.5">Student Name</th>
                      <th className="px-4 py-2.5">Current Status</th>
                      <th className="px-5 py-2.5 text-right">Mark Attendance</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {roster.map((s) => {
                      const status = draft[s.id] ?? "Present";
                      return (
                        <tr key={s.id}>
                          <td className="px-5 py-3 font-mono text-muted-foreground">{s.rollNumber}</td>
                          <td className="px-4 py-3 font-medium text-foreground">{s.name}</td>
                          <td className="px-4 py-3"><StatusBadge status={status} /></td>
                          <td className="px-5 py-3">
                            <div className="flex justify-end gap-1.5">
                              {(["Present", "Absent", "Late"] as AttendanceStatus[]).map((opt) => {
                                const active = status === opt;
                                return (
                                  <button
                                    key={opt}
                                    type="button"
                                    onClick={() => setDraft((d) => ({ ...d, [s.id]: opt }))}
                                    className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                                      active
                                        ? opt === "Present"
                                          ? "border-success bg-success text-white"
                                          : opt === "Absent"
                                            ? "border-destructive bg-destructive text-white"
                                            : "border-warning bg-warning text-white"
                                        : "border-border bg-card text-muted-foreground hover:bg-muted"
                                    }`}
                                  >
                                    {opt}
                                  </button>
                                );
                              })}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history">
          <Card>
            <CardHeader><CardTitle>Recent Records (Selected Batch)</CardTitle></CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-y border-border bg-background text-[11px] uppercase text-muted-foreground">
                    <tr>
                      <th className="px-5 py-2.5">Date</th>
                      <th className="px-4 py-2.5">Student</th>
                      <th className="px-4 py-2.5">Batch</th>
                      <th className="px-5 py-2.5">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {history.map((h) => (
                      <tr key={h.id}>
                        <td className="px-5 py-2.5 whitespace-nowrap">{formatDate(h.date)}</td>
                        <td className="px-4 py-2.5 font-medium text-foreground">{h.studentName}</td>
                        <td className="px-4 py-2.5 text-muted-foreground">{h.batchName}</td>
                        <td className="px-5 py-2.5"><StatusBadge status={h.status} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
