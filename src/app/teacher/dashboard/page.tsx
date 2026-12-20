"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  ClipboardCheck,
  Clock,
  FileSpreadsheet,
  GraduationCap,
  Layers,
  MapPin,
  Megaphone,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/contexts/auth-context";
import { useAppData } from "@/contexts/app-data-context";
import { formatDate, formatTime12h } from "@/lib/utils";

export default function TeacherDashboardPage() {
  const { user } = useAuth();
  const { db } = useAppData();

  const teacherId = user?.linkedEntityId ?? "TCH-001";
  const teacher = db.teachers.find((t) => t.id === teacherId);
  const assignedBatchIds = teacher?.assignedBatchIds ?? [];

  const assignedBatches = React.useMemo(
    () => db.batches.filter((b) => assignedBatchIds.includes(b.id)),
    [db.batches, assignedBatchIds]
  );

  const myStudentsCount = React.useMemo(
    () => db.students.filter((s) => assignedBatchIds.includes(s.batchId)).length,
    [db.students, assignedBatchIds]
  );

  const todaySchedule = React.useMemo(
    () =>
      db.timetable
        .filter((s) => s.teacherId === teacherId && s.day === "Monday")
        .sort((a, b) => a.startTime.localeCompare(b.startTime)),
    [db.timetable, teacherId]
  );

  const myTests = React.useMemo(
    () => db.tests.filter((t) => assignedBatchIds.includes(t.batchId)),
    [db.tests, assignedBatchIds]
  );

  const pendingMarks = myTests.filter((t) => t.status === "Marks Pending").length;
  const upcomingTests = myTests.filter((t) => t.status === "Scheduled" || t.status === "Marks Pending").slice(0, 4);

  const recentAnnouncements = React.useMemo(
    () =>
      db.announcements
        .filter((a) => a.audience === "Teachers" || a.audience === "All Students" || (a.targetBatchId && assignedBatchIds.includes(a.targetBatchId)))
        .slice(0, 4),
    [db.announcements, assignedBatchIds]
  );

  const batchMap = new Map(db.batches.map((b) => [b.id, b]));

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Good day, ${teacher?.name ?? user?.name}`}
        description={`${teacher?.subjects.join(", ")} Department · ${assignedBatches.length} assigned batches`}
        actions={
          <>
            <Button variant="outline" asChild>
              <Link href="/teacher/tests">
                <FileSpreadsheet className="h-4 w-4" /> Enter Marks
              </Link>
            </Button>
            <Button asChild>
              <Link href="/teacher/attendance">
                <ClipboardCheck className="h-4 w-4" /> Take Attendance
              </Link>
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Assigned Batches" value={assignedBatches.length} icon={Layers} highlight />
        <StatCard label="Total Students" value={myStudentsCount} subtext="Across your batches" icon={GraduationCap} />
        <StatCard label="Classes Today" value={todaySchedule.length} subtext="Next active day: Mon" icon={CalendarDays} />
        <StatCard label="Pending Marks Entry" value={pendingMarks} trendType={pendingMarks > 0 ? "negative" : "positive"} icon={FileSpreadsheet} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <Card className="lg:col-span-6">
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <CardTitle>Today&apos;s Schedule</CardTitle>
            <Link href="/teacher/schedule" className="text-xs font-medium text-primary inline-flex items-center gap-1">
              Full week <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {todaySchedule.map((slot) => (
              <div
                key={slot.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-border border-l-[3px] border-l-primary bg-background p-3.5"
              >
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {slot.subject} — {batchMap.get(slot.batchId)?.name}
                  </p>
                  <p className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3 text-primary" />
                      {formatTime12h(slot.startTime)} – {formatTime12h(slot.endTime)}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3" /> {slot.classroom}
                    </span>
                  </p>
                </div>
                <Button variant="soft" size="sm" asChild>
                  <Link href="/teacher/attendance">Attendance</Link>
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="lg:col-span-6">
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <CardTitle>Assigned Batches</CardTitle>
            <Link href="/teacher/batches" className="text-xs font-medium text-primary inline-flex items-center gap-1">
              View students <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {assignedBatches.map((b) => {
              const count = db.students.filter((s) => s.batchId === b.id).length;
              return (
                <div
                  key={b.id}
                  className="flex items-center justify-between rounded-md border border-border p-3.5"
                >
                  <div>
                    <p className="text-sm font-semibold text-foreground">{b.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {b.course} · {b.room} · {b.scheduleSummary}
                    </p>
                  </div>
                  <div className="text-right shrink-0 ml-3">
                    <p className="text-sm font-semibold text-accent-foreground">{count} students</p>
                    <p className="text-[10px] font-mono text-muted-foreground">{b.code}</p>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        <Card className="lg:col-span-6">
          <CardHeader className="pb-3"><CardTitle>Upcoming & Pending Tests</CardTitle></CardHeader>
          <CardContent className="space-y-2.5">
            {upcomingTests.map((t) => (
              <div
                key={t.id}
                className="flex items-center justify-between gap-2 rounded-md border border-border p-3 text-xs"
              >
                <div className="min-w-0">
                  <p className="font-semibold text-foreground truncate">{t.name}</p>
                  <p className="text-muted-foreground">
                    {batchMap.get(t.batchId)?.name} · {formatDate(t.date)}
                  </p>
                </div>
                <StatusBadge status={t.status} />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="lg:col-span-6">
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <CardTitle>Recent Announcements</CardTitle>
            <Link href="/teacher/announcements" className="text-xs font-medium text-primary">
              All
            </Link>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {recentAnnouncements.map((a) => (
              <div key={a.id} className="flex items-start gap-2.5 border-b border-border pb-2.5 last:border-0 last:pb-0">
                <Megaphone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-foreground truncate">{a.title}</p>
                  <p className="text-[11px] text-muted-foreground line-clamp-1">{a.description}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
