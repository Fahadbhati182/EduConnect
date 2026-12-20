"use client";

import * as React from "react";
import Link from "next/link";
import { ClipboardCheck, Users } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/contexts/auth-context";
import { useAppData } from "@/contexts/app-data-context";

export default function TeacherBatchesPage() {
  const { user } = useAuth();
  const { db } = useAppData();
  const teacherId = user?.linkedEntityId ?? "TCH-001";
  const teacher = db.teachers.find((t) => t.id === teacherId);
  const assignedBatches = db.batches.filter((b) =>
    (teacher?.assignedBatchIds ?? []).includes(b.id)
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Assigned Batches"
        description="View your allocated batches and enrolled student rosters."
      />

      <div className="space-y-5">
        {assignedBatches.map((batch) => {
          const students = db.students.filter((s) => s.batchId === batch.id);
          return (
            <Card key={batch.id}>
              <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <CardTitle>{batch.name}</CardTitle>
                    <Badge variant="default">{batch.code}</Badge>
                    <StatusBadge status={batch.status} />
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {batch.course} · {batch.room} · {batch.scheduleSummary}
                  </p>
                </div>
                <Button size="sm" asChild>
                  <Link href="/teacher/attendance">
                    <ClipboardCheck className="h-3.5 w-3.5" /> Take Attendance
                  </Link>
                </Button>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-y border-border bg-background text-[11px] uppercase text-muted-foreground">
                      <tr>
                        <th className="px-5 py-2.5">Roll No.</th>
                        <th className="px-4 py-2.5">Student Name</th>
                        <th className="px-4 py-2.5">Phone</th>
                        <th className="px-4 py-2.5">Parent Contact</th>
                        <th className="px-5 py-2.5">Attendance</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {students.map((s) => {
                        const recs = db.attendance.filter((a) => a.studentId === s.id);
                        const pres = recs.filter((a) => a.status === "Present").length;
                        const pct = recs.length ? Math.round((pres / recs.length) * 100) : 0;
                        return (
                          <tr key={s.id}>
                            <td className="px-5 py-2.5 font-mono text-muted-foreground">{s.rollNumber}</td>
                            <td className="px-4 py-2.5 font-medium text-foreground">{s.name}</td>
                            <td className="px-4 py-2.5 text-muted-foreground">{s.phone}</td>
                            <td className="px-4 py-2.5 text-muted-foreground">{s.parentContact}</td>
                            <td className="px-5 py-2.5 font-semibold text-accent-foreground">{pct}%</td>
                          </tr>
                        );
                      })}
                      {students.length === 0 && (
                        <tr>
                          <td colSpan={5} className="px-5 py-6 text-center text-muted-foreground">
                            <Users className="mx-auto mb-1 h-4 w-4 opacity-50" />
                            No students enrolled in this batch.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
