"use client";

import * as React from "react";
import Link from "next/link";
import type { ColumnDef } from "@tanstack/react-table";
import { AlertCircle, CheckCircle2, IndianRupee, Plus, Printer, Wallet } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { DataTable } from "@/components/shared/data-table";
import { StatusBadge } from "@/components/shared/status-badge";
import { PaymentFormModal } from "@/components/forms/payment-form-modal";
import { PaymentReceipt } from "@/components/shared/payment-receipt";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAppData } from "@/contexts/app-data-context";
import {
  computeFeeStatus,
  computeNetFees,
  computeRemainingFees,
  formatCurrency,
  formatDate,
} from "@/lib/utils";
import type { FeePayment, Student } from "@/types";

export default function AdminFeesPage() {
  const { db, recordFeePayment } = useAppData();
  const [statusFilter, setStatusFilter] = React.useState("All");
  const [payOpen, setPayOpen] = React.useState(false);
  const [payStudentId, setPayStudentId] = React.useState<string | undefined>(undefined);
  const [receiptPayment, setReceiptPayment] = React.useState<FeePayment | null>(null);

  const studentMap = React.useMemo(
    () => new Map(db.students.map((s) => [s.id, s])),
    [db.students]
  );
  const batchMap = React.useMemo(
    () => new Map(db.batches.map((b) => [b.id, b])),
    [db.batches]
  );

  const totals = React.useMemo(() => {
    const totalFees = db.students.reduce((s, st) => s + computeNetFees(st), 0);
    const collected = db.students.reduce((s, st) => s + st.paidAmount, 0);
    const pending = Math.max(0, totalFees - collected);
    const overdue = db.students
      .filter((st) => computeFeeStatus(st) === "Overdue")
      .reduce((s, st) => s + computeRemainingFees(st), 0);
    return { totalFees, collected, pending, overdue };
  }, [db.students]);

  const filteredStudents = React.useMemo(
    () =>
      statusFilter === "All"
        ? db.students
        : db.students.filter((s) => computeFeeStatus(s) === statusFilter),
    [db.students, statusFilter]
  );

  const studentColumns = React.useMemo<ColumnDef<Student>[]>(
    () => [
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
            <p className="text-[11px] font-mono text-muted-foreground">{row.original.id}</p>
          </div>
        ),
      },
      { accessorKey: "course", header: "Course" },
      {
        id: "netFees",
        header: "Total Fees",
        accessorFn: (r) => computeNetFees(r),
        cell: ({ row }) => formatCurrency(computeNetFees(row.original)),
      },
      {
        accessorKey: "paidAmount",
        header: "Paid",
        cell: ({ row }) => (
          <span className="font-medium text-success">
            {formatCurrency(row.original.paidAmount)}
          </span>
        ),
      },
      {
        id: "remaining",
        header: "Remaining",
        accessorFn: (r) => computeRemainingFees(r),
        cell: ({ row }) => {
          const rem = computeRemainingFees(row.original);
          return (
            <span className={rem > 0 ? "font-semibold text-accent-foreground" : "text-muted-foreground"}>
              {formatCurrency(rem)}
            </span>
          );
        },
      },
      {
        accessorKey: "nextDueDate",
        header: "Next Due",
        cell: ({ row }) =>
          computeRemainingFees(row.original) > 0 ? formatDate(row.original.nextDueDate) : "—",
      },
      {
        id: "status",
        header: "Status",
        accessorFn: (r) => computeFeeStatus(r),
        cell: ({ row }) => <StatusBadge status={computeFeeStatus(row.original)} />,
      },
      {
        id: "actions",
        header: "Action",
        enableSorting: false,
        cell: ({ row }) => {
          const rem = computeRemainingFees(row.original);
          return rem > 0 ? (
            <Button
              size="sm"
              variant="soft"
              onClick={() => {
                setPayStudentId(row.original.id);
                setPayOpen(true);
              }}
            >
              <Plus className="h-3.5 w-3.5" /> Record
            </Button>
          ) : (
            <span className="text-xs text-success font-medium">Settled</span>
          );
        },
      },
    ],
    []
  );

  const paymentColumns = React.useMemo<ColumnDef<FeePayment>[]>(
    () => [
      {
        accessorKey: "transactionId",
        header: "Transaction ID",
        cell: ({ row }) => (
          <span className="font-mono text-xs text-muted-foreground">{row.original.transactionId}</span>
        ),
      },
      {
        id: "studentName",
        header: "Student Name",
        accessorFn: (r) => studentMap.get(r.studentId)?.name ?? r.studentId,
        cell: ({ row }) => (
          <span className="font-medium text-foreground">
            {studentMap.get(row.original.studentId)?.name ?? row.original.studentId}
          </span>
        ),
      },
      {
        accessorKey: "amount",
        header: "Amount",
        cell: ({ row }) => (
          <span className="font-semibold text-foreground">
            {formatCurrency(row.original.amount)}
          </span>
        ),
      },
      {
        accessorKey: "paymentDate",
        header: "Date",
        cell: ({ row }) => formatDate(row.original.paymentDate),
      },
      { accessorKey: "paymentMethod", header: "Method" },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => <StatusBadge status={row.original.status} />,
      },
      {
        id: "receipt",
        header: "Receipt",
        enableSorting: false,
        cell: ({ row }) => (
          <Button
            size="sm"
            variant="outline"
            onClick={() => setReceiptPayment(row.original)}
          >
            <Printer className="h-3.5 w-3.5" /> Preview
          </Button>
        ),
      },
    ],
    [studentMap]
  );

  const receiptStudent = receiptPayment ? studentMap.get(receiptPayment.studentId) : undefined;
  const receiptBatch = receiptStudent ? batchMap.get(receiptStudent.batchId) : undefined;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Fee Management"
        description="Track student fee records, record manual payments, and print receipts."
        actions={
          <Button
            onClick={() => {
              setPayStudentId(undefined);
              setPayOpen(true);
            }}
          >
            <Plus className="h-4 w-4" /> Record Payment
          </Button>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Fees (Net)" value={formatCurrency(totals.totalFees)} icon={Wallet} />
        <StatCard label="Collected Amount" value={formatCurrency(totals.collected)} trendType="positive" icon={CheckCircle2} highlight />
        <StatCard label="Pending Amount" value={formatCurrency(totals.pending)} icon={IndianRupee} />
        <StatCard label="Overdue Amount" value={formatCurrency(totals.overdue)} trendType="negative" icon={AlertCircle} />
      </div>

      <Tabs defaultValue="records">
        <TabsList>
          <TabsTrigger value="records">Student Fee Records</TabsTrigger>
          <TabsTrigger value="history">Payment History ({db.payments.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="records">
          <DataTable
            columns={studentColumns}
            data={filteredStudents}
            searchPlaceholder="Search student name or ID…"
            toolbar={
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[155px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All Statuses</SelectItem>
                  <SelectItem value="Paid">Paid</SelectItem>
                  <SelectItem value="Partial">Partial</SelectItem>
                  <SelectItem value="Pending">Pending</SelectItem>
                  <SelectItem value="Overdue">Overdue</SelectItem>
                </SelectContent>
              </Select>
            }
          />
        </TabsContent>

        <TabsContent value="history">
          <DataTable
            columns={paymentColumns}
            data={db.payments}
            searchPlaceholder="Search transaction ID or student…"
          />
        </TabsContent>
      </Tabs>

      <PaymentFormModal
        open={payOpen}
        onOpenChange={setPayOpen}
        students={db.students}
        defaultStudentId={payStudentId}
        onSubmit={(values) => {
          const payment = recordFeePayment({
            studentId: values.studentId,
            amount: values.amount,
            paymentDate: values.paymentDate,
            paymentMethod: values.paymentMethod,
            status: values.status,
            notes: values.notes,
            collectedBy: "Rajesh Kulkarni",
          });
          toast.success(`Payment recorded (${payment.receiptNumber}).`);
          setReceiptPayment(payment);
        }}
      />

      <PaymentReceipt
        open={Boolean(receiptPayment)}
        onOpenChange={(open) => !open && setReceiptPayment(null)}
        payment={receiptPayment}
        student={receiptStudent}
        batch={receiptBatch}
        settings={db.settings}
      />
    </div>
  );
}
