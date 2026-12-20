"use client";

import * as React from "react";
import { PageHeader } from "@/components/shared/page-header";
import { TimetableGrid } from "@/components/shared/timetable-grid";
import { useAuth } from "@/contexts/auth-context";
import { useAppData } from "@/contexts/app-data-context";

export default function TeacherSchedulePage() {
  const { user } = useAuth();
  const { db } = useAppData();
  const teacherId = user?.linkedEntityId ?? "TCH-001";
  const mySlots = React.useMemo(
    () => db.timetable.filter((s) => s.teacherId === teacherId),
    [db.timetable, teacherId]
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Weekly Schedule"
        description={`${mySlots.length} lectures scheduled across Monday–Saturday.`}
      />
      <TimetableGrid slots={mySlots} batches={db.batches} teachers={db.teachers} />
    </div>
  );
}
