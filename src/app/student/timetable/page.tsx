"use client";

import * as React from "react";
import { PageHeader } from "@/components/shared/page-header";
import { TimetableGrid } from "@/components/shared/timetable-grid";
import { useAuth } from "@/contexts/auth-context";
import { useAppData } from "@/contexts/app-data-context";

export default function StudentTimetablePage() {
  const { user } = useAuth();
  const { db } = useAppData();

  const student = db.students.find((s) => s.id === (user?.linkedEntityId ?? "STU-001"));
  const batch = student ? db.batches.find((b) => b.id === student.batchId) : undefined;
  const slots = React.useMemo(
    () => db.timetable.filter((s) => s.batchId === student?.batchId),
    [db.timetable, student]
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Weekly Timetable"
        description={`${batch?.name ?? "Your Batch"} (${batch?.code ?? ""}) · Monday to Saturday schedule`}
      />
      <TimetableGrid slots={slots} batches={db.batches} teachers={db.teachers} />
    </div>
  );
}
