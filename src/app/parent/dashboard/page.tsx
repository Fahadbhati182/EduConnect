"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  ClipboardCheck,
  IndianRupee,
  Megaphone,
  TrendingUp,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { StatusBadge } from "@/components/shared/status-badge";
import { ParentChildSelector, useParentChildren } from "@/components/shared/parent-child-selector";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAppData } from "@/contexts/app-data-context";
import {
  calculatePercentage,
  computeFeeStatus,
  computeRemainingFees,
  formatCurrency,
  formatDate,
} from "@/lib/utils";

export default function ParentDashboardPage() {
  const { db } = useAppData();
  const { activeChild } = useParentChildren();

  if (!activeChild) return null;

  const batch = db.batches.find((b) => b.id === activeChild.batchId);
  const att = db.attendance.filter((a) => a.studentId === activeChild.id);
  const present = att.filter((a) => a.status === "Present").length;
  const late = att.filter((a) => a.status === "Late").length;
  const attPct = att.length
    ? Math.round(((present + late * 0.5) / att.length) * 1000) / 10
    : 0;

  const results = db.tests
    .map((t) => {
      const m = t.marks.find((x) => x.studentId === activeChild.id);
      if (!m || m.obtainedMarks === null) return null;
      return {
        id: t.id,
        name: t.name,
        subject: t.subject,
        date: t.date,
        obtained: m.obtainedMarks,
        max: t.maxMarks,
        pct: calculatePercentage(m.obtainedMarks, t.maxMarks),
      };
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x))
    .sort((a, b) => (a.date < b.date ? 1 : -1));

  const latest = results[0];
  const pendingFees = computeRemainingFees(activeChild);
  const feeStatus = computeFeeStatus(activeChild);

  const announcements = db.announcements
    .filter(
      (a) =>
        a.audience === "All Parents" ||
        a.audience === "All Students" ||
        (a.audience === "Specific Batch" && a.targetBatchId === activeChild.batchId)
    )
    .slice(0, 4);

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Parent Dashboard`}
        description={`Monitoring ${activeChild.name} · ${batch?.name ?? activeChild.batchId} (${activeChild.course})`}
        actions={<ParentChildSelector />}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Attendance Percentage"
          value={`${attPct}%`}
          subtext={`${present}/${att.length} classes present`}
          icon={ClipboardCheck}
          highlight
        />
        <StatCard
          label="Latest Test Score"
          value={latest ? `${latest.pct}%` : "—"}
          subtext={latest ? `${latest.subject} (${latest.obtained}/${latest.max})` : "No results yet"}
          icon={TrendingUp}
        />
        <StatCard
          label="Pending Fees"
          value={formatCurrency(pendingFees)}
          trend={feeStatus}
          trendType={feeStatus === "Paid" ? "positive" : feeStatus === "Overdue" ? "negative" : "neutral"}
          icon={IndianRupee}
        />
        <StatCard
          label="Upcoming Fee Due Date"
          value={pendingFees > 0 ? formatDate(activeChild.nextDueDate) : "Settled"}
          subtext={batch?.name}
          icon={Calendar}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <Card className="lg:col-span-6">
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <CardTitle>Recent Test Performance</CardTitle>
            <Link href="/parent/results" className="text-xs font-medium text-primary inline-flex items-center gap-1">
              Full report <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {results.slice(0, 4).map((r) => (
              <div key={r.id} className="flex items-center justify-between rounded-md border border-border p-3 text-xs">
                <div className="min-w-0">
                  <p className="font-semibold text-foreground truncate">{r.name}</p>
                  <p className="text-muted-foreground">{r.subject} · {formatDate(r.date)}</p>
                </div>
                <div className="text-right shrink-0 ml-3">
                  <p className="font-bold text-accent-foreground">{r.pct}%</p>
                  <p className="text-[11px] text-muted-foreground">{r.obtained}/{r.max}</p>
                </div>
              </div>
            ))}
            {results.length === 0 && (
              <p className="py-6 text-center text-xs text-muted-foreground">No test results published yet.</p>
            )}
          </CardContent>
        </Card>

        <Card className="lg:col-span-6">
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <CardTitle>Institute & Batch Announcements</CardTitle>
            <Link href="/parent/announcements" className="text-xs font-medium text-primary">
              View all
            </Link>
          </CardHeader>
          <CardContent className="space-y-3">
            {announcements.map((a) => (
              <div key={a.id} className="flex items-start gap-2.5 border-b border-border pb-2.5 last:border-0 last:pb-0 text-xs">
                <Megaphone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold text-foreground">{a.title}</p>
                    <StatusBadge status={a.audience === "All Parents" ? "Upcoming" : "Active"} />
                  </div>
                  <p className="mt-0.5 text-muted-foreground line-clamp-2">{a.description}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
