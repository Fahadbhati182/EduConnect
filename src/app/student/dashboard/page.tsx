"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileSpreadsheet,
  MapPin,
  Megaphone,
  TrendingUp,
} from "lucide-react";
import { StatCard } from "@/components/shared/stat-card";
import { StatusBadge } from "@/components/shared/status-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/contexts/auth-context";
import { useAppData } from "@/contexts/app-data-context";
import { calculatePercentage, formatDate, formatTime12h } from "@/lib/utils";

export default function StudentDashboardPage() {
  const { user } = useAuth();
  const { db } = useAppData();

  const studentId = user?.linkedEntityId ?? "STU-001";
  const student = db.students.find((s) => s.id === studentId);
  const batch = student ? db.batches.find((b) => b.id === student.batchId) : undefined;
  const teacherMap = new Map(db.teachers.map((t) => [t.id, t]));

  const attRecords = db.attendance.filter((a) => a.studentId === studentId);
  const present = attRecords.filter((a) => a.status === "Present").length;
  const late = attRecords.filter((a) => a.status === "Late").length;
  const attPct = attRecords.length
    ? Math.round(((present + late * 0.5) / attRecords.length) * 1000) / 10
    : 0;

  const myTests = db.tests.filter((t) => t.batchId === student?.batchId);
  const upcomingTests = myTests.filter((t) => t.status === "Scheduled");
  const completedResults = myTests
    .map((t) => {
      const m = t.marks.find((x) => x.studentId === studentId);
      if (!m || m.obtainedMarks === null) return null;
      return {
        id: t.id,
        name: t.name,
        subject: t.subject,
        date: t.date,
        obtained: m.obtainedMarks,
        max: t.maxMarks,
        pct: calculatePercentage(m.obtainedMarks, t.maxMarks),
      };
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const avgMarks = completedResults.length
    ? Math.round((completedResults.reduce((s, r) => s + r.pct, 0) / completedResults.length) * 10) / 10
    : 0;

  const todayClasses = db.timetable
    .filter((s) => s.batchId === student?.batchId && s.day === "Monday")
    .sort((a, b) => a.startTime.localeCompare(b.startTime));

  const recentMaterials = db.studyMaterials
    .filter((m) => m.batchId === student?.batchId)
    .slice(0, 3);

  const announcements = db.announcements
    .filter(
      (a) =>
        a.audience === "All Students" ||
        (a.audience === "Specific Batch" && a.targetBatchId === student?.batchId)
    )
    .slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Welcoming Banner */}
      <div className="rounded-lg border border-accent-border bg-accent-soft p-5 sm:p-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-accent-foreground">
              {formatDate("2026-12-20")}
            </p>
            <h1 className="mt-1 text-xl sm:text-2xl font-semibold text-foreground">
              Welcome back, {student?.name ?? user?.name}
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {student?.course} · Batch <strong className="text-foreground">{batch?.name}</strong> ({batch?.code})
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-md border border-accent-border bg-card px-3.5 py-2 text-xs font-medium text-accent-foreground self-start">
            <CalendarDays className="h-4 w-4" />
            Roll No: {student?.rollNumber}
          </div>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Attendance Percentage" value={`${attPct}%`} subtext={`${present} classes present`} icon={ClipboardCheck} highlight />
        <StatCard label="Upcoming Tests" value={upcomingTests.length} icon={FileSpreadsheet} />
        <StatCard label="Completed Tests" value={completedResults.length} icon={CheckCircle2} />
        <StatCard label="Average Marks" value={`${avgMarks}%`} trendType="positive" icon={TrendingUp} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <Card className="lg:col-span-6">
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <CardTitle>Today&apos;s Classes</CardTitle>
            <Link href="/student/timetable" className="text-xs font-medium text-primary inline-flex items-center gap-1">
              Timetable <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {todayClasses.map((slot) => (
              <div key={slot.id} className="rounded-md border border-border border-l-[3px] border-l-primary bg-background p-3">
                <p className="text-sm font-semibold text-foreground">{slot.subject}</p>
                <div className="mt-1 flex flex-wrap gap-3 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3 text-primary" />
                    {formatTime12h(slot.startTime)} – {formatTime12h(slot.endTime)}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3" /> {slot.classroom}
                  </span>
                  <span>{teacherMap.get(slot.teacherId)?.name}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="lg:col-span-6">
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <CardTitle>Recent Results</CardTitle>
            <Link href="/student/results" className="text-xs font-medium text-primary inline-flex items-center gap-1">
              All results <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {completedResults.slice(0, 3).map((r) => (
              <div key={r.id} className="flex items-center justify-between rounded-md border border-border p-3 text-xs">
                <div className="min-w-0">
                  <p className="font-semibold text-foreground truncate">{r.name}</p>
                  <p className="text-muted-foreground">{r.subject} · {formatDate(r.date)}</p>
                </div>
                <div className="text-right shrink-0 ml-3">
                  <p className="font-bold text-accent-foreground">{r.pct}%</p>
                  <p className="text-[11px] text-muted-foreground">{r.obtained}/{r.max}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="lg:col-span-4">
          <CardHeader className="pb-3"><CardTitle>Upcoming Tests</CardTitle></CardHeader>
          <CardContent className="space-y-2.5">
            {upcomingTests.map((t) => (
              <div key={t.id} className="flex items-start justify-between gap-2 rounded-md border border-border p-3 text-xs">
                <div>
                  <p className="font-semibold text-foreground">{t.name}</p>
                  <p className="text-muted-foreground">{formatDate(t.date)} · {t.maxMarks} marks</p>
                </div>
                <StatusBadge status="Scheduled" />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="lg:col-span-4">
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <CardTitle>Study Materials</CardTitle>
            <Link href="/student/study-materials" className="text-xs font-medium text-primary">View all</Link>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {recentMaterials.map((m) => (
              <div key={m.id} className="flex items-start gap-2.5 border-b border-border pb-2.5 last:border-0 last:pb-0 text-xs">
                <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div className="min-w-0">
                  <p className="font-medium text-foreground truncate">{m.title}</p>
                  <p className="text-[11px] text-muted-foreground">{m.subject} · {m.fileType} · {m.fileSize}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="lg:col-span-4">
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <CardTitle>Announcements</CardTitle>
            <Link href="/student/announcements" className="text-xs font-medium text-primary">All</Link>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {announcements.map((a) => (
              <div key={a.id} className="flex items-start gap-2.5 border-b border-border pb-2.5 last:border-0 last:pb-0 text-xs">
                <Megaphone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div className="min-w-0">
                  <p className="font-medium text-foreground truncate">{a.title}</p>
                  <p className="text-[11px] text-muted-foreground">{formatDate(a.publishDate)}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
