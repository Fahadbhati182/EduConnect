"use client";

import * as React from "react";
import Link from "next/link";
import type { ColumnDef } from "@tanstack/react-table";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, Pencil, Plus, Power } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/page-header";
import { DataTable } from "@/components/shared/data-table";
import { StatusBadge } from "@/components/shared/status-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
import { SUBJECTS } from "@/lib/constants";
import { teacherSchema, type TeacherFormValues } from "@/lib/validations";
import { useAppData } from "@/contexts/app-data-context";
import { todayISO } from "@/lib/utils";
import type { Teacher } from "@/types";

export default function AdminTeachersPage() {
  const { db, addTeacher, updateTeacher } = useAppData();
  const [open, setOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<Teacher | null>(null);

  const batchMap = React.useMemo(
    () => new Map(db.batches.map((b) => [b.id, b])),
    [db.batches]
  );

  const form = useForm<TeacherFormValues>({
    resolver: zodResolver(teacherSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      qualification: "",
      experienceYears: 5,
      subjects: ["Physics"],
      assignedBatchIds: [],
      joiningDate: todayISO(),
      status: "Active",
    },
  });

  const openModal = (teacher: Teacher | null) => {
    setEditing(teacher);
    if (teacher) {
      form.reset({
        name: teacher.name,
        email: teacher.email,
        phone: teacher.phone,
        qualification: teacher.qualification,
        experienceYears: teacher.experienceYears,
        subjects: teacher.subjects,
        assignedBatchIds: teacher.assignedBatchIds,
        joiningDate: teacher.joiningDate,
        status: teacher.status,
      });
    } else {
      form.reset({
        name: "",
        email: "",
        phone: "",
        qualification: "",
        experienceYears: 5,
        subjects: ["Physics"],
        assignedBatchIds: [],
        joiningDate: todayISO(),
        status: "Active",
      });
    }
    setOpen(true);
  };

  const toggleItem = (field: "subjects" | "assignedBatchIds", value: string) => {
    const current = form.getValues(field);
    const next = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    form.setValue(field, next, { shouldValidate: true });
  };

  const columns = React.useMemo<ColumnDef<Teacher>[]>(
    () => [
      {
        accessorKey: "id",
        header: "Teacher ID",
        cell: ({ row }) => (
          <Link
            href={`/admin/teachers/${row.original.id}`}
            className="font-mono text-xs font-semibold text-accent-foreground hover:underline"
          >
            {row.original.id}
          </Link>
        ),
      },
      {
        accessorKey: "name",
        header: "Teacher Name",
        cell: ({ row }) => (
          <div>
            <Link
              href={`/admin/teachers/${row.original.id}`}
              className="font-medium text-foreground hover:text-primary"
            >
              {row.original.name}
            </Link>
            <p className="text-[11px] text-muted-foreground">{row.original.qualification}</p>
          </div>
        ),
      },
      { accessorKey: "email", header: "Email" },
      { accessorKey: "phone", header: "Phone" },
      {
        accessorKey: "subjects",
        header: "Subjects",
        cell: ({ row }) => (
          <div className="flex flex-wrap gap-1">
            {row.original.subjects.map((s) => (
              <Badge key={s} variant="neutral">{s}</Badge>
            ))}
          </div>
        ),
      },
      {
        accessorKey: "assignedBatchIds",
        header: "Assigned Batches",
        cell: ({ row }) => (
          <div className="flex flex-wrap gap-1">
            {row.original.assignedBatchIds.length === 0 ? (
              <span className="text-xs text-muted-foreground">Unassigned</span>
            ) : (
              row.original.assignedBatchIds.map((bid) => (
                <Badge key={bid} variant="default">
                  {batchMap.get(bid)?.code ?? bid}
                </Badge>
              ))
            )}
          </div>
        ),
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => <StatusBadge status={row.original.status} />,
      },
      {
        id: "actions",
        header: "Actions",
        enableSorting: false,
        cell: ({ row }) => {
          const t = row.original;
          return (
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon-sm" asChild title="View profile">
                <Link href={`/admin/teachers/${t.id}`}>
                  <Eye className="h-3.5 w-3.5 text-muted-foreground" />
                </Link>
              </Button>
              <Button variant="ghost" size="icon-sm" title="Edit" onClick={() => openModal(t)}>
                <Pencil className="h-3.5 w-3.5 text-muted-foreground" />
              </Button>
              <Button
                variant="ghost"
                size="icon-sm"
                title={t.status === "Active" ? "Deactivate" : "Activate"}
                onClick={() => {
                  const next = t.status === "Active" ? "Inactive" : "Active";
                  updateTeacher(t.id, { status: next });
                  toast.success(`${t.name} marked as ${next}.`);
                }}
              >
                <Power className={`h-3.5 w-3.5 ${t.status === "Active" ? "text-success" : "text-muted-foreground"}`} />
              </Button>
            </div>
          );
        },
      },
    ],
    [batchMap, updateTeacher]
  );

  return (
    <div className="space-y-5">
      <PageHeader
        title="Teacher Management"
        description="Manage faculty directory, subject allocations, and batch assignments."
        actions={
          <Button onClick={() => openModal(null)}>
            <Plus className="h-4 w-4" /> Add Teacher
          </Button>
        }
      />

      <DataTable
        columns={columns}
        data={db.teachers}
        searchPlaceholder="Search by name, email, or subject…"
      />

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle>{editing ? "Edit Faculty Member" : "Add New Teacher"}</DialogTitle>
            <DialogDescription>
              Assign subjects and teaching batches for this faculty profile.
            </DialogDescription>
          </DialogHeader>
          <form
            onSubmit={form.handleSubmit((vals) => {
              if (editing) {
                updateTeacher(editing.id, vals);
                toast.success("Teacher profile updated.");
              } else {
                addTeacher(vals);
                toast.success("New teacher added.");
              }
              setOpen(false);
            })}
            className="space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Full Name *</Label>
                <Input placeholder="Dr. / Prof. Name" {...form.register("name")} />
              </div>
              <div className="space-y-1.5">
                <Label>Email *</Label>
                <Input placeholder="faculty@emberacademy.in" {...form.register("email")} />
              </div>
              <div className="space-y-1.5">
                <Label>Phone *</Label>
                <Input placeholder="+91 98200 00000" {...form.register("phone")} />
              </div>
              <div className="space-y-1.5">
                <Label>Qualification *</Label>
                <Input placeholder="M.Sc. Physics / Ph.D." {...form.register("qualification")} />
              </div>
              <div className="space-y-1.5">
                <Label>Experience (years)</Label>
                <Input type="number" {...form.register("experienceYears")} />
              </div>
              <div className="space-y-1.5">
                <Label>Joining Date</Label>
                <Input type="date" {...form.register("joiningDate")} />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Assigned Subjects *</Label>
              <div className="flex flex-wrap gap-3 rounded-md border border-border p-3">
                {SUBJECTS.map((subj) => (
                  <label key={subj} className="flex items-center gap-2 text-xs cursor-pointer">
                    <Checkbox
                      checked={form.watch("subjects").includes(subj)}
                      onCheckedChange={() => toggleItem("subjects", subj)}
                    />
                    {subj}
                  </label>
                ))}
              </div>
              {form.formState.errors.subjects && (
                <p className="text-xs text-destructive">{form.formState.errors.subjects.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label>Assigned Batches</Label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 rounded-md border border-border p-3">
                {db.batches.map((b) => (
                  <label key={b.id} className="flex items-center gap-2 text-xs cursor-pointer">
                    <Checkbox
                      checked={form.watch("assignedBatchIds").includes(b.id)}
                      onCheckedChange={() => toggleItem("assignedBatchIds", b.id)}
                    />
                    <span>{b.name} <span className="text-muted-foreground">({b.code})</span></span>
                  </label>
                ))}
              </div>
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
              <Button type="submit">{editing ? "Save Changes" : "Add Teacher"}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
