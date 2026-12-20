"use client";

import * as React from "react";
import Link from "next/link";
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
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/auth-context";
import { useAppData } from "@/contexts/app-data-context";
import { cn } from "@/lib/utils";
import type { NotificationType } from "@/types";

const TYPE_ICONS: Record<NotificationType, React.ElementType> = {
  attendance: ClipboardCheck,
  fee: IndianRupee,
  result: FileSpreadsheet,
  material: BookOpen,
  announcement: Megaphone,
};

export function NotificationDropdown() {
  const { user } = useAuth();
  const { db, markNotificationRead, markAllNotificationsRead } = useAppData();
  const [open, setOpen] = React.useState(false);

  const visible = React.useMemo(() => {
    if (!user) return [];
    return db.notifications
      .filter((n) => n.targetRoles.includes(user.role))
      .sort((a, b) => (a.timestamp < b.timestamp ? 1 : -1));
  }, [db.notifications, user]);

  const unreadCount = visible.filter((n) => !n.read).length;

  const viewAllHref =
    user?.role === "admin"
      ? "/admin/notifications"
      : user?.role === "teacher"
        ? "/teacher/announcements"
        : user?.role === "student"
          ? "/student/announcements"
          : "/parent/announcements";

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          className="relative flex h-9 w-9 items-center justify-center rounded-md border border-border bg-card text-foreground transition-colors hover:bg-muted"
          aria-label="Notifications"
        >
          <Bell className="h-[17px] w-[17px]" />
          {unreadCount > 0 && (
            <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold text-white">
              {unreadCount > 9 ? "9+" : unreadCount}
            </span>
          )}
        </button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 sm:w-96 p-0">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <div>
            <p className="text-sm font-semibold text-foreground">Notifications</p>
            <p className="text-[11px] text-muted-foreground">
              {unreadCount} unread {unreadCount === 1 ? "update" : "updates"}
            </p>
          </div>
          {unreadCount > 0 && user && (
            <Button
              variant="ghost"
              size="sm"
              className="h-7 px-2 text-xs text-primary hover:text-primary-hover"
              onClick={() => markAllNotificationsRead(user.role)}
            >
              <CheckCheck className="h-3.5 w-3.5" />
              Mark all read
            </Button>
          )}
        </div>
        <div className="max-h-80 overflow-y-auto divide-y divide-border">
          {visible.slice(0, 6).map((item) => {
            const Icon = TYPE_ICONS[item.type] ?? Bell;
            return (
              <div
                key={item.id}
                onClick={() => {
                  markNotificationRead(item.id);
                  setOpen(false);
                }}
                className={cn(
                  "flex cursor-pointer items-start gap-3 px-4 py-3 transition-colors hover:bg-muted",
                  !item.read && "bg-accent-soft/50"
                )}
              >
                <div
                  className={cn(
                    "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md",
                    !item.read
                      ? "bg-primary text-white"
                      : "bg-muted text-muted-foreground"
                  )}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-foreground leading-snug">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-[11px] text-muted-foreground line-clamp-2">
                    {item.message}
                  </p>
                  <p className="mt-1 text-[10px] text-subtle">
                    {formatDistanceToNow(parseISO(item.timestamp), {
                      addSuffix: true,
                    })}
                  </p>
                </div>
                {!item.read && (
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" />
                )}
              </div>
            );
          })}
          {visible.length === 0 && (
            <div className="px-4 py-8 text-center text-xs text-muted-foreground">
              You&apos;re all caught up.
            </div>
          )}
        </div>
        <div className="border-t border-border p-2">
          <Link
            href={viewAllHref}
            onClick={() => setOpen(false)}
            className="block rounded-md py-1.5 text-center text-xs font-medium text-primary transition-colors hover:bg-accent-soft"
          >
            View all notifications
          </Link>
        </div>
      </PopoverContent>
    </Popover>
  );
}
