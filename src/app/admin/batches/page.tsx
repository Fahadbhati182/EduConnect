"use client";

import * as React from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, Layers, Pencil, Plus, Trash2, Users } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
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
import { CLASSROOMS, COURSES, SUBJECTS } from "@/lib/constants";
import { batchSchema, type BatchFormValues } from "@/lib/validations";
import { useAppData } from "@/contexts/app-data-context";
import { formatDate, todayISO } from "@/lib/utils";
import type { Batch } from "@/types";

export default function AdminBatchesPage() {
  const { db, addBatch, updateBatch, deleteBatch } = useAppData();
  const [open, setOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<Batch | null>(null);
  const [deleting, setDeleting] = React.useState<Batch | null>(null);

  const teacherMap = React.useMemo(
    () => new Map(db.teachers.map((t) => [t.id, t])),
    [db.teachers]
  );

  const form = useForm<BatchFormValues>({
    resolver: zodResolver(batchSchema),
    defaultValues: {
      name: "",
      code: "",
      course: COURSES[0],
      teacherId: db.teachers[0]?.id ?? "",
      subjects: ["Physics", "Chemistry", "Mathematics"],
      capacity: 30,
      startDate: todayISO(),
      endDate: "2027-05-15",
      room: CLASSROOMS[0],
      scheduleSummary: "Mon–Sat · 08:00 AM – 11:30 AM",
      status: "Active",
    },
  });

  const openModal = (batch: Batch | null) => {
    setEditing(batch);
    if (batch) {
      form.reset({
        name: batch.name,
        code: batch.code,
        course: batch.course,
        teacherId: batch.teacherId,
        subjects: batch.subjects,
        capacity: batch.capacity,
        startDate: batch.startDate,
        endDate: batch.endDate,
        room: batch.room,
        scheduleSummary: batch.scheduleSummary,
        status: batch.status,
      });
    } else {
      form.reset({
        name: "",
        code: "",
        course: COURSES[0],
        teacherId: db.teachers[0]?.id ?? "",
        subjects: ["Physics", "Chemistry", "Mathematics"],
        capacity: 30,
        startDate: todayISO(),
        endDate: "2027-05-15",
        room: CLASSROOMS[0],
        scheduleSummary: "Mon–Sat · 08:00 AM – 11:30 AM",
        status: "Active",
      });
    }
    setOpen(true);
  };

  const toggleSubject = (s: string) => {
    const cur = form.getValues("subjects");
    form.setValue(
      "subjects",
      cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s],
      { shouldValidate: true }
    );
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Batch Management"
        description="Organize courses into batches, assign faculty, and track seat capacity."
        actions={
          <Button onClick={() => openModal(null)}>
            <Plus className="h-4 w-4" /> Create Batch
          </Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {db.batches.map((b) => {
          const enrolled = db.students.filter((s) => s.batchId === b.id).length;
          const pct = Math.min(100, Math.round((enrolled / b.capacity) * 100));
          const teacher = teacherMap.get(b.teacherId);

          return (
            <Card key={b.id} className="flex flex-col hover:shadow-card-hover transition-shadow">
              <CardContent className="p-5 flex-1 flex flex-col">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-accent-soft text-primary">
                      <Layers className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <Link
                        href={`/admin/batches/${b.id}`}
                        className="block truncate text-[15px] font-semibold text-foreground hover:text-primary"
                      >
                        {b.name}
                      </Link>
                      <p className="text-[11px] font-mono text-accent-foreground">{b.code}</p>
                    </div>
                  </div>
                  <StatusBadge status={b.status} />
                </div>

                <div className="mt-4 space-y-2 text-xs text-muted-foreground">
                  <p><strong className="text-foreground">Course:</strong> {b.course}</p>
                  <p><strong className="text-foreground">Lead Faculty:</strong> {teacher?.name ?? "—"}</p>
                  <p><strong className="text-foreground">Schedule:</strong> {b.scheduleSummary}</p>
                  <p><strong className="text-foreground">Duration:</strong> {formatDate(b.startDate)} – {formatDate(b.endDate)}</p>
                </div>

                {/* Capacity Indicator */}
                <div className="mt-4 pt-3 border-t border-border">
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="inline-flex items-center gap-1 text-muted-foreground">
                      <Users className="h-3.5 w-3.5" /> Enrolled Capacity
                    </span>
                    <span className="font-semibold text-foreground">
                      {enrolled} / {b.capacity} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full rounded-full bg-primary transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 pt-2">
                  <Button variant="outline" size="sm" asChild className="flex-1">
                    <Link href={`/admin/batches/${b.id}`}>
                      <Eye className="h-3.5 w-3.5" /> View Details
                    </Link>
                  </Button>
                  <Button variant="ghost" size="icon-sm" onClick={() => openModal(b)}>
                    <Pencil className="h-3.5 w-3.5 text-muted-foreground" />
                  </Button>
                  <Button variant="ghost" size="icon-sm" onClick={() => setDeleting(b)}>
                    <Trash2 className="h-3.5 w-3.5 text-destructive" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle>{editing ? "Edit Batch" : "Create New Batch"}</DialogTitle>
            <DialogDescription>Set course details, lead teacher, capacity, and room.</DialogDescription>
          </DialogHeader>
          <form
            onSubmit={form.handleSubmit((vals) => {
              if (editing) {
                updateBatch(editing.id, vals);
                toast.success("Batch updated.");
              } else {
                addBatch(vals);
                toast.success("Batch created.");
              }
              setOpen(false);
            })}
            className="space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Batch Name *</Label>
                <Input placeholder="e.g. JEE Advanced Alpha" {...form.register("name")} />
              </div>
              <div className="space-y-1.5">
                <Label>Batch Code *</Label>
                <Input placeholder="e.g. JEE-A26" {...form.register("code")} />
              </div>
              <div className="space-y-1.5">
                <Label>Course</Label>
                <Select value={form.watch("course")} onValueChange={(v) => form.setValue("course", v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {COURSES.map((c) => (
                      <SelectItem key={c} value={c}>{c}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Lead Teacher</Label>
                <Select value={form.watch("teacherId")} onValueChange={(v) => form.setValue("teacherId", v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {db.teachers.map((t) => (
                      <SelectItem key={t.id} value={t.id}>{t.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Capacity</Label>
                <Input type="number" {...form.register("capacity")} />
              </div>
              <div className="space-y-1.5">
                <Label>Classroom</Label>
                <Select value={form.watch("room")} onValueChange={(v) => form.setValue("room", v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {CLASSROOMS.map((r) => (
                      <SelectItem key={r} value={r}>{r}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Start Date</Label>
                <Input type="date" {...form.register("startDate")} />
              </div>
              <div className="space-y-1.5">
                <Label>End Date</Label>
                <Input type="date" {...form.register("endDate")} />
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <Label>Schedule Summary</Label>
                <Input placeholder="Mon–Sat · 08:00 AM – 12:00 PM" {...form.register("scheduleSummary")} />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Subjects *</Label>
              <div className="flex flex-wrap gap-3 rounded-md border border-border p-3">
                {SUBJECTS.map((s) => (
                  <label key={s} className="flex items-center gap-2 text-xs cursor-pointer">
                    <Checkbox
                      checked={form.watch("subjects").includes(s)}
                      onCheckedChange={() => toggleSubject(s)}
                    />
                    {s}
                  </label>
                ))}
              </div>
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
              <Button type="submit">{editing ? "Save Changes" : "Create Batch"}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={Boolean(deleting)}
        onOpenChange={(open) => !open && setDeleting(null)}
        title="Delete batch?"
        description={`Are you sure you want to delete ${deleting?.name ?? "this batch"}?`}
        confirmLabel="Delete Batch"
        onConfirm={() => {
          if (deleting) {
            deleteBatch(deleting.id);
            toast.success("Batch deleted.");
          }
        }}
      />
    </div>
  );
}
