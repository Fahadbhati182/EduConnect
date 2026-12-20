"use client";

import * as React from "react";
import { Megaphone, Pin, Plus } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/page-header";
import { AnnouncementFormModal } from "@/components/forms/announcement-form-modal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useAuth } from "@/contexts/auth-context";
import { useAppData } from "@/contexts/app-data-context";
import { formatDate } from "@/lib/utils";

export default function TeacherAnnouncementsPage() {
  const { user } = useAuth();
  const { db, addAnnouncement } = useAppData();
  const [open, setOpen] = React.useState(false);

  const teacherId = user?.linkedEntityId ?? "TCH-001";
  const teacher = db.teachers.find((t) => t.id === teacherId);
  const myBatches = db.batches.filter((b) =>
    (teacher?.assignedBatchIds ?? []).includes(b.id)
  );
  const myBatchIds = new Set(myBatches.map((b) => b.id));
  const batchMap = new Map(db.batches.map((b) => [b.id, b]));

  const visible = db.announcements
    .filter(
      (a) =>
        a.audience === "Teachers" ||
        a.audience === "All Students" ||
        a.audience === "All Parents" ||
        (a.targetBatchId && myBatchIds.has(a.targetBatchId))
    )
    .sort((a, b) => (a.publishDate < b.publishDate ? 1 : -1));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Announcements"
        description="Read institute notices and post updates for your batches."
        actions={
          <Button onClick={() => setOpen(true)}>
            <Plus className="h-4 w-4" /> Post Announcement
          </Button>
        }
      />

      <div className="space-y-3">
        {visible.map((a) => (
          <Card key={a.id} className={a.pinned ? "border-accent-border" : undefined}>
            <CardContent className="p-5 flex items-start gap-3">
              <div className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md ${a.pinned ? "bg-primary text-white" : "bg-accent-soft text-primary"}`}>
                {a.pinned ? <Pin className="h-4 w-4" /> : <Megaphone className="h-4 w-4" />}
              </div>
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-[15px] font-semibold text-foreground">{a.title}</h3>
                  <Badge variant="default">
                    {a.audience === "Specific Batch" && a.targetBatchId
                      ? batchMap.get(a.targetBatchId)?.name ?? a.targetBatchId
                      : a.audience}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{a.description}</p>
                <p className="text-xs text-subtle">
                  {formatDate(a.publishDate)} · {a.authorName}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <AnnouncementFormModal
        open={open}
        onOpenChange={setOpen}
        batches={myBatches}
        onSubmit={(values) => {
          addAnnouncement({
            title: values.title,
            description: values.description,
            audience: values.audience,
            targetBatchId: values.audience === "Specific Batch" ? values.targetBatchId : undefined,
            publishDate: values.publishDate,
            authorName: user?.name ?? "Dr. Meera Deshmukh",
            authorRole: "teacher",
            pinned: values.pinned,
          });
          toast.success("Announcement posted!");
        }}
      />
    </div>
  );
}
