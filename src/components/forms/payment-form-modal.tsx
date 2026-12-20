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
import { PAYMENT_METHODS } from "@/lib/constants";
import { computeRemainingFees, formatCurrency, todayISO } from "@/lib/utils";
import { feePaymentSchema, type FeePaymentFormValues } from "@/lib/validations";
import type { Student } from "@/types";

interface PaymentFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  students: Student[];
  defaultStudentId?: string;
  onSubmit: (values: FeePaymentFormValues) => void;
}

export function PaymentFormModal({
  open,
  onOpenChange,
  students,
  defaultStudentId,
  onSubmit,
}: PaymentFormModalProps) {
  const form = useForm<FeePaymentFormValues>({
    resolver: zodResolver(feePaymentSchema),
    defaultValues: {
      studentId: defaultStudentId ?? students[0]?.id ?? "",
      amount: 10000,
      paymentDate: todayISO(),
      paymentMethod: "UPI",
      status: "Completed",
      notes: "",
    },
  });

  React.useEffect(() => {
    if (open) {
      const targetId = defaultStudentId ?? students[0]?.id ?? "";
      const st = students.find((s) => s.id === targetId);
      const due = st ? computeRemainingFees(st) : 10000;
      form.reset({
        studentId: targetId,
        amount: due > 0 ? Math.min(due, 25000) : 10000,
        paymentDate: todayISO(),
        paymentMethod: "UPI",
        status: "Completed",
        notes: "",
      });
    }
  }, [open, defaultStudentId, students, form]);

  const selectedStudent = students.find((s) => s.id === form.watch("studentId"));
  const remaining = selectedStudent ? computeRemainingFees(selectedStudent) : 0;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Record Fee Payment</DialogTitle>
          <DialogDescription>
            Log a manual cash, UPI, card, or bank transfer payment.
          </DialogDescription>
        </DialogHeader>

        <form
          onSubmit={form.handleSubmit((vals) => {
            onSubmit(vals);
            onOpenChange(false);
          })}
          className="space-y-4"
        >
          <div className="space-y-1.5">
            <Label>Student *</Label>
            <Select
              value={form.watch("studentId")}
              onValueChange={(v) => form.setValue("studentId", v)}
            >
              <SelectTrigger><SelectValue placeholder="Select student" /></SelectTrigger>
              <SelectContent>
                {students.map((s) => (
                  <SelectItem key={s.id} value={s.id}>
                    {s.name} ({s.id})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {selectedStudent && (
              <p className="text-xs text-muted-foreground">
                Outstanding balance:{" "}
                <strong className="text-accent-foreground">
                  {formatCurrency(remaining)}
                </strong>
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Amount (₹) *</Label>
              <Input type="number" {...form.register("amount")} />
              {form.formState.errors.amount && (
                <p className="text-xs text-destructive">{form.formState.errors.amount.message}</p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label>Payment Date *</Label>
              <Input type="date" {...form.register("paymentDate")} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Method</Label>
              <Select
                value={form.watch("paymentMethod")}
                onValueChange={(v) =>
                  form.setValue(
                    "paymentMethod",
                    v as FeePaymentFormValues["paymentMethod"]
                  )
                }
              >
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {PAYMENT_METHODS.map((m) => (
                    <SelectItem key={m} value={m}>{m}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Status</Label>
              <Select
                value={form.watch("status")}
                onValueChange={(v) =>
                  form.setValue("status", v as FeePaymentFormValues["status"])
                }
              >
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Completed">Completed</SelectItem>
                  <SelectItem value="Pending">Pending</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label>Remarks / Reference</Label>
            <Textarea rows={2} placeholder="e.g. Term 2 installment via PhonePe" {...form.register("notes")} />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Save Payment & Generate Receipt</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
