"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { COURSES } from "@/lib/constants";
import { formatCurrency, todayISO } from "@/lib/utils";
import { studentSchema, type StudentFormValues } from "@/lib/validations";
import type { Batch, Student } from "@/types";

interface StudentFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  batches: Batch[];
  initialStudent?: Student | null;
  prefill?: Partial<StudentFormValues>;
  title?: string;
  onSubmit: (values: StudentFormValues) => void;
}

export function StudentFormModal({
  open,
  onOpenChange,
  batches,
  initialStudent,
  prefill,
  title,
  onSubmit,
}: StudentFormModalProps) {
  const form = useForm<StudentFormValues>({
    resolver: zodResolver(studentSchema),
    defaultValues: {
      name: "",
      dob: "2009-05-15",
      gender: "Male",
      phone: "",
      email: "",
      parentName: "",
      parentContact: "",
      address: "",
      course: COURSES[0],
      batchId: batches[0]?.id ?? "",
      admissionDate: todayISO(),
      totalFees: 120000,
      discount: 0,
      initialPayment: 0,
      nextDueDate: "2027-01-15",
    },
  });

  React.useEffect(() => {
    if (!open) return;
    if (initialStudent) {
      form.reset({
        name: initialStudent.name,
        dob: initialStudent.dob,
        gender: initialStudent.gender,
        phone: initialStudent.phone,
        email: initialStudent.email,
        parentName: initialStudent.parentName,
        parentContact: initialStudent.parentContact,
        address: initialStudent.address,
        course: initialStudent.course,
        batchId: initialStudent.batchId,
        admissionDate: initialStudent.admissionDate,
        totalFees: initialStudent.totalFees,
        discount: initialStudent.discount,
        initialPayment: initialStudent.paidAmount,
        nextDueDate: initialStudent.nextDueDate,
      });
    } else {
      form.reset({
        name: prefill?.name ?? "",
        dob: prefill?.dob ?? "2009-05-15",
        gender: prefill?.gender ?? "Male",
        phone: prefill?.phone ?? "",
        email: prefill?.email ?? "",
        parentName: prefill?.parentName ?? "",
        parentContact: prefill?.parentContact ?? "",
        address: prefill?.address ?? "",
        course: prefill?.course ?? COURSES[0],
        batchId: prefill?.batchId ?? batches[0]?.id ?? "",
        admissionDate: prefill?.admissionDate ?? todayISO(),
        totalFees: prefill?.totalFees ?? 110000,
        discount: prefill?.discount ?? 0,
        initialPayment: prefill?.initialPayment ?? 25000,
        nextDueDate: prefill?.nextDueDate ?? "2027-01-15",
      });
    }
  }, [open, initialStudent, prefill, batches, form]);

  const totalFees = Number(form.watch("totalFees") || 0);
  const discount = Number(form.watch("discount") || 0);
  const initialPayment = Number(form.watch("initialPayment") || 0);
  const remaining = Math.max(0, totalFees - discount - initialPayment);

  const handleSave = (values: StudentFormValues) => {
    onSubmit(values);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            {title ?? (initialStudent ? "Edit Student Record" : "New Student Admission")}
          </DialogTitle>
          <DialogDescription>
            Complete student personal details, batch allocation, and fee setup.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(handleSave)} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="space-y-1.5">
              <Label>Student Name *</Label>
              <Input placeholder="Full name" {...form.register("name")} />
              {form.formState.errors.name && (
                <p className="text-xs text-destructive">{form.formState.errors.name.message}</p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label>Date of Birth *</Label>
              <Input type="date" {...form.register("dob")} />
            </div>
            <div className="space-y-1.5">
              <Label>Gender</Label>
              <Select
                value={form.watch("gender")}
                onValueChange={(v) =>
                  form.setValue("gender", v as StudentFormValues["gender"])
                }
              >
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Male">Male</SelectItem>
                  <SelectItem value="Female">Female</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Mobile Number *</Label>
              <Input placeholder="+91 98331 00000" {...form.register("phone")} />
              {form.formState.errors.phone && (
                <p className="text-xs text-destructive">{form.formState.errors.phone.message}</p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label>Email *</Label>
              <Input placeholder="student@email.com" {...form.register("email")} />
              {form.formState.errors.email && (
                <p className="text-xs text-destructive">{form.formState.errors.email.message}</p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label>Admission Date *</Label>
              <Input type="date" {...form.register("admissionDate")} />
            </div>
            <div className="space-y-1.5">
              <Label>Parent Name *</Label>
              <Input placeholder="Guardian / Parent name" {...form.register("parentName")} />
            </div>
            <div className="space-y-1.5">
              <Label>Parent Contact *</Label>
              <Input placeholder="+91 98331 00000" {...form.register("parentContact")} />
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label>Residential Address *</Label>
              <Textarea rows={2} placeholder="Street, locality, city" {...form.register("address")} />
              {form.formState.errors.address && (
                <p className="text-xs text-destructive">{form.formState.errors.address.message}</p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label>Course</Label>
              <Select
                value={form.watch("course")}
                onValueChange={(v) => form.setValue("course", v)}
              >
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {COURSES.map((c) => (
                    <SelectItem key={c} value={c}>{c}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Batch Allocation</Label>
              <Select
                value={form.watch("batchId")}
                onValueChange={(v) => form.setValue("batchId", v)}
              >
                <SelectTrigger><SelectValue placeholder="Select batch" /></SelectTrigger>
                <SelectContent>
                  {batches.map((b) => (
                    <SelectItem key={b.id} value={b.id}>
                      {b.name} ({b.code})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Fee Calculation Box */}
          <div className="rounded-md border border-accent-border bg-accent-soft/60 p-4 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent-foreground">
              Fee Breakdown
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="space-y-1">
                <Label>Total Course Fees (₹)</Label>
                <Input type="number" {...form.register("totalFees")} />
              </div>
              <div className="space-y-1">
                <Label>Scholarship / Discount (₹)</Label>
                <Input type="number" {...form.register("discount")} />
              </div>
              <div className="space-y-1">
                <Label>{initialStudent ? "Paid Amount (₹)" : "Initial Payment (₹)"}</Label>
                <Input
                  type="number"
                  {...form.register("initialPayment")}
                  disabled={Boolean(initialStudent)}
                />
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-accent-border pt-2.5 text-xs">
              <span className="text-muted-foreground">
                Remaining Fees:{" "}
                <strong className="text-sm text-accent-foreground">
                  {formatCurrency(remaining)}
                </strong>
              </span>
              <div className="flex items-center gap-2">
                <Label className="text-muted-foreground">Next Due Date</Label>
                <Input type="date" className="h-8 w-36 bg-card" {...form.register("nextDueDate")} />
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">
              {initialStudent ? "Update Student" : "Confirm Admission"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
