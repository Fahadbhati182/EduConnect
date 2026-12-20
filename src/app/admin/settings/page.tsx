"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { RotateCcw, Save } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/page-header";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { ThemeSettingsPanel } from "@/components/theme/ThemeSettingsPanel";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { settingsSchema, type SettingsFormValues } from "@/lib/validations";
import { useAppData } from "@/contexts/app-data-context";

export default function AdminSettingsPage() {
  const { db, updateSettings, resetDemoData } = useAppData();
  const [resetOpen, setResetOpen] = React.useState(false);

  const form = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      name: db.settings.name,
      tagline: db.settings.tagline,
      email: db.settings.email,
      phone: db.settings.phone,
      address: db.settings.address,
      city: db.settings.city,
      state: db.settings.state,
      pincode: db.settings.pincode,
      academicYear: db.settings.academicYear,
      gstNumber: db.settings.gstNumber,
      receiptPrefix: db.settings.receiptPrefix,
      notifyAttendance: db.settings.notifyAttendance,
      notifyFees: db.settings.notifyFees,
      notifyTests: db.settings.notifyTests,
      notifyAnnouncements: db.settings.notifyAnnouncements,
    },
  });

  React.useEffect(() => {
    form.reset({
      name: db.settings.name,
      tagline: db.settings.tagline,
      email: db.settings.email,
      phone: db.settings.phone,
      address: db.settings.address,
      city: db.settings.city,
      state: db.settings.state,
      pincode: db.settings.pincode,
      academicYear: db.settings.academicYear,
      gstNumber: db.settings.gstNumber,
      receiptPrefix: db.settings.receiptPrefix,
      notifyAttendance: db.settings.notifyAttendance,
      notifyFees: db.settings.notifyFees,
      notifyTests: db.settings.notifyTests,
      notifyAnnouncements: db.settings.notifyAnnouncements,
    });
  }, [db.settings, form]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Institute Settings"
        description="Configure institute branding, receipt metadata, and notification preferences."
        actions={
          <Button variant="outline" onClick={() => setResetOpen(true)}>
            <RotateCcw className="h-4 w-4" /> Reset Demo Data
          </Button>
        }
      />

      <ThemeSettingsPanel />

      <form
        onSubmit={form.handleSubmit((vals) => {
          updateSettings(vals);
          toast.success("Settings saved successfully.");
        })}
        className="space-y-5"
      >
        <Card>
          <CardHeader>
            <CardTitle>Institute Profile</CardTitle>
            <CardDescription>Displayed on dashboards, login portal, and fee receipts.</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label>Institute Name *</Label>
              <Input {...form.register("name")} />
            </div>
            <div className="space-y-1.5">
              <Label>Tagline</Label>
              <Input {...form.register("tagline")} />
            </div>
            <div className="space-y-1.5">
              <Label>Office Email *</Label>
              <Input {...form.register("email")} />
            </div>
            <div className="space-y-1.5">
              <Label>Contact Phone *</Label>
              <Input {...form.register("phone")} />
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label>Address *</Label>
              <Textarea rows={2} {...form.register("address")} />
            </div>
            <div className="space-y-1.5">
              <Label>City</Label>
              <Input {...form.register("city")} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>State</Label>
                <Input {...form.register("state")} />
              </div>
              <div className="space-y-1.5">
                <Label>Pincode</Label>
                <Input {...form.register("pincode")} />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Academic Year</Label>
              <Input {...form.register("academicYear")} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>GST Number</Label>
                <Input {...form.register("gstNumber")} />
              </div>
              <div className="space-y-1.5">
                <Label>Receipt Prefix</Label>
                <Input {...form.register("receiptPrefix")} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Notification Preferences</CardTitle>
            <CardDescription>Control automated alerts generated across portals.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { key: "notifyAttendance" as const, title: "Attendance Updates", desc: "Notify parents when daily attendance is submitted." },
              { key: "notifyFees" as const, title: "Fee Reminders", desc: "Generate reminders for upcoming and overdue installments." },
              { key: "notifyTests" as const, title: "Test Result Alerts", desc: "Notify students and parents once marks are published." },
              { key: "notifyAnnouncements" as const, title: "Announcements Broadcast", desc: "Push institute notices to target role notification bells." },
            ].map((item) => (
              <div
                key={item.key}
                className="flex items-center justify-between gap-4 rounded-md border border-border p-3.5"
              >
                <div>
                  <p className="text-sm font-medium text-foreground">{item.title}</p>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
                <Switch
                  checked={form.watch(item.key)}
                  onCheckedChange={(v) => form.setValue(item.key, v)}
                />
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button type="submit" size="lg">
            <Save className="h-4 w-4" /> Save Settings
          </Button>
        </div>
      </form>

      <ConfirmDialog
        open={resetOpen}
        onOpenChange={setResetOpen}
        title="Reset all demo data?"
        description="This restores the original 30 students, 8 teachers, 6 batches, 15 leads, 10 tests, and fee records."
        confirmLabel="Reset Data"
        onConfirm={() => {
          resetDemoData();
          toast.success("Demo database restored to initial state.");
        }}
      />
    </div>
  );
}
