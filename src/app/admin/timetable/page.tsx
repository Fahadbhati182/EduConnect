"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/page-header";
import { TimetableGrid } from "@/components/shared/timetable-grid";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CLASSROOMS, DAYS_OF_WEEK, SUBJECTS, TIME_SLOTS } from "@/lib/constants";
import { timetableSlotSchema, type TimetableSlotFormValues } from "@/lib/validations";
import { useAppData } from "@/contexts/app-data-context";
import type { TimetableSlot } from "@/types";

export default function AdminTimetablePage() {
  const { db, addTimetableSlot, updateTimetableSlot, deleteTimetableSlot } =
    useAppData();
  const [batchFilter, setBatchFilter] = React.useState("All");
  const [open, setOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<TimetableSlot | null>(null);
  const [deleting, setDeleting] = React.useState<TimetableSlot | null>(null);

  const form = useForm<TimetableSlotFormValues>({
    resolver: zodResolver(timetableSlotSchema),
    defaultValues: {
      day: "Monday",
      startTime: "08:00",
      endTime: "09:30",
      batchId: db.batches[0]?.id ?? "",
      subject: SUBJECTS[0],
      teacherId: db.teachers[0]?.id ?? "",
      classroom: CLASSROOMS[0],
    },
  });

  const openModal = (slot: TimetableSlot | null) => {
    setEditing(slot);
    if (slot) {
      form.reset({
        day: slot.day,
        startTime: slot.startTime,
        endTime: slot.endTime,
        batchId: slot.batchId,
        subject: slot.subject,
        teacherId: slot.teacherId,
        classroom: slot.classroom,
      });
    } else {
      form.reset({
        day: "Monday",
        startTime: "08:00",
        endTime: "09:30",
        batchId: batchFilter !== "All" ? batchFilter : db.batches[0]?.id ?? "",
        subject: SUBJECTS[0],
        teacherId: db.teachers[0]?.id ?? "",
        classroom: CLASSROOMS[0],
      });
    }
    setOpen(true);
  };

  const filteredSlots = React.useMemo(
    () =>
      batchFilter === "All"
        ? db.timetable
        : db.timetable.filter((s) => s.batchId === batchFilter),
    [db.timetable, batchFilter]
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Weekly Timetable"
        description="Manage Monday–Saturday class schedules, rooms, and faculty allocations."
        actions={
          <>
            <Select value={batchFilter} onValueChange={setBatchFilter}>
              <SelectTrigger className="w-[195px]">
                <SelectValue placeholder="Filter by batch" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Batches</SelectItem>
                {db.batches.map((b) => (
                  <SelectItem key={b.id} value={b.id}>{b.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button onClick={() => openModal(null)}>
              <Plus className="h-4 w-4" /> Add Class
            </Button>
          </>
        }
      />

      <TimetableGrid
        slots={filteredSlots}
        batches={db.batches}
        teachers={db.teachers}
        editable
        onEdit={openModal}
        onDelete={setDeleting}
      />

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{editing ? "Edit Class Slot" : "Schedule Class"}</DialogTitle>
            <DialogDescription>Assign batch, subject, faculty, day, and classroom.</DialogDescription>
          </DialogHeader>
          <form
            onSubmit={form.handleSubmit((vals) => {
              if (editing) {
                updateTimetableSlot(editing.id, vals);
                toast.success("Schedule updated.");
              } else {
                addTimetableSlot(vals);
                toast.success("Class added to timetable.");
              }
              setOpen(false);
            })}
            className="space-y-4"
          >
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5 col-span-2">
                <Label>Day</Label>
                <Select
                  value={form.watch("day")}
                  onValueChange={(v) =>
                    form.setValue("day", v as TimetableSlotFormValues["day"])
                  }
                >
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {DAYS_OF_WEEK.map((d) => (
                      <SelectItem key={d} value={d}>{d}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Start Time</Label>
                <Select value={form.watch("startTime")} onValueChange={(v) => form.setValue("startTime", v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {TIME_SLOTS.map((t) => (
                      <SelectItem key={t} value={t}>{t}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>End Time</Label>
                <Select value={form.watch("endTime")} onValueChange={(v) => form.setValue("endTime", v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {TIME_SLOTS.map((t) => (
                      <SelectItem key={t} value={t}>{t}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5 col-span-2">
                <Label>Batch</Label>
                <Select value={form.watch("batchId")} onValueChange={(v) => form.setValue("batchId", v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {db.batches.map((b) => (
                      <SelectItem key={b.id} value={b.id}>{b.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Subject</Label>
                <Select value={form.watch("subject")} onValueChange={(v) => form.setValue("subject", v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {SUBJECTS.map((s) => (
                      <SelectItem key={s} value={s}>{s}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Classroom</Label>
                <Select value={form.watch("classroom")} onValueChange={(v) => form.setValue("classroom", v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {CLASSROOMS.map((r) => (
                      <SelectItem key={r} value={r}>{r}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5 col-span-2">
                <Label>Teacher</Label>
                <Select value={form.watch("teacherId")} onValueChange={(v) => form.setValue("teacherId", v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {db.teachers.map((t) => (
                      <SelectItem key={t.id} value={t.id}>{t.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
              <Button type="submit">{editing ? "Save Slot" : "Add Class"}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={Boolean(deleting)}
        onOpenChange={(open) => !open && setDeleting(null)}
        title="Remove class from timetable?"
        description={`Delete ${deleting?.subject} on ${deleting?.day}?`}
        confirmLabel="Remove"
        onConfirm={() => {
          if (deleting) {
            deleteTimetableSlot(deleting.id);
            toast.success("Class removed from schedule.");
          }
        }}
      />
    </div>
  );
}
