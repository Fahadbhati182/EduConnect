"use client";

import * as React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Calendar, Mail, Phone } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { TimetableGrid } from "@/components/shared/timetable-grid";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useAppData } from "@/contexts/app-data-context";
import { formatDate, getInitials } from "@/lib/utils";

export default function AdminTeacherDetailPage() {
  const params = useParams<{ id: string }>();
  const { db } = useAppData();

  const teacher = db.teachers.find((t) => t.id === params.id);
  const assignedBatches = teacher
    ? db.batches.filter((b) => teacher.assignedBatchIds.includes(b.id))
    : [];
  const slots = teacher
    ? db.timetable.filter((s) => s.teacherId === teacher.id)
    : [];

  if (!teacher) {
    return (
      <div className="space-y-4">
        <Button variant="outline" asChild>
          <Link href="/admin/teachers">
            <ArrowLeft className="h-4 w-4" /> Back to Teachers
          </Link>
        </Button>
        <Card className="p-8 text-center text-sm text-muted-foreground">Teacher not found.</Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Button variant="ghost" size="sm" asChild>
        <Link href="/admin/teachers">
          <ArrowLeft className="h-4 w-4" /> Teachers
        </Link>
      </Button>

      <div className="flex flex-col gap-4 rounded-lg border border-border bg-card p-5 shadow-card sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <Avatar className="h-14 w-14">
            <AvatarFallback className="text-base font-bold">
              {getInitials(teacher.name)}
            </AvatarFallback>
          </Avatar>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-semibold text-foreground">{teacher.name}</h1>
              <StatusBadge status={teacher.status} />
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              {teacher.id} · {teacher.qualification} · {teacher.experienceYears} yrs experience
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-1 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-2"><Mail className="h-3.5 w-3.5 text-primary" />{teacher.email}</span>
          <span className="inline-flex items-center gap-2"><Phone className="h-3.5 w-3.5 text-primary" />{teacher.phone}</span>
          <span className="inline-flex items-center gap-2"><Calendar className="h-3.5 w-3.5 text-primary" />Joined {formatDate(teacher.joiningDate)}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader><CardTitle>Assigned Subjects</CardTitle></CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {teacher.subjects.map((s) => (
              <Badge key={s} variant="default" className="px-3 py-1 text-xs">{s}</Badge>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Assigned Batches ({assignedBatches.length})</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            {assignedBatches.map((b) => (
              <Link
                key={b.id}
                href={`/admin/batches/${b.id}`}
                className="flex items-center justify-between rounded-md border border-border px-3 py-2 text-xs hover:border-accent-border hover:bg-accent-soft/30"
              >
                <span className="font-medium text-foreground">{b.name}</span>
                <span className="font-mono text-accent-foreground">{b.code}</span>
              </Link>
            ))}
          </CardContent>
        </Card>
      </div>

      <div>
        <PageHeader title="Weekly Teaching Schedule" description={`${slots.length} weekly lectures assigned.`} />
        <TimetableGrid slots={slots} batches={db.batches} teachers={db.teachers} />
      </div>
    </div>
  );
}
