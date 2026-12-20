"use client";

import * as React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Award, BarChart3, Save, TrendingDown, Users } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { ChartCard } from "@/components/shared/chart-card";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useAppData } from "@/contexts/app-data-context";
import { useTheme } from "@/themes/theme-provider";
import { calculatePercentage, formatDate } from "@/lib/utils";

export default function AdminTestDetailPage() {
  const params = useParams<{ id: string }>();
  const { db, saveTestMarks } = useAppData();
  const { tokens } = useTheme();

  const test = db.tests.find((t) => t.id === params.id);
  const batch = test ? db.batches.find((b) => b.id === test.batchId) : undefined;
  const studentMap = React.useMemo(
    () => new Map(db.students.map((s) => [s.id, s])),
    [db.students]
  );

  const [markDraft, setMarkDraft] = React.useState<Record<string, string>>({});

  React.useEffect(() => {
    if (!test) return;
    const init: Record<string, string> = {};
    for (const m of test.marks) {
      init[m.studentId] = m.obtainedMarks === null ? "" : String(m.obtainedMarks);
    }
    setMarkDraft(init);
  }, [test]);

  if (!test) {
    return (
      <div className="space-y-4">
        <Button variant="outline" asChild>
          <Link href="/admin/tests">
            <ArrowLeft className="h-4 w-4" /> Back to Tests
          </Link>
        </Button>
        <Card className="p-8 text-center text-sm text-muted-foreground">Test not found.</Card>
      </div>
    );
  }

  const numericScores = test.marks
    .map((m) => {
      const raw = markDraft[m.studentId];
      if (raw === undefined || raw === "") return null;
      const n = Number(raw);
      return Number.isFinite(n) ? n : null;
    })
    .filter((n): n is number => n !== null);

  const highest = numericScores.length ? Math.max(...numericScores) : 0;
  const lowest = numericScores.length ? Math.min(...numericScores) : 0;
  const average = numericScores.length
    ? Math.round((numericScores.reduce((a, b) => a + b, 0) / numericScores.length) * 10) / 10
    : 0;

  const chartData = test.marks.map((m) => {
    const st = studentMap.get(m.studentId);
    const val = markDraft[m.studentId];
    const score = val !== "" && val !== undefined ? Number(val) : 0;
    return {
      name: (st?.name ?? m.studentId).split(" ")[0],
      score,
    };
  });

  const handleSave = () => {
    const updatedMarks = test.marks.map((m) => {
      const raw = markDraft[m.studentId];
      if (raw === "" || raw === undefined) return { ...m, obtainedMarks: null };
      const clamped = Math.max(0, Math.min(test.maxMarks, Number(raw)));
      return { ...m, obtainedMarks: Number.isFinite(clamped) ? clamped : null };
    });
    saveTestMarks(test.id, updatedMarks);
    toast.success("Test marks saved and percentages updated.");
  };

  return (
    <div className="space-y-6">
      <Button variant="ghost" size="sm" asChild>
        <Link href="/admin/tests">
          <ArrowLeft className="h-4 w-4" /> Tests & Marks
        </Link>
      </Button>

      <PageHeader
        title={test.name}
        description={`${test.subject} · ${batch?.name ?? test.batchId} · ${formatDate(test.date)} · Max ${test.maxMarks} marks`}
        actions={
          <>
            <StatusBadge status={test.status} className="h-8 px-3 text-xs" />
            <Button onClick={handleSave}>
              <Save className="h-4 w-4" /> Save Marks
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Highest Score" value={`${highest} / ${test.maxMarks}`} icon={Award} highlight />
        <StatCard label="Average Score" value={`${average} / ${test.maxMarks}`} icon={BarChart3} />
        <StatCard label="Lowest Score" value={`${lowest} / ${test.maxMarks}`} icon={TrendingDown} />
        <StatCard label="Students Evaluated" value={`${numericScores.length} / ${test.marks.length}`} icon={Users} />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <Card className="xl:col-span-7">
          <CardHeader><CardTitle>Marks Entry Sheet</CardTitle></CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-y border-border bg-background text-[11px] uppercase text-muted-foreground">
                  <tr>
                    <th className="px-5 py-2.5">Student</th>
                    <th className="px-4 py-2.5">ID</th>
                    <th className="px-4 py-2.5">Max</th>
                    <th className="px-4 py-2.5">Obtained</th>
                    <th className="px-4 py-2.5">%</th>
                    <th className="px-5 py-2.5">Result</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {test.marks.map((m) => {
                    const st = studentMap.get(m.studentId);
                    const raw = markDraft[m.studentId] ?? "";
                    const parsed = raw !== "" ? Number(raw) : null;
                    const pct = parsed !== null ? calculatePercentage(parsed, test.maxMarks) : null;
                    return (
                      <tr key={m.studentId}>
                        <td className="px-5 py-2.5 font-medium text-foreground">
                          {st?.name ?? m.studentId}
                        </td>
                        <td className="px-4 py-2.5 font-mono text-muted-foreground">{m.studentId}</td>
                        <td className="px-4 py-2.5 text-muted-foreground">{test.maxMarks}</td>
                        <td className="px-4 py-2.5">
                          <Input
                            type="number"
                            min={0}
                            max={test.maxMarks}
                            value={raw}
                            onChange={(e) =>
                              setMarkDraft((prev) => ({
                                ...prev,
                                [m.studentId]: e.target.value,
                              }))
                            }
                            placeholder="—"
                            className="h-8 w-20"
                          />
                        </td>
                        <td className="px-4 py-2.5 font-semibold text-accent-foreground">
                          {pct !== null ? `${pct}%` : "—"}
                        </td>
                        <td className="px-5 py-2.5">
                          {parsed !== null ? (
                            <StatusBadge status={parsed >= test.passingMarks ? "Pass" : "Fail"} />
                          ) : (
                            <StatusBadge status="Pending" />
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <ChartCard
          title="Batch Performance Chart"
          description="Marks distribution across students"
          className="xl:col-span-5"
        >
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke={tokens.border} vertical={false} />
                <XAxis dataKey="name" tick={{ fill: tokens.mutedForeground, fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, test.maxMarks]} tick={{ fill: tokens.mutedForeground, fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 8, backgroundColor: tokens.popover, border: `1px solid ${tokens.border}`, color: tokens.popoverForeground, fontSize: 12 }} />
                <Bar dataKey="score" name="Score" fill={tokens.chart1} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>
    </div>
  );
}
