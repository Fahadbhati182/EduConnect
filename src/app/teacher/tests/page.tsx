"use client";

import * as React from "react";
import { Plus, Save } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { TestFormModal } from "@/components/forms/test-form-modal";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/contexts/auth-context";
import { useAppData } from "@/contexts/app-data-context";
import { calculatePercentage, formatDate } from "@/lib/utils";

export default function TeacherTestsPage() {
  const { user } = useAuth();
  const { db, addTest, saveTestMarks } = useAppData();

  const teacherId = user?.linkedEntityId ?? "TCH-001";
  const teacher = db.teachers.find((t) => t.id === teacherId);
  const myBatches = db.batches.filter((b) =>
    (teacher?.assignedBatchIds ?? []).includes(b.id)
  );
  const myBatchIds = new Set(myBatches.map((b) => b.id));
  const myTests = db.tests.filter((t) => myBatchIds.has(t.batchId));

  const [selectedTestId, setSelectedTestId] = React.useState(myTests[0]?.id ?? "");
  const [createOpen, setCreateOpen] = React.useState(false);
  const [markDraft, setMarkDraft] = React.useState<Record<string, string>>({});

  const activeTest = myTests.find((t) => t.id === selectedTestId) ?? myTests[0];
  const studentMap = new Map(db.students.map((s) => [s.id, s]));
  const batchMap = new Map(db.batches.map((b) => [b.id, b]));

  React.useEffect(() => {
    if (!activeTest) return;
    const init: Record<string, string> = {};
    for (const m of activeTest.marks) {
      init[m.studentId] = m.obtainedMarks === null ? "" : String(m.obtainedMarks);
    }
    setMarkDraft(init);
  }, [activeTest]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Tests & Marks Entry"
        description="Create assessments and enter marks for your assigned batches."
        actions={
          <Button onClick={() => setCreateOpen(true)}>
            <Plus className="h-4 w-4" /> Create Test
          </Button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-4 space-y-2.5">
          {myTests.map((t) => {
            const isSelected = t.id === activeTest?.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setSelectedTestId(t.id)}
                className={`w-full rounded-lg border p-3.5 text-left transition-colors ${
                  isSelected
                    ? "border-primary bg-accent-soft"
                    : "border-border bg-card hover:border-accent-border"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-semibold text-foreground leading-snug">{t.name}</p>
                  <StatusBadge status={t.status} />
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {batchMap.get(t.batchId)?.name} · {t.subject}
                </p>
                <p className="mt-0.5 text-[11px] text-subtle">
                  {formatDate(t.date)} · Max {t.maxMarks} marks
                </p>
              </button>
            );
          })}
        </div>

        <Card className="lg:col-span-8">
          {activeTest ? (
            <>
              <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <CardTitle>{activeTest.name}</CardTitle>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Max Marks: {activeTest.maxMarks} · Passing: {activeTest.passingMarks}
                  </p>
                </div>
                <Button
                  size="sm"
                  onClick={() => {
                    const updated = activeTest.marks.map((m) => {
                      const raw = markDraft[m.studentId];
                      if (raw === "" || raw === undefined) return { ...m, obtainedMarks: null };
                      const clamped = Math.max(0, Math.min(activeTest.maxMarks, Number(raw)));
                      return { ...m, obtainedMarks: Number.isFinite(clamped) ? clamped : null };
                    });
                    saveTestMarks(activeTest.id, updated);
                    toast.success("Marks saved and published!");
                  }}
                >
                  <Save className="h-3.5 w-3.5" /> Save Marks
                </Button>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-y border-border bg-background text-[11px] uppercase text-muted-foreground">
                      <tr>
                        <th className="px-5 py-2.5">Student</th>
                        <th className="px-4 py-2.5">Roll No.</th>
                        <th className="px-4 py-2.5">Obtained / {activeTest.maxMarks}</th>
                        <th className="px-4 py-2.5">%</th>
                        <th className="px-5 py-2.5">Result</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {activeTest.marks.map((m) => {
                        const st = studentMap.get(m.studentId);
                        const raw = markDraft[m.studentId] ?? "";
                        const parsed = raw !== "" ? Number(raw) : null;
                        const pct = parsed !== null ? calculatePercentage(parsed, activeTest.maxMarks) : null;
                        return (
                          <tr key={m.studentId}>
                            <td className="px-5 py-2.5 font-medium text-foreground">{st?.name ?? m.studentId}</td>
                            <td className="px-4 py-2.5 font-mono text-muted-foreground">{st?.rollNumber}</td>
                            <td className="px-4 py-2.5">
                              <Input
                                type="number"
                                min={0}
                                max={activeTest.maxMarks}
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
                                <StatusBadge status={parsed >= activeTest.passingMarks ? "Pass" : "Fail"} />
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
            </>
          ) : (
            <CardContent className="p-8 text-center text-sm text-muted-foreground">
              Select a test to enter marks.
            </CardContent>
          )}
        </Card>
      </div>

      <TestFormModal
        open={createOpen}
        onOpenChange={setCreateOpen}
        batches={myBatches}
        onSubmit={(values) => {
          const created = addTest({ ...values, createdBy: teacherId });
          setSelectedTestId(created.id);
          toast.success("Test created!");
        }}
      />
    </div>
  );
}
