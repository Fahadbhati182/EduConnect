"use client";

import * as React from "react";
import { Megaphone, Pin } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { ParentChildSelector, useParentChildren } from "@/components/shared/parent-child-selector";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useAppData } from "@/contexts/app-data-context";
import { formatDate } from "@/lib/utils";

export default function ParentAnnouncementsPage() {
  const { db } = useAppData();
  const { activeChild } = useParentChildren();
  const batchMap = new Map(db.batches.map((b) => [b.id, b]));

  const visible = db.announcements
    .filter(
      (a) =>
        a.audience === "All Parents" ||
        a.audience === "All Students" ||
        (a.audience === "Specific Batch" && a.targetBatchId === activeChild?.batchId)
    )
    .sort((a, b) => (a.publishDate < b.publishDate ? 1 : -1));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Announcements"
        description={`Institute and batch notices for ${activeChild?.name ?? "your child"}.`}
        actions={<ParentChildSelector />}
      />
      <div className="space-y-3">
        {visible.map((a) => (
          <Card key={a.id} className={a.pinned ? "border-accent-border" : undefined}>
            <CardContent className="p-5 flex items-start gap-3">
              <div className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md ${a.pinned ? "bg-primary text-white" : "bg-accent-soft text-primary"}`}>
                {a.pinned ? <Pin className="h-4 w-4" /> : <Megaphone className="h-4 w-4" />}
              </div>
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-[15px] font-semibold text-foreground">{a.title}</h3>
                  <Badge variant="default">
                    {a.audience === "Specific Batch" && a.targetBatchId
                      ? batchMap.get(a.targetBatchId)?.name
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
    </div>
  );
}
