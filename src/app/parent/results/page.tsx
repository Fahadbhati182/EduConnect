"use client";

import * as React from "react";
import { Award, FileSpreadsheet, TrendingUp } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { StatusBadge } from "@/components/shared/status-badge";
import { ParentChildSelector, useParentChildren } from "@/components/shared/parent-child-selector";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAppData } from "@/contexts/app-data-context";
import { calculatePercentage, formatDate, getGradeLabel } from "@/lib/utils";

export default function ParentResultsPage() {
  const { db } = useAppData();
  const { activeChild } = useParentChildren();

  const results = React.useMemo(() => {
    if (!activeChild) return [];
    return db.tests
      .map((t) => {
        const m = t.marks.find((x) => x.studentId === activeChild.id);
        if (!m || m.obtainedMarks === null) return null;
        const pct = calculatePercentage(m.obtainedMarks, t.maxMarks);
        return {
          id: t.id,
          name: t.name,
          subject: t.subject,
          date: t.date,
          obtained: m.obtainedMarks,
          max: t.maxMarks,
          passing: t.passingMarks,
          pct,
          grade: getGradeLabel(pct),
        };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));
  }, [db.tests, activeChild]);

  if (!activeChild) return null;

  const avg = results.length
    ? Math.round((results.reduce((s, r) => s + r.pct, 0) / results.length) * 10) / 10
    : 0;
  const highest = results.length ? Math.max(...results.map((r) => r.pct)) : 0;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Test Results & Progress"
        description={`Subject-wise marks and test history for ${activeChild.name}.`}
        actions={<ParentChildSelector />}
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Average Performance" value={`${avg}%`} icon={TrendingUp} highlight />
        <StatCard label="Best Score" value={`${highest}%`} icon={Award} />
        <StatCard label="Completed Tests" value={results.length} icon={FileSpreadsheet} />
      </div>

      <Card>
        <CardHeader><CardTitle>Test History</CardTitle></CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-y border-border bg-background text-[11px] uppercase text-muted-foreground">
                <tr>
                  <th className="px-5 py-2.5">Test</th>
                  <th className="px-4 py-2.5">Subject</th>
                  <th className="px-4 py-2.5">Date</th>
                  <th className="px-4 py-2.5">Score</th>
                  <th className="px-4 py-2.5">%</th>
                  <th className="px-4 py-2.5">Grade</th>
                  <th className="px-5 py-2.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {results.map((r) => (
                  <tr key={r.id}>
                    <td className="px-5 py-3 font-medium text-foreground">{r.name}</td>
                    <td className="px-4 py-3 text-muted-foreground">{r.subject}</td>
                    <td className="px-4 py-3 text-muted-foreground">{formatDate(r.date)}</td>
                    <td className="px-4 py-3">{r.obtained} / {r.max}</td>
                    <td className="px-4 py-3 font-semibold text-accent-foreground">{r.pct}%</td>
                    <td className="px-4 py-3 font-semibold">{r.grade}</td>
                    <td className="px-5 py-3"><StatusBadge status={r.obtained >= r.passing ? "Pass" : "Fail"} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
