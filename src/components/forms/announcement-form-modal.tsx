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
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AUDIENCE_TYPES } from "@/lib/constants";
import { todayISO } from "@/lib/utils";
import { announcementSchema, type AnnouncementFormValues } from "@/lib/validations";
import type { Batch } from "@/types";

interface AnnouncementFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  batches: Batch[];
  onSubmit: (values: AnnouncementFormValues) => void;
}

export function AnnouncementFormModal({
  open,
  onOpenChange,
  batches,
  onSubmit,
}: AnnouncementFormModalProps) {
  const form = useForm<AnnouncementFormValues>({
    resolver: zodResolver(announcementSchema),
    defaultValues: {
      title: "",
      description: "",
      audience: "All Students",
      targetBatchId: batches[0]?.id ?? "",
      publishDate: todayISO(),
      pinned: false,
    },
  });

  React.useEffect(() => {
    if (open) {
      form.reset({
        title: "",
        description: "",
        audience: "All Students",
        targetBatchId: batches[0]?.id ?? "",
        publishDate: todayISO(),
        pinned: false,
      });
    }
  }, [open, batches, form]);

  const audience = form.watch("audience");

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>New Announcement</DialogTitle>
          <DialogDescription>
            Publish an update to students, parents, teachers, or a specific batch.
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
            <Label>Title *</Label>
            <Input placeholder="e.g. Winter Mock Test Schedule" {...form.register("title")} />
            {form.formState.errors.title && (
              <p className="text-xs text-destructive">{form.formState.errors.title.message}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label>Description *</Label>
            <Textarea rows={4} placeholder="Write the complete announcement message…" {...form.register("description")} />
            {form.formState.errors.description && (
              <p className="text-xs text-destructive">{form.formState.errors.description.message}</p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Target Audience</Label>
              <Select
                value={audience}
                onValueChange={(v) =>
                  form.setValue("audience", v as AnnouncementFormValues["audience"])
                }
              >
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {AUDIENCE_TYPES.map((a) => (
                    <SelectItem key={a} value={a}>{a}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Publish Date *</Label>
              <Input type="date" {...form.register("publishDate")} />
            </div>
          </div>

          {audience === "Specific Batch" && (
            <div className="space-y-1.5">
              <Label>Select Target Batch</Label>
              <Select
                value={form.watch("targetBatchId") || batches[0]?.id}
                onValueChange={(v) => form.setValue("targetBatchId", v)}
              >
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {batches.map((b) => (
                    <SelectItem key={b.id} value={b.id}>
                      {b.name} ({b.code})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          <div className="flex items-center gap-2 pt-1">
            <Checkbox
              id="pin-ann"
              checked={form.watch("pinned")}
              onCheckedChange={(v) => form.setValue("pinned", Boolean(v))}
            />
            <Label htmlFor="pin-ann" className="font-normal text-muted-foreground cursor-pointer">
              Pin announcement to top of feed
            </Label>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Publish Announcement</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
