"use client";

import * as React from "react";
import Link from "next/link";
import type { ColumnDef } from "@tanstack/react-table";
import { Eye, Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/page-header";
import { DataTable } from "@/components/shared/data-table";
import { StatusBadge } from "@/components/shared/status-badge";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { StudentFormModal } from "@/components/forms/student-form-modal";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAppData } from "@/contexts/app-data-context";
import { computeFeeStatus, formatDate } from "@/lib/utils";
import type { Student } from "@/types";

export default function AdminStudentsPage() {
  const { db, addStudent, updateStudent, deleteStudent } = useAppData();
  const [batchFilter, setBatchFilter] = React.useState("All");
  const [feeFilter, setFeeFilter] = React.useState("All");
  const [formOpen, setFormOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<Student | null>(null);
  const [deleting, setDeleting] = React.useState<Student | null>(null);

  const batchMap = React.useMemo(
    () => new Map(db.batches.map((b) => [b.id, b])),
    [db.batches]
  );

  const filtered = React.useMemo(
    () =>
      db.students.filter((s) => {
        if (batchFilter !== "All" && s.batchId !== batchFilter) return false;
        if (feeFilter !== "All" && computeFeeStatus(s) !== feeFilter) return false;
        return true;
      }),
    [db.students, batchFilter, feeFilter]
  );

  const columns = React.useMemo<ColumnDef<Student>[]>(
    () => [
      {
        accessorKey: "id",
        header: "Student ID",
        cell: ({ row }) => (
          <Link
            href={`/admin/students/${row.original.id}`}
            className="font-mono text-xs font-semibold text-accent-foreground hover:underline"
          >
            {row.original.id}
          </Link>
        ),
      },
      {
        accessorKey: "name",
        header: "Student Name",
        cell: ({ row }) => (
          <div>
            <Link
              href={`/admin/students/${row.original.id}`}
              className="font-medium text-foreground hover:text-primary"
            >
              {row.original.name}
            </Link>
            <p className="text-[11px] text-muted-foreground">{row.original.rollNumber}</p>
          </div>
        ),
      },
      { accessorKey: "phone", header: "Phone" },
      { accessorKey: "course", header: "Course" },
      {
        accessorKey: "batchId",
        header: "Batch",
        cell: ({ row }) => (
          <span className="text-xs text-foreground">
            {batchMap.get(row.original.batchId)?.name ?? row.original.batchId}
          </span>
        ),
      },
      {
        accessorKey: "admissionDate",
        header: "Admission",
        cell: ({ row }) => (
          <span className="whitespace-nowrap text-xs text-muted-foreground">
            {formatDate(row.original.admissionDate)}
          </span>
        ),
      },
      {
        id: "feeStatus",
        header: "Fee Status",
        accessorFn: (row) => computeFeeStatus(row),
        cell: ({ row }) => <StatusBadge status={computeFeeStatus(row.original)} />,
      },
      {
        accessorKey: "accountStatus",
        header: "Status",
        cell: ({ row }) => <StatusBadge status={row.original.accountStatus} />,
      },
      {
        id: "actions",
        header: "Actions",
        enableSorting: false,
        cell: ({ row }) => {
          const student = row.original;
          return (
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon-sm" asChild title="View profile">
                <Link href={`/admin/students/${student.id}`}>
                  <Eye className="h-3.5 w-3.5 text-muted-foreground" />
                </Link>
              </Button>
              <Button
                variant="ghost"
                size="icon-sm"
                title="Edit student"
                onClick={() => {
                  setEditing(student);
                  setFormOpen(true);
                }}
              >
                <Pencil className="h-3.5 w-3.5 text-muted-foreground" />
              </Button>
              <Button
                variant="ghost"
                size="icon-sm"
                title="Delete student"
                onClick={() => setDeleting(student)}
              >
                <Trash2 className="h-3.5 w-3.5 text-destructive" />
              </Button>
            </div>
          );
        },
      },
    ],
    [batchMap]
  );

  return (
    <div className="space-y-5">
      <PageHeader
        title="Student Management"
        description={`${db.students.length} enrolled students across ${db.batches.length} batches.`}
        actions={
          <Button
            onClick={() => {
              setEditing(null);
              setFormOpen(true);
            }}
          >
            <Plus className="h-4 w-4" />
            Add Student
          </Button>
        }
      />

      <DataTable
        columns={columns}
        data={filtered}
        searchPlaceholder="Search by name, roll no., phone, or ID…"
        toolbar={
          <>
            <Select value={batchFilter} onValueChange={setBatchFilter}>
              <SelectTrigger className="w-[185px]">
                <SelectValue placeholder="All batches" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Batches</SelectItem>
                {db.batches.map((b) => (
                  <SelectItem key={b.id} value={b.id}>{b.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={feeFilter} onValueChange={setFeeFilter}>
              <SelectTrigger className="w-[145px]">
                <SelectValue placeholder="Fee status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Fee Status</SelectItem>
                <SelectItem value="Paid">Paid</SelectItem>
                <SelectItem value="Partial">Partial</SelectItem>
                <SelectItem value="Pending">Pending</SelectItem>
                <SelectItem value="Overdue">Overdue</SelectItem>
              </SelectContent>
            </Select>
          </>
        }
      />

      <StudentFormModal
        open={formOpen}
        onOpenChange={setFormOpen}
        batches={db.batches}
        initialStudent={editing}
        onSubmit={(values) => {
          if (editing) {
            updateStudent(editing.id, {
              name: values.name,
              dob: values.dob,
              gender: values.gender,
              phone: values.phone,
              email: values.email,
              parentName: values.parentName,
              parentContact: values.parentContact,
              address: values.address,
              course: values.course,
              batchId: values.batchId,
              admissionDate: values.admissionDate,
              totalFees: values.totalFees,
              discount: values.discount,
              nextDueDate: values.nextDueDate || editing.nextDueDate,
            });
            toast.success("Student profile updated.");
          } else {
            const st = addStudent({
              name: values.name,
              dob: values.dob,
              gender: values.gender,
              phone: values.phone,
              email: values.email,
              parentName: values.parentName,
              parentContact: values.parentContact,
              address: values.address,
              course: values.course,
              batchId: values.batchId,
              admissionDate: values.admissionDate,
              totalFees: values.totalFees,
              discount: values.discount,
              initialPayment: values.initialPayment,
              nextDueDate: values.nextDueDate || "2027-01-15",
              accountStatus: "Active",
            });
            toast.success(`${st.name} admitted (${st.id})!`);
          }
        }}
      />

      <ConfirmDialog
        open={Boolean(deleting)}
        onOpenChange={(open) => !open && setDeleting(null)}
        title="Delete student record?"
        description={`Removing ${deleting?.name ?? "this student"} will also clear their attendance logs.`}
        confirmLabel="Delete Student"
        onConfirm={() => {
          if (deleting) {
            deleteStudent(deleting.id);
            toast.success("Student removed.");
          }
        }}
      />
    </div>
  );
}
