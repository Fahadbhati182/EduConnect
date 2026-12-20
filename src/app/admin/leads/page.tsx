"use client";

import * as React from "react";
import Link from "next/link";
import type { ColumnDef } from "@tanstack/react-table";
import { Eye, Pencil, Plus, Trash2, UserCheck } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/page-header";
import { DataTable } from "@/components/shared/data-table";
import { StatusBadge } from "@/components/shared/status-badge";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { LeadFormModal } from "@/components/forms/lead-form-modal";
import { StudentFormModal } from "@/components/forms/student-form-modal";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { COURSES, LEAD_STATUSES } from "@/lib/constants";
import { useAppData } from "@/contexts/app-data-context";
import { formatDate } from "@/lib/utils";
import type { Lead } from "@/types";

export default function AdminLeadsPage() {
  const { db, addLead, updateLead, deleteLead, addStudent } = useAppData();
  const [statusFilter, setStatusFilter] = React.useState("All");
  const [courseFilter, setCourseFilter] = React.useState("All");
  const [formOpen, setFormOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<Lead | null>(null);
  const [deleting, setDeleting] = React.useState<Lead | null>(null);
  const [converting, setConverting] = React.useState<Lead | null>(null);

  const filtered = React.useMemo(
    () =>
      db.leads.filter((l) => {
        if (statusFilter !== "All" && l.status !== statusFilter) return false;
        if (courseFilter !== "All" && l.interestedCourse !== courseFilter) return false;
        return true;
      }),
    [db.leads, statusFilter, courseFilter]
  );

  const columns = React.useMemo<ColumnDef<Lead>[]>(
    () => [
      {
        accessorKey: "id",
        header: "Lead ID",
        cell: ({ row }) => (
          <Link
            href={`/admin/leads/${row.original.id}`}
            className="font-mono text-xs font-semibold text-accent-foreground hover:underline"
          >
            {row.original.id}
          </Link>
        ),
      },
      {
        accessorKey: "studentName",
        header: "Student Name",
        cell: ({ row }) => (
          <div>
            <Link
              href={`/admin/leads/${row.original.id}`}
              className="font-medium text-foreground hover:text-primary"
            >
              {row.original.studentName}
            </Link>
            <p className="text-[11px] text-muted-foreground">{row.original.parentName}</p>
          </div>
        ),
      },
      { accessorKey: "phone", header: "Phone" },
      {
        accessorKey: "interestedCourse",
        header: "Course",
        cell: ({ row }) => (
          <span className="text-xs text-foreground">{row.original.interestedCourse}</span>
        ),
      },
      { accessorKey: "leadSource", header: "Source" },
      { accessorKey: "assignedCounselor", header: "Counselor" },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => <StatusBadge status={row.original.status} />,
      },
      {
        accessorKey: "followUpDate",
        header: "Follow-up",
        cell: ({ row }) => (
          <span className="whitespace-nowrap text-xs text-muted-foreground">
            {formatDate(row.original.followUpDate)}
          </span>
        ),
      },
      {
        id: "actions",
        header: "Actions",
        enableSorting: false,
        cell: ({ row }) => {
          const lead = row.original;
          return (
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon-sm" asChild title="View details">
                <Link href={`/admin/leads/${lead.id}`}>
                  <Eye className="h-3.5 w-3.5 text-muted-foreground" />
                </Link>
              </Button>
              <Button
                variant="ghost"
                size="icon-sm"
                title="Edit lead"
                onClick={() => {
                  setEditing(lead);
                  setFormOpen(true);
                }}
              >
                <Pencil className="h-3.5 w-3.5 text-muted-foreground" />
              </Button>
              {lead.status !== "Enrolled" && (
                <Button
                  variant="ghost"
                  size="icon-sm"
                  title="Convert to student"
                  onClick={() => setConverting(lead)}
                >
                  <UserCheck className="h-3.5 w-3.5 text-success" />
                </Button>
              )}
              <Button
                variant="ghost"
                size="icon-sm"
                title="Delete lead"
                onClick={() => setDeleting(lead)}
              >
                <Trash2 className="h-3.5 w-3.5 text-destructive" />
              </Button>
            </div>
          );
        },
      },
    ],
    []
  );

  return (
    <div className="space-y-5">
      <PageHeader
        title="Lead Management"
        description="Track inquiries, demo bookings, counselor follow-ups, and conversions."
        actions={
          <Button
            onClick={() => {
              setEditing(null);
              setFormOpen(true);
            }}
          >
            <Plus className="h-4 w-4" />
            Add Lead
          </Button>
        }
      />

      {/* Pipeline Summary Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {LEAD_STATUSES.map((st) => {
          const count = db.leads.filter((l) => l.status === st).length;
          const active = statusFilter === st;
          return (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(active ? "All" : st)}
              className={`rounded-lg border p-3 text-left transition-colors ${
                active
                  ? "border-primary bg-accent-soft"
                  : "border-border bg-card hover:border-accent-border"
              }`}
            >
              <p className="text-[11px] font-medium text-muted-foreground truncate">{st}</p>
              <p className={`mt-1 text-xl font-semibold ${active ? "text-accent-foreground" : "text-foreground"}`}>
                {count}
              </p>
            </button>
          );
        })}
      </div>

      <DataTable
        columns={columns}
        data={filtered}
        searchPlaceholder="Search by name, phone, email, or ID…"
        toolbar={
          <>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[155px]">
                <SelectValue placeholder="All statuses" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Statuses</SelectItem>
                {LEAD_STATUSES.map((s) => (
                  <SelectItem key={s} value={s}>{s}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={courseFilter} onValueChange={setCourseFilter}>
              <SelectTrigger className="w-[185px]">
                <SelectValue placeholder="All courses" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Courses</SelectItem>
                {COURSES.map((c) => (
                  <SelectItem key={c} value={c}>{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </>
        }
      />

      <LeadFormModal
        open={formOpen}
        onOpenChange={setFormOpen}
        initialLead={editing}
        onSubmit={(values) => {
          if (editing) {
            updateLead(editing.id, { ...values, notes: values.notes ?? "" });
            toast.success("Lead updated successfully.");
          } else {
            addLead({ ...values, notes: values.notes ?? "" });
            toast.success("New lead added to pipeline.");
          }
        }}
      />

      <StudentFormModal
        open={Boolean(converting)}
        onOpenChange={(open) => !open && setConverting(null)}
        batches={db.batches}
        title={converting ? `Convert ${converting.studentName} to Student` : undefined}
        prefill={
          converting
            ? {
                name: converting.studentName,
                parentName: converting.parentName,
                phone: converting.phone,
                parentContact: converting.phone,
                email: converting.email,
                course: converting.interestedCourse,
                address: "Pune, Maharashtra",
              }
            : undefined
        }
        onSubmit={(values) => {
          if (!converting) return;
          const student = addStudent({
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
          updateLead(converting.id, { status: "Enrolled" });
          toast.success(`${student.name} enrolled (${student.id})!`);
          setConverting(null);
        }}
      />

      <ConfirmDialog
        open={Boolean(deleting)}
        onOpenChange={(open) => !open && setDeleting(null)}
        title="Delete lead inquiry?"
        description={`This will permanently remove ${deleting?.studentName ?? "this lead"} from the CRM pipeline.`}
        confirmLabel="Delete Lead"
        onConfirm={() => {
          if (deleting) {
            deleteLead(deleting.id);
            toast.success("Lead deleted.");
          }
        }}
      />
    </div>
  );
}
