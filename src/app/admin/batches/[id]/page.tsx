"use client";

import * as React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { TimetableGrid } from "@/components/shared/timetable-grid";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAppData } from "@/contexts/app-data-context";
import { computeFeeStatus, formatDate } from "@/lib/utils";

export default function AdminBatchDetailPage() {
  const params = useParams<{ id: string }>();
  const { db, updateStudent } = useAppData();
  const [studentToAdd, setStudentToAdd] = React.useState("");

  const batch = db.batches.find((b) => b.id === params.id);
  const teacher = batch ? db.teachers.find((t) => t.id === batch.teacherId) : undefined;
  const students = batch ? db.students.filter((s) => s.batchId === batch.id) : [];
  const otherStudents = batch ? db.students.filter((s) => s.batchId !== batch.id) : [];
  const slots = batch ? db.timetable.filter((s) => s.batchId === batch.id) : [];

  if (!batch) {
    return (
      <div className="space-y-4">
        <Button variant="outline" asChild>
          <Link href="/admin/batches">
            <ArrowLeft className="h-4 w-4" /> Back to Batches
          </Link>
        </Button>
        <Card className="p-8 text-center text-sm text-muted-foreground">Batch not found.</Card>
      </div>
    );
  }

  const capacityPct = Math.min(100, Math.round((students.length / batch.capacity) * 100));

  return (
    <div className="space-y-6">
      <Button variant="ghost" size="sm" asChild>
        <Link href="/admin/batches">
          <ArrowLeft className="h-4 w-4" /> Batches
        </Link>
      </Button>

      <PageHeader
        title={batch.name}
        description={`${batch.code} · ${batch.course} · ${batch.room}`}
        actions={<StatusBadge status={batch.status} className="h-8 px-3 text-xs" />}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="md:col-span-2">
          <CardHeader><CardTitle>Batch Overview</CardTitle></CardHeader>
          <CardContent className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <p className="text-muted-foreground">Lead Teacher</p>
              <p className="mt-0.5 font-medium text-foreground">{teacher?.name ?? "—"}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Start Date</p>
              <p className="mt-0.5 font-medium text-foreground">{formatDate(batch.startDate)}</p>
            </div>
            <div>
              <p className="text-muted-foreground">End Date</p>
              <p className="mt-0.5 font-medium text-foreground">{formatDate(batch.endDate)}</p>
            </div>
            <div className="col-span-2 sm:col-span-3">
              <p className="text-muted-foreground mb-1.5">Subjects</p>
              <div className="flex flex-wrap gap-1.5">
                {batch.subjects.map((s) => (
                  <Badge key={s} variant="default">{s}</Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Capacity</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <p className="text-3xl font-semibold text-accent-foreground">
              {students.length} <span className="text-base font-normal text-muted-foreground">/ {batch.capacity}</span>
            </p>
            <div className="h-2.5 w-full rounded-full bg-muted overflow-hidden">
              <div className="h-full rounded-full bg-primary" style={{ width: `${capacityPct}%` }} />
            </div>
            <p className="text-xs text-muted-foreground">
              {Math.max(0, batch.capacity - students.length)} seats remaining
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <CardTitle>Enrolled Students ({students.length})</CardTitle>
          <div className="flex items-center gap-2">
            <Select value={studentToAdd} onValueChange={setStudentToAdd}>
              <SelectTrigger className="w-[210px]">
                <SelectValue placeholder="Transfer student into batch…" />
              </SelectTrigger>
              <SelectContent>
                {otherStudents.map((s) => (
                  <SelectItem key={s.id} value={s.id}>
                    {s.name} ({s.id})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button
              size="sm"
              disabled={!studentToAdd}
              onClick={() => {
                updateStudent(studentToAdd, { batchId: batch.id });
                setStudentToAdd("");
                toast.success("Student transferred into batch.");
              }}
            >
              <Plus className="h-3.5 w-3.5" /> Add
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-y border-border bg-background text-[11px] uppercase text-muted-foreground">
                <tr>
                  <th className="px-5 py-2.5">Student</th>
                  <th className="px-4 py-2.5">Roll No.</th>
                  <th className="px-4 py-2.5">Phone</th>
                  <th className="px-4 py-2.5">Fee Status</th>
                  <th className="px-5 py-2.5">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {students.map((s) => (
                  <tr key={s.id}>
                    <td className="px-5 py-3">
                      <Link href={`/admin/students/${s.id}`} className="font-medium text-foreground hover:text-primary">
                        {s.name}
                      </Link>
                    </td>
                    <td className="px-4 py-3 font-mono text-muted-foreground">{s.rollNumber}</td>
                    <td className="px-4 py-3 text-muted-foreground">{s.phone}</td>
                    <td className="px-4 py-3"><StatusBadge status={computeFeeStatus(s)} /></td>
                    <td className="px-5 py-3">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-destructive hover:bg-destructive-soft"
                        onClick={() => {
                          const fallback = otherStudents[0]?.batchId;
                          if (fallback) {
                            updateStudent(s.id, { batchId: "UNASSIGNED" });
                            toast.info(`${s.name} removed from ${batch.name}.`);
                          }
                        }}
                      >
                        <Trash2 className="h-3.5 w-3.5" /> Remove
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <div>
        <PageHeader title="Batch Timetable" />
        <TimetableGrid slots={slots} batches={db.batches} teachers={db.teachers} />
      </div>
    </div>
  );
}
