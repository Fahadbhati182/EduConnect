"use client";

import * as React from "react";
import {
  Archive,
  Calendar,
  Download,
  FileSpreadsheet,
  FileText,
  HardDrive,
  Presentation,
  Search,
  User,
} from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/page-header";
import { EmptyState } from "@/components/shared/empty-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAuth } from "@/contexts/auth-context";
import { useAppData } from "@/contexts/app-data-context";
import { downloadTextFile, formatDate } from "@/lib/utils";
import type { StudyMaterial } from "@/types";

const FILE_TYPE_META: Record<
  StudyMaterial["fileType"],
  { icon: React.ElementType; label: string; containerClass: string; badgeClass: string }
> = {
  PDF: {
    icon: FileText,
    label: "PDF",
    containerClass: "bg-accent-soft text-primary border border-accent-border",
    badgeClass: "bg-accent-soft text-accent-foreground border-accent-border",
  },
  PPTX: {
    icon: Presentation,
    label: "PPTX",
    containerClass: "bg-warning-soft text-warning border border-warning-border",
    badgeClass: "bg-warning-soft text-warning-foreground border-warning-border",
  },
  DOCX: {
    icon: FileSpreadsheet,
    label: "DOCX",
    containerClass: "bg-success-soft text-success border border-success-border",
    badgeClass: "bg-success-soft text-success-foreground border-success-border",
  },
  ZIP: {
    icon: Archive,
    label: "ZIP",
    containerClass: "bg-muted text-foreground border border-border",
    badgeClass: "bg-muted text-muted-foreground border-border",
  },
};

export default function StudentStudyMaterialsPage() {
  const { user } = useAuth();
  const { db } = useAppData();
  const [search, setSearch] = React.useState("");
  const [subject, setSubject] = React.useState("All");
  const [fileType, setFileType] = React.useState("All");

  const student = db.students.find((s) => s.id === (user?.linkedEntityId ?? "STU-001"));
  const teacherMap = new Map(db.teachers.map((t) => [t.id, t]));

  const materials = React.useMemo(
    () => db.studyMaterials.filter((m) => m.batchId === student?.batchId),
    [db.studyMaterials, student]
  );

  const subjects = React.useMemo(
    () => Array.from(new Set(materials.map((m) => m.subject))),
    [materials]
  );

  const filtered = materials.filter((m) => {
    if (subject !== "All" && m.subject !== subject) return false;
    if (fileType !== "All" && m.fileType !== fileType) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        m.title.toLowerCase().includes(q) ||
        m.subject.toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Study Materials"
        description="Access lecture notes, formula sheets, and assignments for your batch."
      />

      {/* Search & Filter Toolbar */}
      <div className="flex flex-col gap-3 rounded-xl border border-border bg-card p-3.5 shadow-card sm:flex-row sm:items-center">
        <div className="relative flex-1 sm:max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle" />
          <Input
            placeholder="Search notes, topics, or formula sheets…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-background/70"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2.5 sm:ml-auto">
          <Select value={subject} onValueChange={setSubject}>
            <SelectTrigger className="w-[165px] bg-background/70">
              <SelectValue placeholder="All Subjects" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All Subjects</SelectItem>
              {subjects.map((s) => (
                <SelectItem key={s} value={s}>
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={fileType} onValueChange={setFileType}>
            <SelectTrigger className="w-[140px] bg-background/70">
              <SelectValue placeholder="All Types" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All File Types</SelectItem>
              <SelectItem value="PDF">PDF</SelectItem>
              <SelectItem value="PPTX">PPTX</SelectItem>
              <SelectItem value="DOCX">DOCX</SelectItem>
              <SelectItem value="ZIP">ZIP</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Materials Grid */}
      {filtered.length === 0 ? (
        <EmptyState
          title="No study materials found"
          description="Try adjusting your search query, subject filter, or file type."
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((m) => {
            const meta = FILE_TYPE_META[m.fileType] ?? FILE_TYPE_META.PDF;
            const Icon = meta.icon;
            const teacherName = teacherMap.get(m.teacherId)?.name ?? "Faculty";

            return (
              <Card
                key={m.id}
                className="group flex flex-col rounded-xl border-border/80 bg-card shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-card-hover"
              >
                <CardContent className="flex flex-1 flex-col p-5">
                  {/* Top Row: Icon + File Type Badge */}
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${meta.containerClass}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <Badge
                      variant="outline"
                      className={`px-2 py-0.5 text-[10px] font-semibold tracking-wide ${meta.badgeClass}`}
                    >
                      {meta.label}
                    </Badge>
                  </div>

                  {/* Title & Subject */}
                  <div className="mt-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                      {m.subject}
                    </p>
                    <h3 className="mt-1 text-[16px] font-semibold leading-snug text-foreground group-hover:text-primary transition-colors">
                      {m.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="mt-2 flex-1 text-[13px] leading-relaxed text-muted-foreground line-clamp-3">
                    {m.description}
                  </p>

                  {/* Metadata */}
                  <div className="mt-5 grid grid-cols-2 gap-2 rounded-lg bg-muted/60 px-3 py-2.5 text-[11px] text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5 truncate">
                      <User className="h-3.5 w-3.5 shrink-0 text-primary/80" />
                      <span className="truncate">{teacherName}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 justify-end">
                      <HardDrive className="h-3.5 w-3.5 shrink-0" />
                      <span>{m.fileSize}</span>
                    </span>
                    <span className="col-span-2 inline-flex items-center gap-1.5 border-t border-border/70 pt-2">
                      <Calendar className="h-3.5 w-3.5 shrink-0" />
                      <span>Uploaded {formatDate(m.uploadDate)}</span>
                    </span>
                  </div>

                  {/* Download Action */}
                  <div className="mt-4">
                    <Button
                      variant="secondary"
                      className="w-full border border-border bg-muted/80 text-foreground hover:border-primary/40 hover:bg-accent-soft hover:text-primary"
                      onClick={() => {
                        downloadTextFile(
                          `${m.fileName}.txt`,
                          `Ember Academy Study Material\nTitle: ${m.title}\nSubject: ${m.subject}\nUploaded by: ${teacherName}\nDate: ${m.uploadDate}\n\n${m.description}\n\n(Demo file placeholder)`
                        );
                        toast.success(`Downloading ${m.fileName}`);
                      }}
                    >
                      <Download className="h-4 w-4" />
                      Download {meta.label}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
