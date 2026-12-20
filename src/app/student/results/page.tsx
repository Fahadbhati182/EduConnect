"use client";

import * as React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Award, FileSpreadsheet, TrendingUp } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { ChartCard } from "@/components/shared/chart-card";
import { StatusBadge } from "@/components/shared/status-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/contexts/auth-context";
import { useAppData } from "@/contexts/app-data-context";
import { useTheme } from "@/themes/theme-provider";
import { calculatePercentage, formatDate, getGradeLabel } from "@/lib/utils";

export default function StudentResultsPage() {
  const { user } = useAuth();
  const { db } = useAppData();
  const { tokens } = useTheme();
  const studentId = user?.linkedEntityId ?? "STU-001";

  const results = React.useMemo(
    () =>
      db.tests
        .map((t) => {
          const m = t.marks.find((x) => x.studentId === studentId);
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
        .filter((x): x is NonNullable<typeof x> => Boolean(x)),
    [db.tests, studentId]
  );

  const avg = results.length
    ? Math.round((results.reduce((s, r) => s + r.pct, 0) / results.length) * 10) / 10
    : 0;
  const best = results.length ? Math.max(...results.map((r) => r.pct)) : 0;

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Test Results"
        description="View subject-wise marks, percentages, and academic performance trend."
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Average Score" value={`${avg}%`} icon={TrendingUp} highlight />
        <StatCard label="Highest Percentage" value={`${best}%`} icon={Award} />
        <StatCard label="Tests Evaluated" value={results.length} icon={FileSpreadsheet} />
      </div>

      <ChartCard title="Performance Overview" description="Percentage scored across evaluated tests">
        <div className="h-[260px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={results.map((r) => ({ name: r.subject, pct: r.pct }))}>
              <CartesianGrid strokeDasharray="3 3" stroke={tokens.border} vertical={false} />
              <XAxis dataKey="name" tick={{ fill: tokens.mutedForeground, fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} tickFormatter={(v) => `${v}%`} tick={{ fill: tokens.mutedForeground, fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip formatter={(v: number) => `${v}%`} contentStyle={{ borderRadius: 8, backgroundColor: tokens.popover, border: `1px solid ${tokens.border}`, color: tokens.popoverForeground, fontSize: 12 }} />
              <Bar dataKey="pct" name="Percentage" fill={tokens.chart1} radius={[4, 4, 0, 0]} barSize={44} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </ChartCard>

      <Card>
        <CardHeader><CardTitle>Detailed Scoreboard</CardTitle></CardHeader>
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
                  <th className="px-4 py-2.5">Grade</th>
                  <th className="px-5 py-2.5">Result</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {results.map((r) => (
                  <tr key={r.id}>
                    <td className="px-5 py-3 font-medium text-foreground">{r.name}</td>
                    <td className="px-4 py-3 text-muted-foreground">{r.subject}</td>
                    <td className="px-4 py-3 text-muted-foreground">{formatDate(r.date)}</td>
                    <td className="px-4 py-3 font-medium">{r.obtained} / {r.max}</td>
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
