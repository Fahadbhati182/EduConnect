"use client";

import * as React from "react";
import { Flame, Printer } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { Batch, FeePayment, InstituteSettings, Student } from "@/types";

interface PaymentReceiptProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  payment: FeePayment | null;
  student: Student | undefined;
  batch: Batch | undefined;
  settings: InstituteSettings;
}

export function PaymentReceipt({
  open,
  onOpenChange,
  payment,
  student,
  batch,
  settings,
}: PaymentReceiptProps) {
  if (!payment) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader className="no-print">
          <DialogTitle>Fee Payment Receipt</DialogTitle>
        </DialogHeader>

        <div className="rounded-lg border border-border bg-card p-5 space-y-4">
          {/* Header */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary text-white">
                <Flame className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-foreground">
                  {settings.name}
                </h2>
                <p className="text-[11px] text-muted-foreground">
                  {settings.city}, {settings.state} · {settings.phone}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                Receipt No.
              </p>
              <p className="text-xs font-semibold text-accent-foreground">
                {payment.receiptNumber}
              </p>
            </div>
          </div>

          <Separator />

          {/* Student & Payment Meta */}
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <p className="text-muted-foreground">Student Name</p>
              <p className="font-semibold text-foreground">
                {student?.name ?? payment.studentId}
              </p>
            </div>
            <div>
              <p className="text-muted-foreground">Student ID / Roll No.</p>
              <p className="font-medium text-foreground">
                {student?.id} ({student?.rollNumber})
              </p>
            </div>
            <div>
              <p className="text-muted-foreground">Course / Batch</p>
              <p className="font-medium text-foreground">
                {student?.course} · {batch?.name ?? "—"}
              </p>
            </div>
            <div>
              <p className="text-muted-foreground">Payment Date</p>
              <p className="font-medium text-foreground">
                {formatDate(payment.paymentDate)}
              </p>
            </div>
            <div>
              <p className="text-muted-foreground">Payment Method</p>
              <p className="font-medium text-foreground">{payment.paymentMethod}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Transaction ID</p>
              <p className="font-mono text-[11px] text-foreground">
                {payment.transactionId}
              </p>
            </div>
          </div>

          {/* Amount box */}
          <div className="flex items-center justify-between rounded-md border border-accent-border bg-accent-soft px-4 py-3">
            <div>
              <p className="text-xs font-medium text-accent-foreground">Amount Paid</p>
              <p className="text-[11px] text-muted-foreground">
                {payment.notes || "Tuition fee installment"}
              </p>
            </div>
            <p className="text-xl font-bold text-accent-foreground">
              {formatCurrency(payment.amount)}
            </p>
          </div>

          <div className="flex items-end justify-between pt-2 text-[11px] text-muted-foreground">
            <div>
              <p>GSTIN: {settings.gstNumber || "N/A"}</p>
              <p>Collected by: {payment.collectedBy}</p>
            </div>
            <div className="text-right">
              <div className="mb-1 h-px w-28 bg-border ml-auto" />
              <p>Authorized Signatory</p>
            </div>
          </div>
        </div>

        <DialogFooter className="no-print">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          <Button onClick={() => window.print()}>
            <Printer className="h-4 w-4" />
            Print Receipt
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
