"use client";

import * as React from "react";
import { Megaphone, Pin, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/page-header";
import { AnnouncementFormModal } from "@/components/forms/announcement-form-modal";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useAppData } from "@/contexts/app-data-context";
import { useAuth } from "@/contexts/auth-context";
import { formatDate } from "@/lib/utils";
import type { Announcement } from "@/types";

export default function AdminAnnouncementsPage() {
  const { db, addAnnouncement, deleteAnnouncement } = useAppData();
  const { user } = useAuth();
  const [open, setOpen] = React.useState(false);
  const [deleting, setDeleting] = React.useState<Announcement | null>(null);

  const batchMap = React.useMemo(
    () => new Map(db.batches.map((b) => [b.id, b])),
    [db.batches]
  );

  const sorted = React.useMemo(
    () =>
      [...db.announcements].sort((a, b) => {
        if (Boolean(a.pinned) !== Boolean(b.pinned)) return a.pinned ? -1 : 1;
        return a.publishDate < b.publishDate ? 1 : -1;
      }),
    [db.announcements]
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Announcements"
        description="Publish institute notices, holiday alerts, and batch-specific updates."
        actions={
          <Button onClick={() => setOpen(true)}>
            <Plus className="h-4 w-4" /> New Announcement
          </Button>
        }
      />

      <div className="space-y-3">
        {sorted.map((a) => (
          <Card key={a.id} className={a.pinned ? "border-accent-border" : undefined}>
            <CardContent className="p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3 min-w-0">
                  <div className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md ${a.pinned ? "bg-primary text-white" : "bg-accent-soft text-primary"}`}>
                    {a.pinned ? <Pin className="h-4 w-4" /> : <Megaphone className="h-4 w-4" />}
                  </div>
                  <div className="min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-[15px] font-semibold text-foreground">{a.title}</h3>
                      {a.pinned && <Badge variant="solid">Pinned</Badge>}
                      <Badge variant="default">
                        {a.audience === "Specific Batch" && a.targetBatchId
                          ? batchMap.get(a.targetBatchId)?.name ?? a.targetBatchId
                          : a.audience}
                      </Badge>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">{a.description}</p>
                    <p className="text-xs text-subtle">
                      Published {formatDate(a.publishDate)} by {a.authorName} ({a.authorRole})
                    </p>
                  </div>
                </div>
                <Button variant="ghost" size="icon-sm" onClick={() => setDeleting(a)}>
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <AnnouncementFormModal
        open={open}
        onOpenChange={setOpen}
        batches={db.batches}
        onSubmit={(values) => {
          addAnnouncement({
            title: values.title,
            description: values.description,
            audience: values.audience,
            targetBatchId: values.audience === "Specific Batch" ? values.targetBatchId : undefined,
            publishDate: values.publishDate,
            authorName: user?.name ?? "Rajesh Kulkarni",
            authorRole: user?.role ?? "admin",
            pinned: values.pinned,
          });
          toast.success("Announcement published.");
        }}
      />

      <ConfirmDialog
        open={Boolean(deleting)}
        onOpenChange={(open) => !open && setDeleting(null)}
        title="Delete announcement?"
        description={`Remove "${deleting?.title ?? ""}" from the feed?`}
        confirmLabel="Delete"
        onConfirm={() => {
          if (deleting) {
            deleteAnnouncement(deleting.id);
            toast.success("Announcement deleted.");
          }
        }}
      />
    </div>
  );
}
