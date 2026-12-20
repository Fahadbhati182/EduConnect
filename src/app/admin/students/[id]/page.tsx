"use client";

import * as React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  IndianRupee,
  Mail,
  MapPin,
  Pencil,
  Phone,
  Printer,
  TrendingUp,
  User,
} from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { StatusBadge } from "@/components/shared/status-badge";
import { AttendanceCalendar } from "@/components/shared/attendance-calendar";
import { PaymentReceipt } from "@/components/shared/payment-receipt";
import { StudentFormModal } from "@/components/forms/student-form-modal";
import { PaymentFormModal } from "@/components/forms/payment-form-modal";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAppData } from "@/contexts/app-data-context";
import {
  calculatePercentage,
  computeFeeStatus,
  computeNetFees,
  computeRemainingFees,
  formatCurrency,
  formatDate,
  getInitials,
} from "@/lib/utils";
import type { FeePayment } from "@/types";

export default function AdminStudentProfilePage() {
  const params = useParams<{ id: string }>();
  const { db, updateStudent, recordFeePayment } = useAppData();
  const [editOpen, setEditOpen] = React.useState(false);
  const [payOpen, setPayOpen] = React.useState(false);
  const [receiptPayment, setReceiptPayment] = React.useState<FeePayment | null>(null);

  const student = db.students.find((s) => s.id === params.id);
  const batch = student ? db.batches.find((b) => b.id === student.batchId) : undefined;
  const teacher = batch ? db.teachers.find((t) => t.id === batch.teacherId) : undefined;

  const attendanceRecords = React.useMemo(
    () => (student ? db.attendance.filter((a) => a.studentId === student.id) : []),
    [db.attendance, student]
  );

  const studentPayments = React.useMemo(
    () =>
      student
        ? db.payments
            .filter((p) => p.studentId === student.id)
            .sort((a, b) => (a.paymentDate < b.paymentDate ? 1 : -1))
        : [],
    [db.payments, student]
  );

  const studentResults = React.useMemo(() => {
    if (!student) return [];
    return db.tests
      .map((t) => {
        const mark = t.marks.find((m) => m.studentId === student.id);
        if (!mark || mark.obtainedMarks === null) return null;
        return {
          testId: t.id,
          name: t.name,
          subject: t.subject,
          date: t.date,
          obtained: mark.obtainedMarks,
          max: t.maxMarks,
          passing: t.passingMarks,
          pct: calculatePercentage(mark.obtainedMarks, t.maxMarks),
        };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));
  }, [db.tests, student]);

  if (!student) {
    return (
      <div className="space-y-4">
        <Button variant="outline" asChild>
          <Link href="/admin/students">
            <ArrowLeft className="h-4 w-4" /> Back to Students
          </Link>
        </Button>
        <Card className="p-8 text-center text-sm text-muted-foreground">
          Student not found.
        </Card>
      </div>
    );
  }

  const netFees = computeNetFees(student);
  const remaining = computeRemainingFees(student);
  const feeStatus = computeFeeStatus(student);
  const presentCount = attendanceRecords.filter((r) => r.status === "Present").length;
  const lateCount = attendanceRecords.filter((r) => r.status === "Late").length;
  const attPct = attendanceRecords.length
    ? Math.round(((presentCount + lateCount * 0.5) / attendanceRecords.length) * 1000) / 10
    : 0;
  const avgMarks = studentResults.length
    ? Math.round((studentResults.reduce((s, r) => s + r.pct, 0) / studentResults.length) * 10) / 10
    : 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/admin/students">
            <ArrowLeft className="h-4 w-4" /> Students
          </Link>
        </Button>
      </div>

      {/* Header card */}
      <div className="flex flex-col gap-4 rounded-lg border border-border bg-card p-5 shadow-card sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <Avatar className="h-14 w-14">
            <AvatarFallback className="text-base font-bold">
              {getInitials(student.name)}
            </AvatarFallback>
          </Avatar>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-semibold text-foreground">{student.name}</h1>
              <StatusBadge status={student.accountStatus} />
              <StatusBadge status={feeStatus} />
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              {student.id} · Roll {student.rollNumber} · {student.course} ·{" "}
              {batch?.name ?? student.batchId}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={() => setEditOpen(true)}>
            <Pencil className="h-4 w-4" /> Edit Profile
          </Button>
          {remaining > 0 && (
            <Button onClick={() => setPayOpen(true)}>
              <IndianRupee className="h-4 w-4" /> Record Payment
            </Button>
          )}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Attendance Rate" value={`${attPct}%`} subtext={`${presentCount}/${attendanceRecords.length} classes present`} icon={Calendar} highlight />
        <StatCard label="Average Test Score" value={`${avgMarks}%`} subtext={`${studentResults.length} tests evaluated`} icon={TrendingUp} />
        <StatCard label="Fees Paid" value={formatCurrency(student.paidAmount)} subtext={`of ${formatCurrency(netFees)} net fees`} icon={IndianRupee} />
        <StatCard label="Balance Due" value={formatCurrency(remaining)} subtext={remaining > 0 ? `Due ${formatDate(student.nextDueDate)}` : "Fully settled"} icon={User} />
      </div>

      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="attendance">Attendance</TabsTrigger>
          <TabsTrigger value="fees">Fee Records</TabsTrigger>
          <TabsTrigger value="results">Test Results</TabsTrigger>
          <TabsTrigger value="batch">Batch Information</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader><CardTitle>Personal Details</CardTitle></CardHeader>
              <CardContent className="space-y-3 text-xs">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-muted-foreground">Date of Birth</p>
                    <p className="font-medium text-foreground">{formatDate(student.dob)}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Gender</p>
                    <p className="font-medium text-foreground">{student.gender}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Admission Date</p>
                    <p className="font-medium text-foreground">{formatDate(student.admissionDate)}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Roll Number</p>
                    <p className="font-medium text-foreground">{student.rollNumber}</p>
                  </div>
                </div>
                <div className="space-y-2 border-t border-border pt-3">
                  <p className="flex items-center gap-2"><Phone className="h-3.5 w-3.5 text-primary" />{student.phone}</p>
                  <p className="flex items-center gap-2"><Mail className="h-3.5 w-3.5 text-primary" />{student.email}</p>
                  <p className="flex items-start gap-2"><MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />{student.address}</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>Parent / Guardian Contact</CardTitle></CardHeader>
              <CardContent className="space-y-3 text-xs">
                <div>
                  <p className="text-muted-foreground">Guardian Name</p>
                  <p className="text-sm font-semibold text-foreground">{student.parentName}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Primary Phone</p>
                  <p className="font-medium text-foreground">{student.parentContact}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Parent Portal ID</p>
                  <p className="font-mono text-accent-foreground">{student.parentId}</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="attendance">
          <AttendanceCalendar records={attendanceRecords} />
        </TabsContent>

        <TabsContent value="fees">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Payment History</CardTitle>
              <Button size="sm" onClick={() => setPayOpen(true)}>
                Add Payment
              </Button>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-y border-border bg-background text-[11px] uppercase text-muted-foreground">
                    <tr>
                      <th className="px-5 py-2.5">Receipt</th>
                      <th className="px-4 py-2.5">Transaction ID</th>
                      <th className="px-4 py-2.5">Date</th>
                      <th className="px-4 py-2.5">Method</th>
                      <th className="px-4 py-2.5">Amount</th>
                      <th className="px-5 py-2.5">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {studentPayments.map((p) => (
                      <tr key={p.id}>
                        <td className="px-5 py-3 font-medium text-accent-foreground">{p.receiptNumber}</td>
                        <td className="px-4 py-3 font-mono text-[11px] text-muted-foreground">{p.transactionId}</td>
                        <td className="px-4 py-3">{formatDate(p.paymentDate)}</td>
                        <td className="px-4 py-3">{p.paymentMethod}</td>
                        <td className="px-4 py-3 font-semibold">{formatCurrency(p.amount)}</td>
                        <td className="px-5 py-3">
                          <Button variant="outline" size="sm" onClick={() => setReceiptPayment(p)}>
                            <Printer className="h-3.5 w-3.5" /> Receipt
                          </Button>
                        </td>
                      </tr>
                    ))}
                    {studentPayments.length === 0 && (
                      <tr>
                        <td colSpan={6} className="px-5 py-8 text-center text-muted-foreground">
                          No payments recorded yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="results">
          <Card>
            <CardHeader><CardTitle>Academic Test Results</CardTitle></CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-y border-border bg-background text-[11px] uppercase text-muted-foreground">
                    <tr>
                      <th className="px-5 py-2.5">Test Name</th>
                      <th className="px-4 py-2.5">Subject</th>
                      <th className="px-4 py-2.5">Date</th>
                      <th className="px-4 py-2.5">Marks</th>
                      <th className="px-4 py-2.5">Percentage</th>
                      <th className="px-5 py-2.5">Result</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {studentResults.map((r) => (
                      <tr key={r.testId}>
                        <td className="px-5 py-3 font-medium text-foreground">{r.name}</td>
                        <td className="px-4 py-3 text-muted-foreground">{r.subject}</td>
                        <td className="px-4 py-3 text-muted-foreground">{formatDate(r.date)}</td>
                        <td className="px-4 py-3 font-medium">{r.obtained} / {r.max}</td>
                        <td className="px-4 py-3 font-semibold text-accent-foreground">{r.pct}%</td>
                        <td className="px-5 py-3">
                          <StatusBadge status={r.obtained >= r.passing ? "Pass" : "Fail"} />
                        </td>
                      </tr>
                    ))}
                    {studentResults.length === 0 && (
                      <tr>
                        <td colSpan={6} className="px-5 py-8 text-center text-muted-foreground">
                          No test results published yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="batch">
          <Card>
            <CardHeader><CardTitle>{batch?.name ?? "Assigned Batch"}</CardTitle></CardHeader>
            <CardContent className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
              <div>
                <p className="text-muted-foreground">Batch Code</p>
                <p className="mt-0.5 font-mono font-semibold text-accent-foreground">{batch?.code}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Primary Faculty</p>
                <p className="mt-0.5 font-medium text-foreground">{teacher?.name ?? "—"}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Classroom</p>
                <p className="mt-0.5 font-medium text-foreground">{batch?.room}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Schedule</p>
                <p className="mt-0.5 font-medium text-foreground">{batch?.scheduleSummary}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Duration</p>
                <p className="mt-0.5 font-medium text-foreground">
                  {formatDate(batch?.startDate)} – {formatDate(batch?.endDate)}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground">Subjects</p>
                <p className="mt-0.5 font-medium text-foreground">{batch?.subjects.join(", ")}</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <StudentFormModal
        open={editOpen}
        onOpenChange={setEditOpen}
        batches={db.batches}
        initialStudent={student}
        onSubmit={(values) => {
          updateStudent(student.id, {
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
            nextDueDate: values.nextDueDate || student.nextDueDate,
          });
          toast.success("Student updated.");
        }}
      />

      <PaymentFormModal
        open={payOpen}
        onOpenChange={setPayOpen}
        students={db.students}
        defaultStudentId={student.id}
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
          toast.success(`Payment of ${formatCurrency(payment.amount)} recorded.`);
          setReceiptPayment(payment);
        }}
      />

      <PaymentReceipt
        open={Boolean(receiptPayment)}
        onOpenChange={(open) => !open && setReceiptPayment(null)}
        payment={receiptPayment}
        student={student}
        batch={batch}
        settings={db.settings}
      />
    </div>
  );
}
