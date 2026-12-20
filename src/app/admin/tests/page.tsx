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
import { TestFormModal } from "@/components/forms/test-form-modal";
import { Button } from "@/components/ui/button";
import { useAppData } from "@/contexts/app-data-context";
import { formatDate } from "@/lib/utils";
import type { TestItem } from "@/types";

export default function AdminTestsPage() {
  const { db, addTest, updateTest, deleteTest } = useAppData();
  const [open, setOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<TestItem | null>(null);
  const [deleting, setDeleting] = React.useState<TestItem | null>(null);

  const batchMap = React.useMemo(
    () => new Map(db.batches.map((b) => [b.id, b])),
    [db.batches]
  );

  const columns = React.useMemo<ColumnDef<TestItem>[]>(
    () => [
      {
        accessorKey: "name",
        header: "Test Name",
        cell: ({ row }) => (
          <div>
            <Link
              href={`/admin/tests/${row.original.id}`}
              className="font-medium text-foreground hover:text-primary"
            >
              {row.original.name}
            </Link>
            <p className="text-[11px] font-mono text-muted-foreground">{row.original.id}</p>
          </div>
        ),
      },
      { accessorKey: "subject", header: "Subject" },
      {
        accessorKey: "batchId",
        header: "Batch",
        cell: ({ row }) => batchMap.get(row.original.batchId)?.name ?? row.original.batchId,
      },
      {
        accessorKey: "date",
        header: "Test Date",
        cell: ({ row }) => formatDate(row.original.date),
      },
      {
        accessorKey: "maxMarks",
        header: "Max Marks",
        cell: ({ row }) => `${row.original.maxMarks} marks`,
      },
      {
        id: "students",
        header: "Students",
        accessorFn: (r) => r.marks.length,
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
              <Button variant="soft" size="sm" asChild>
                <Link href={`/admin/tests/${t.id}`}>
                  <Eye className="h-3.5 w-3.5" /> Marks
                </Link>
              </Button>
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => {
                  setEditing(t);
                  setOpen(true);
                }}
              >
                <Pencil className="h-3.5 w-3.5 text-muted-foreground" />
              </Button>
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => setDeleting(t)}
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
        title="Tests & Marks Management"
        description="Schedule assessments, enter student scores, and analyze batch performance."
        actions={
          <Button
            onClick={() => {
              setEditing(null);
              setOpen(true);
            }}
          >
            <Plus className="h-4 w-4" /> Create Test
          </Button>
        }
      />

      <DataTable
        columns={columns}
        data={db.tests}
        searchPlaceholder="Search test name, subject, or ID…"
      />

      <TestFormModal
        open={open}
        onOpenChange={setOpen}
        batches={db.batches}
        initialTest={editing}
        onSubmit={(values) => {
          if (editing) {
            updateTest(editing.id, values);
            toast.success("Test updated.");
          } else {
            addTest({ ...values, createdBy: "ADMIN" });
            toast.success("Test scheduled.");
          }
        }}
      />

      <ConfirmDialog
        open={Boolean(deleting)}
        onOpenChange={(open) => !open && setDeleting(null)}
        title="Delete test?"
        description={`This will remove ${deleting?.name ?? "this test"} and its entered marks.`}
        confirmLabel="Delete Test"
        onConfirm={() => {
          if (deleting) {
            deleteTest(deleting.id);
            toast.success("Test deleted.");
          }
        }}
      />
    </div>
  );
}
