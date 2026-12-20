"use client";

import * as React from "react";
import { CheckCircle2, IndianRupee, Printer, Wallet } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { StatusBadge } from "@/components/shared/status-badge";
import { PaymentReceipt } from "@/components/shared/payment-receipt";
import { ParentChildSelector, useParentChildren } from "@/components/shared/parent-child-selector";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAppData } from "@/contexts/app-data-context";
import {
  computeFeeStatus,
  computeNetFees,
  computeRemainingFees,
  formatCurrency,
  formatDate,
} from "@/lib/utils";
import type { FeePayment } from "@/types";

export default function ParentFeesPage() {
  const { db } = useAppData();
  const { activeChild } = useParentChildren();
  const [receipt, setReceipt] = React.useState<FeePayment | null>(null);

  if (!activeChild) return null;

  const batch = db.batches.find((b) => b.id === activeChild.batchId);
  const net = computeNetFees(activeChild);
  const remaining = computeRemainingFees(activeChild);
  const status = computeFeeStatus(activeChild);
  const payments = db.payments
    .filter((p) => p.studentId === activeChild.id)
    .sort((a, b) => (a.paymentDate < b.paymentDate ? 1 : -1));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Fee Status & Receipts"
        description={`Installment status and receipts for ${activeChild.name}.`}
        actions={
          <>
            <StatusBadge status={status} className="h-8 px-3 text-xs" />
            <ParentChildSelector />
          </>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Total Fees (Net)" value={formatCurrency(net)} icon={Wallet} />
        <StatCard label="Paid Fees" value={formatCurrency(activeChild.paidAmount)} icon={CheckCircle2} highlight />
        <StatCard label="Remaining Fees" value={formatCurrency(remaining)} subtext={remaining > 0 ? `Next due: ${formatDate(activeChild.nextDueDate)}` : "No dues pending"} icon={IndianRupee} />
      </div>

      <Card>
        <CardHeader><CardTitle>Payment History</CardTitle></CardHeader>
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
                {payments.map((p) => (
                  <tr key={p.id}>
                    <td className="px-5 py-3 font-medium text-accent-foreground">{p.receiptNumber}</td>
                    <td className="px-4 py-3 font-mono text-[11px] text-muted-foreground">{p.transactionId}</td>
                    <td className="px-4 py-3">{formatDate(p.paymentDate)}</td>
                    <td className="px-4 py-3">{p.paymentMethod}</td>
                    <td className="px-4 py-3 font-semibold">{formatCurrency(p.amount)}</td>
                    <td className="px-5 py-3">
                      <Button variant="outline" size="sm" onClick={() => setReceipt(p)}>
                        <Printer className="h-3.5 w-3.5" /> Receipt
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <PaymentReceipt
        open={Boolean(receipt)}
        onOpenChange={(open) => !open && setReceipt(null)}
        payment={receipt}
        student={activeChild}
        batch={batch}
        settings={db.settings}
      />
    </div>
  );
}
