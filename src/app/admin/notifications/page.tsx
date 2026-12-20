"use client";

import * as React from "react";
import {
  Bell,
  BookOpen,
  CheckCheck,
  ClipboardCheck,
  FileSpreadsheet,
  IndianRupee,
  Megaphone,
} from "lucide-react";
import { formatDistanceToNow, parseISO } from "date-fns";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useAppData } from "@/contexts/app-data-context";
import { cn } from "@/lib/utils";
import type { NotificationType } from "@/types";

const ICON_MAP: Record<NotificationType, React.ElementType> = {
  attendance: ClipboardCheck,
  fee: IndianRupee,
  result: FileSpreadsheet,
  material: BookOpen,
  announcement: Megaphone,
};

export default function AdminNotificationsPage() {
  const { db, markNotificationRead, markAllNotificationsRead } = useAppData();

  const items = React.useMemo(
    () =>
      db.notifications
        .filter((n) => n.targetRoles.includes("admin"))
        .sort((a, b) => (a.timestamp < b.timestamp ? 1 : -1)),
    [db.notifications]
  );

  const unread = items.filter((i) => !i.read).length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Notifications Center"
        description={`${unread} unread institute notifications.`}
        actions={
          <Button
            variant="outline"
            disabled={unread === 0}
            onClick={() => {
              markAllNotificationsRead("admin");
              toast.success("All notifications marked as read.");
            }}
          >
            <CheckCheck className="h-4 w-4" /> Mark All Read
          </Button>
        }
      />

      <Card>
        <CardContent className="p-0 divide-y divide-border">
          {items.map((n) => {
            const Icon = ICON_MAP[n.type] ?? Bell;
            return (
              <div
                key={n.id}
                onClick={() => !n.read && markNotificationRead(n.id)}
                className={cn(
                  "flex cursor-pointer items-start gap-4 p-4 transition-colors hover:bg-muted",
                  !n.read && "bg-accent-soft/45"
                )}
              >
                <div
                  className={cn(
                    "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md",
                    n.read ? "bg-muted text-muted-foreground" : "bg-primary text-white"
                  )}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-semibold text-foreground">{n.title}</p>
                    <span className="shrink-0 text-[11px] text-subtle">
                      {formatDistanceToNow(parseISO(n.timestamp), { addSuffix: true })}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">{n.message}</p>
                </div>
                {!n.read && (
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" />
                )}
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
