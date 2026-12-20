"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bell,
  CalendarDays,
  ClipboardCheck,
  FileSpreadsheet,
  GraduationCap,
  IndianRupee,
  Layers,
  UserPlus,
  Users,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatDistanceToNow, parseISO } from "date-fns";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { ChartCard } from "@/components/shared/chart-card";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ENROLLMENT_TREND } from "@/data/mock-data";
import { useAppData } from "@/contexts/app-data-context";
import { useTheme } from "@/themes/theme-provider";
import {
  computeFeeStatus,
  computeNetFees,
  computeRemainingFees,
  formatCurrency,
  formatDate,
  formatTime12h,
} from "@/lib/utils";

export default function AdminDashboardPage() {
  const { db } = useAppData();
  const { tokens } = useTheme();

  const metrics = React.useMemo(() => {
    const totalStudents = db.students.length;
    const activeBatches = db.batches.filter((b) => b.status === "Active").length;
    const activeTeachers = db.teachers.filter((t) => t.status === "Active").length;
    const newLeads = db.leads.filter((l) => l.status === "New Inquiry").length;

    const totalNet = db.students.reduce((sum, s) => sum + computeNetFees(s), 0);
    const collected = db.students.reduce((sum, s) => sum + s.paidAmount, 0);
    const pending = Math.max(0, totalNet - collected);
    const overdue = db.students
      .filter((s) => computeFeeStatus(s) === "Overdue")
      .reduce((sum, s) => sum + computeRemainingFees(s), 0);

    const presentCount = db.attendance.filter((a) => a.status === "Present").length;
    const absentCount = db.attendance.filter((a) => a.status === "Absent").length;
    const lateCount = db.attendance.filter((a) => a.status === "Late").length;
    const totalAtt = db.attendance.length || 1;
    const attPercent = Math.round(((presentCount + lateCount * 0.5) / totalAtt) * 1000) / 10;

    return {
      totalStudents,
      activeBatches,
      activeTeachers,
      newLeads,
      collected,
      pending,
      overdue,
      presentCount,
      absentCount,
      lateCount,
      attPercent,
    };
  }, [db]);

  const batchMap = React.useMemo(
    () => new Map(db.batches.map((b) => [b.id, b])),
    [db.batches]
  );

  const feeChartData = [
    { name: "Collected", amount: metrics.collected, color: tokens.success },
    { name: "Pending", amount: Math.max(0, metrics.pending - metrics.overdue), color: tokens.warning },
    { name: "Overdue", amount: metrics.overdue, color: tokens.destructive },
  ];

  const attendanceChartData = [
    { name: "Present", value: metrics.presentCount, color: tokens.success },
    { name: "Late", value: metrics.lateCount, color: tokens.warning },
    { name: "Absent", value: metrics.absentCount, color: tokens.destructive },
  ];

  const recentAdmissions = React.useMemo(
    () =>
      [...db.students]
        .sort((a, b) => (a.admissionDate < b.admissionDate ? 1 : -1))
        .slice(0, 5),
    [db.students]
  );

  const upcomingTests = React.useMemo(
    () => db.tests.filter((t) => t.status === "Scheduled").slice(0, 3),
    [db.tests]
  );

  const mondayClasses = React.useMemo(
    () => db.timetable.filter((t) => t.day === "Monday").slice(0, 3),
    [db.timetable]
  );

  const dueReminders = React.useMemo(
    () =>
      db.students
        .filter((s) => computeFeeStatus(s) === "Overdue")
        .slice(0, 2),
    [db.students]
  );

  const recentNotifications = React.useMemo(
    () =>
      db.notifications
        .filter((n) => n.targetRoles.includes("admin"))
        .sort((a, b) => (a.timestamp < b.timestamp ? 1 : -1))
        .slice(0, 5),
    [db.notifications]
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Admin Overview"
        description={`Welcome back. Here's how ${db.settings.name} is performing for session ${db.settings.academicYear}.`}
        actions={
          <>
            <Button variant="outline" asChild>
              <Link href="/admin/leads">
                <UserPlus className="h-4 w-4" />
                Manage Leads
              </Link>
            </Button>
            <Button asChild>
              <Link href="/admin/students">
                <GraduationCap className="h-4 w-4" />
                New Admission
              </Link>
            </Button>
          </>
        }
      />

      {/* Top 6 KPI Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatCard
          label="Total Students"
          value={metrics.totalStudents}
          trend="+4 this month"
          trendType="positive"
          icon={GraduationCap}
          highlight
        />
        <StatCard
          label="Active Batches"
          value={metrics.activeBatches}
          subtext={`${db.batches.length} total batches`}
          icon={Layers}
        />
        <StatCard
          label="Total Teachers"
          value={db.teachers.length}
          subtext={`${metrics.activeTeachers} active faculty`}
          icon={Users}
        />
        <StatCard
          label="New Leads"
          value={metrics.newLeads}
          subtext={`${db.leads.length} total inquiries`}
          trend="Action needed"
          trendType="neutral"
          icon={UserPlus}
        />
        <StatCard
          label="Fees Collected"
          value={formatCurrency(metrics.collected)}
          trendType="positive"
          subtext="Academic year"
          icon={IndianRupee}
        />
        <StatCard
          label="Pending Fees"
          value={formatCurrency(metrics.pending)}
          trend={metrics.overdue > 0 ? `${formatCurrency(metrics.overdue)} overdue` : "On track"}
          trendType={metrics.overdue > 0 ? "negative" : "positive"}
          icon={ClipboardCheck}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <ChartCard
          title="Student Enrollment Overview"
          description="Monthly inquiries vs confirmed enrollments (2026)"
          className="lg:col-span-5"
        >
          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ENROLLMENT_TREND} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke={tokens.border} vertical={false} />
                <XAxis
                  dataKey="month"
                  tick={{ fill: tokens.mutedForeground, fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: tokens.mutedForeground, fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: 8,
                    backgroundColor: tokens.popover,
                    border: `1px solid ${tokens.border}`,
                    color: tokens.popoverForeground,
                    boxShadow: "0 4px 12px rgba(0,0,0,0.18)",
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="inquiries" name="Inquiries" fill={tokens.chart2} radius={[4, 4, 0, 0]} />
                <Bar dataKey="enrolled" name="Enrolled" fill={tokens.chart1} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard
          title="Fee Collection Overview"
          description="Collected, upcoming pending, and overdue balances"
          className="lg:col-span-4"
        >
          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={feeChartData} layout="vertical" margin={{ left: 8, right: 16 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={tokens.border} horizontal={false} />
                <XAxis
                  type="number"
                  tickFormatter={(v) => `₹${Math.round(v / 100000)}L`}
                  tick={{ fill: tokens.mutedForeground, fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={72}
                  tick={{ fill: tokens.foreground, fontSize: 12, fontWeight: 500 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  formatter={(v: number) => formatCurrency(v)}
                  contentStyle={{
                    borderRadius: 8,
                    backgroundColor: tokens.popover,
                    border: `1px solid ${tokens.border}`,
                    color: tokens.popoverForeground,
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="amount" name="Amount" radius={[0, 4, 4, 0]} barSize={28}>
                  {feeChartData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard
          title="Attendance Overview"
          description="Last 30 days distribution"
          className="lg:col-span-3"
        >
          <div className="relative h-[190px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={attendanceChartData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={52}
                  outerRadius={76}
                  paddingAngle={2}
                >
                  {attendanceChartData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    borderRadius: 8,
                    backgroundColor: tokens.popover,
                    border: `1px solid ${tokens.border}`,
                    color: tokens.popoverForeground,
                    fontSize: 12,
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-xl font-bold text-foreground">
                {metrics.attPercent}%
              </span>
              <span className="text-[10px] text-muted-foreground">Average</span>
            </div>
          </div>
          <div className="mt-2 grid grid-cols-3 gap-2 text-center text-xs">
            {attendanceChartData.map((d) => (
              <div key={d.name} className="rounded-md bg-background p-1.5">
                <p className="font-semibold text-foreground">{d.value}</p>
                <p className="text-[10px] text-muted-foreground">{d.name}</p>
              </div>
            ))}
          </div>
        </ChartCard>
      </div>

      {/* Bottom Data Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Recent Admissions */}
        <Card className="lg:col-span-6">
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <CardTitle>Recent Admissions</CardTitle>
            <Link
              href="/admin/students"
              className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:text-primary-hover"
            >
              View all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-y border-border bg-background text-[11px] uppercase text-muted-foreground">
                  <tr>
                    <th className="px-5 py-2.5 font-semibold">Student</th>
                    <th className="px-4 py-2.5 font-semibold">Batch</th>
                    <th className="px-4 py-2.5 font-semibold">Admitted</th>
                    <th className="px-5 py-2.5 font-semibold">Fee Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {recentAdmissions.map((st) => (
                    <tr key={st.id} className="hover:bg-muted/50">
                      <td className="px-5 py-3">
                        <Link
                          href={`/admin/students/${st.id}`}
                          className="font-medium text-foreground hover:text-primary"
                        >
                          {st.name}
                        </Link>
                        <p className="text-[11px] text-muted-foreground">{st.course}</p>
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {batchMap.get(st.batchId)?.name ?? st.batchId}
                      </td>
                      <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">
                        {formatDate(st.admissionDate)}
                      </td>
                      <td className="px-5 py-3">
                        <StatusBadge status={computeFeeStatus(st)} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Activities */}
        <Card className="lg:col-span-3">
          <CardHeader className="pb-3">
            <CardTitle>Upcoming Activities</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-xs">
            <div className="space-y-2">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                Scheduled Tests
              </p>
              {upcomingTests.map((t) => (
                <Link
                  key={t.id}
                  href={`/admin/tests/${t.id}`}
                  className="flex items-start gap-2.5 rounded-md border border-border p-2.5 hover:border-accent-border hover:bg-accent-soft/30 transition-colors"
                >
                  <FileSpreadsheet className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <div className="min-w-0">
                    <p className="font-medium text-foreground truncate">{t.name}</p>
                    <p className="text-[11px] text-muted-foreground">
                      {formatDate(t.date)} · {batchMap.get(t.batchId)?.code}
                    </p>
                  </div>
                </Link>
              ))}
            </div>

            <div className="space-y-2 pt-1">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                Next Classes (Monday)
              </p>
              {mondayClasses.map((c) => (
                <div
                  key={c.id}
                  className="flex items-center gap-2.5 rounded-md bg-background px-2.5 py-2"
                >
                  <CalendarDays className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-foreground truncate">
                      {c.subject} · {batchMap.get(c.batchId)?.code}
                    </p>
                    <p className="text-[10px] text-muted-foreground">
                      {formatTime12h(c.startTime)} · {c.classroom}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {dueReminders.length > 0 && (
              <div className="space-y-1.5 pt-1">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-destructive">
                  Overdue Fee Reminders
                </p>
                {dueReminders.map((s) => (
                  <Link
                    key={s.id}
                    href="/admin/fees"
                    className="flex items-center justify-between rounded-md border border-destructive-border bg-destructive-soft/60 px-2.5 py-2"
                  >
                    <span className="font-medium text-foreground truncate">{s.name}</span>
                    <span className="font-semibold text-destructive-foreground shrink-0 ml-2">
                      {formatCurrency(computeRemainingFees(s))}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Notifications */}
        <Card className="lg:col-span-3">
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <CardTitle>Recent Updates</CardTitle>
            <Link
              href="/admin/notifications"
              className="text-xs font-medium text-primary hover:text-primary-hover"
            >
              All
            </Link>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentNotifications.map((n) => (
              <div
                key={n.id}
                className="flex items-start gap-2.5 border-b border-border pb-3 last:border-0 last:pb-0"
              >
                <div
                  className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md ${
                    n.read ? "bg-muted text-muted-foreground" : "bg-accent-soft text-primary"
                  }`}
                >
                  <Bell className="h-3.5 w-3.5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-foreground leading-snug">
                    {n.title}
                  </p>
                  <p className="mt-0.5 text-[10px] text-subtle">
                    {formatDistanceToNow(parseISO(n.timestamp), { addSuffix: true })}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
