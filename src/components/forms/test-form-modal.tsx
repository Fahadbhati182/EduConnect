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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SUBJECTS } from "@/lib/constants";
import { todayISO } from "@/lib/utils";
import { testSchema, type TestFormValues } from "@/lib/validations";
import type { Batch, TestItem } from "@/types";

interface TestFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  batches: Batch[];
  initialTest?: TestItem | null;
  onSubmit: (values: TestFormValues) => void;
}

export function TestFormModal({
  open,
  onOpenChange,
  batches,
  initialTest,
  onSubmit,
}: TestFormModalProps) {
  const form = useForm<TestFormValues>({
    resolver: zodResolver(testSchema),
    defaultValues: {
      name: "",
      subject: SUBJECTS[0],
      batchId: batches[0]?.id ?? "",
      date: todayISO(),
      maxMarks: 100,
      passingMarks: 35,
      durationMinutes: 90,
      status: "Scheduled",
    },
  });

  React.useEffect(() => {
    if (!open) return;
    if (initialTest) {
      form.reset({
        name: initialTest.name,
        subject: initialTest.subject,
        batchId: initialTest.batchId,
        date: initialTest.date,
        maxMarks: initialTest.maxMarks,
        passingMarks: initialTest.passingMarks,
        durationMinutes: initialTest.durationMinutes,
        status: initialTest.status,
      });
    } else {
      form.reset({
        name: "",
        subject: SUBJECTS[0],
        batchId: batches[0]?.id ?? "",
        date: todayISO(),
        maxMarks: 100,
        passingMarks: 35,
        durationMinutes: 90,
        status: "Scheduled",
      });
    }
  }, [open, initialTest, batches, form]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>{initialTest ? "Edit Test" : "Schedule New Test"}</DialogTitle>
          <DialogDescription>
            Configure test metadata and automatically link enrolled batch students.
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
            <Label>Test Name *</Label>
            <Input placeholder="e.g. Modern Physics Unit Test" {...form.register("name")} />
            {form.formState.errors.name && (
              <p className="text-xs text-destructive">{form.formState.errors.name.message}</p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Subject</Label>
              <Select
                value={form.watch("subject")}
                onValueChange={(v) => form.setValue("subject", v)}
              >
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {SUBJECTS.map((s) => (
                    <SelectItem key={s} value={s}>{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Batch</Label>
              <Select
                value={form.watch("batchId")}
                onValueChange={(v) => form.setValue("batchId", v)}
              >
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {batches.map((b) => (
                    <SelectItem key={b.id} value={b.id}>{b.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Test Date *</Label>
              <Input type="date" {...form.register("date")} />
            </div>
            <div className="space-y-1.5">
              <Label>Duration (minutes)</Label>
              <Input type="number" {...form.register("durationMinutes")} />
            </div>
            <div className="space-y-1.5">
              <Label>Maximum Marks</Label>
              <Input type="number" {...form.register("maxMarks")} />
            </div>
            <div className="space-y-1.5">
              <Label>Passing Marks</Label>
              <Input type="number" {...form.register("passingMarks")} />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label>Status</Label>
            <Select
              value={form.watch("status")}
              onValueChange={(v) => form.setValue("status", v as TestFormValues["status"])}
            >
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="Scheduled">Scheduled</SelectItem>
                <SelectItem value="Ongoing">Ongoing</SelectItem>
                <SelectItem value="Marks Pending">Marks Pending</SelectItem>
                <SelectItem value="Completed">Completed</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">
              {initialTest ? "Save Changes" : "Create Test"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
