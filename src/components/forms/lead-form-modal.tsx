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
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  COUNSELORS,
  COURSES,
  LEAD_SOURCES,
  LEAD_STATUSES,
} from "@/lib/constants";
import { leadSchema, type LeadFormValues } from "@/lib/validations";
import { todayISO } from "@/lib/utils";
import type { Lead } from "@/types";

interface LeadFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialLead?: Lead | null;
  onSubmit: (values: LeadFormValues) => void;
}

export function LeadFormModal({
  open,
  onOpenChange,
  initialLead,
  onSubmit,
}: LeadFormModalProps) {
  const form = useForm<LeadFormValues>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      studentName: "",
      parentName: "",
      phone: "",
      email: "",
      interestedCourse: COURSES[0],
      leadSource: LEAD_SOURCES[0],
      assignedCounselor: COUNSELORS[0],
      status: "New Inquiry",
      followUpDate: todayISO(),
      notes: "",
    },
  });

  React.useEffect(() => {
    if (open) {
      if (initialLead) {
        form.reset({
          studentName: initialLead.studentName,
          parentName: initialLead.parentName,
          phone: initialLead.phone,
          email: initialLead.email,
          interestedCourse: initialLead.interestedCourse,
          leadSource: initialLead.leadSource,
          assignedCounselor: initialLead.assignedCounselor,
          status: initialLead.status,
          followUpDate: initialLead.followUpDate,
          notes: initialLead.notes,
        });
      } else {
        form.reset({
          studentName: "",
          parentName: "",
          phone: "",
          email: "",
          interestedCourse: COURSES[0],
          leadSource: LEAD_SOURCES[0],
          assignedCounselor: COUNSELORS[0],
          status: "New Inquiry",
          followUpDate: todayISO(),
          notes: "",
        });
      }
    }
  }, [open, initialLead, form]);

  const handleSave = (values: LeadFormValues) => {
    onSubmit(values);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>
            {initialLead ? "Edit Lead Inquiry" : "Add New Lead"}
          </DialogTitle>
          <DialogDescription>
            Capture inquiry details and schedule the next counselor follow-up.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(handleSave)} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label>Student Name *</Label>
              <Input placeholder="e.g. Reyansh Deshmukh" {...form.register("studentName")} />
              {form.formState.errors.studentName && (
                <p className="text-xs text-destructive">{form.formState.errors.studentName.message}</p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label>Parent Name *</Label>
              <Input placeholder="e.g. Nitin Deshmukh" {...form.register("parentName")} />
              {form.formState.errors.parentName && (
                <p className="text-xs text-destructive">{form.formState.errors.parentName.message}</p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label>Mobile Number *</Label>
              <Input placeholder="+91 98200 00000" {...form.register("phone")} />
              {form.formState.errors.phone && (
                <p className="text-xs text-destructive">{form.formState.errors.phone.message}</p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label>Email *</Label>
              <Input placeholder="parent@email.com" {...form.register("email")} />
              {form.formState.errors.email && (
                <p className="text-xs text-destructive">{form.formState.errors.email.message}</p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label>Interested Course</Label>
              <Select
                value={form.watch("interestedCourse")}
                onValueChange={(v) => form.setValue("interestedCourse", v)}
              >
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {COURSES.map((c) => (
                    <SelectItem key={c} value={c}>{c}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Lead Source</Label>
              <Select
                value={form.watch("leadSource")}
                onValueChange={(v) => form.setValue("leadSource", v)}
              >
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {LEAD_SOURCES.map((s) => (
                    <SelectItem key={s} value={s}>{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Assigned Counselor</Label>
              <Select
                value={form.watch("assignedCounselor")}
                onValueChange={(v) => form.setValue("assignedCounselor", v)}
              >
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {COUNSELORS.map((c) => (
                    <SelectItem key={c} value={c}>{c}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Lead Status</Label>
              <Select
                value={form.watch("status")}
                onValueChange={(v) =>
                  form.setValue("status", v as LeadFormValues["status"])
                }
              >
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {LEAD_STATUSES.map((st) => (
                    <SelectItem key={st} value={st}>{st}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label>Next Follow-up Date *</Label>
              <Input type="date" {...form.register("followUpDate")} />
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label>Counselor Notes</Label>
              <Textarea rows={3} placeholder="Key discussion points, preferred timings, scholarship requests…" {...form.register("notes")} />
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">
              {initialLead ? "Save Changes" : "Create Lead"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
