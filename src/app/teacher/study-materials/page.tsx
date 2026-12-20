"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FileText, Plus, Trash2, Upload } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/page-header";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SUBJECTS } from "@/lib/constants";
import { studyMaterialSchema, type StudyMaterialFormValues } from "@/lib/validations";
import { useAuth } from "@/contexts/auth-context";
import { useAppData } from "@/contexts/app-data-context";
import { formatDate, todayISO } from "@/lib/utils";
import type { StudyMaterial } from "@/types";

export default function TeacherStudyMaterialsPage() {
  const { user } = useAuth();
  const { db, addMaterial, deleteMaterial } = useAppData();

  const teacherId = user?.linkedEntityId ?? "TCH-001";
  const teacher = db.teachers.find((t) => t.id === teacherId);
  const myBatches = db.batches.filter((b) =>
    (teacher?.assignedBatchIds ?? []).includes(b.id)
  );
  const myBatchIds = new Set(myBatches.map((b) => b.id));
  const materials = db.studyMaterials.filter((m) => myBatchIds.has(m.batchId));
  const batchMap = new Map(db.batches.map((b) => [b.id, b]));

  const [open, setOpen] = React.useState(false);
  const [deleting, setDeleting] = React.useState<StudyMaterial | null>(null);

  const form = useForm<StudyMaterialFormValues>({
    resolver: zodResolver(studyMaterialSchema),
    defaultValues: {
      title: "",
      subject: teacher?.subjects[0] ?? SUBJECTS[0],
      batchId: myBatches[0]?.id ?? "",
      description: "",
      fileName: "",
      fileType: "PDF",
      fileSize: "1.8 MB",
      uploadDate: todayISO(),
    },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    form.setValue("fileName", file.name, { shouldValidate: true });
    const sizeMb = Math.max(0.1, file.size / (1024 * 1024)).toFixed(1);
    form.setValue("fileSize", `${sizeMb} MB`);
    if (file.name.toLowerCase().endsWith(".docx")) form.setValue("fileType", "DOCX");
    else if (file.name.toLowerCase().endsWith(".pptx")) form.setValue("fileType", "PPTX");
    else if (file.name.toLowerCase().endsWith(".zip")) form.setValue("fileType", "ZIP");
    else form.setValue("fileType", "PDF");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Study Materials"
        description="Upload lecture notes, formula sheets, and practice assignments for your batches."
        actions={
          <Button
            onClick={() => {
              form.reset({
                title: "",
                subject: teacher?.subjects[0] ?? SUBJECTS[0],
                batchId: myBatches[0]?.id ?? "",
                description: "",
                fileName: "",
                fileType: "PDF",
                fileSize: "1.8 MB",
                uploadDate: todayISO(),
              });
              setOpen(true);
            }}
          >
            <Plus className="h-4 w-4" /> Upload Material
          </Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {materials.map((m) => (
          <Card key={m.id} className="flex flex-col">
            <CardContent className="p-5 flex-1 flex flex-col">
              <div className="flex items-start justify-between gap-2">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-accent-soft text-primary">
                  <FileText className="h-4 w-4" />
                </div>
                <div className="flex items-center gap-1.5">
                  <Badge variant="default">{m.fileType}</Badge>
                  <Button variant="ghost" size="icon-sm" onClick={() => setDeleting(m)}>
                    <Trash2 className="h-3.5 w-3.5 text-destructive" />
                  </Button>
                </div>
              </div>
              <h3 className="mt-3 text-[15px] font-semibold text-foreground">{m.title}</h3>
              <p className="mt-1 text-xs text-muted-foreground flex-1">{m.description}</p>
              <div className="mt-4 border-t border-border pt-3 flex items-center justify-between text-[11px] text-muted-foreground">
                <span>{batchMap.get(m.batchId)?.code} · {m.subject}</span>
                <span>{m.fileSize} · {formatDate(m.uploadDate)}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Upload Study Material</DialogTitle>
            <DialogDescription>Select a document file and share it with your batch.</DialogDescription>
          </DialogHeader>
          <form
            onSubmit={form.handleSubmit((vals) => {
              addMaterial({ ...vals, teacherId });
              toast.success("Study material uploaded and students notified.");
              setOpen(false);
            })}
            className="space-y-4"
          >
            <div className="space-y-1.5">
              <Label>Material Title *</Label>
              <Input placeholder="e.g. Modern Physics DPP-05" {...form.register("title")} />
              {form.formState.errors.title && (
                <p className="text-xs text-destructive">{form.formState.errors.title.message}</p>
              )}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Subject</Label>
                <Select value={form.watch("subject")} onValueChange={(v) => form.setValue("subject", v)}>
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
                <Select value={form.watch("batchId")} onValueChange={(v) => form.setValue("batchId", v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {myBatches.map((b) => (
                      <SelectItem key={b.id} value={b.id}>{b.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Description *</Label>
              <Textarea rows={2} placeholder="Brief overview of what this resource covers…" {...form.register("description")} />
            </div>
            <div className="space-y-1.5">
              <Label>Select File *</Label>
              <label className="flex cursor-pointer items-center justify-center gap-2 rounded-md border border-dashed border-input bg-background px-4 py-5 text-xs text-muted-foreground hover:border-primary hover:bg-accent-soft/40 transition-colors">
                <Upload className="h-4 w-4 text-primary" />
                <span>{form.watch("fileName") || "Click to choose PDF, DOCX, PPTX or ZIP"}</span>
                <input type="file" className="hidden" onChange={handleFileChange} />
              </label>
              <Input placeholder="Or type filename (e.g. optics-notes.pdf)" {...form.register("fileName")} />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
              <Button type="submit">Publish Material</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={Boolean(deleting)}
        onOpenChange={(open) => !open && setDeleting(null)}
        title="Delete study material?"
        description={`Remove "${deleting?.title ?? ""}"?`}
        confirmLabel="Delete"
        onConfirm={() => {
          if (deleting) {
            deleteMaterial(deleting.id);
            toast.success("Material deleted.");
          }
        }}
      />
    </div>
  );
}
