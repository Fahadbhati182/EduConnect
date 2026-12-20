"use client";

import * as React from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  Mail,
  Pencil,
  Phone,
  Plus,
  UserCheck,
} from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { LeadFormModal } from "@/components/forms/lead-form-modal";
import { StudentFormModal } from "@/components/forms/student-form-modal";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useAppData } from "@/contexts/app-data-context";
import { formatDate, todayISO } from "@/lib/utils";

export default function AdminLeadDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { db, updateLead, addLeadFollowUp, addStudent } = useAppData();
  const [editOpen, setEditOpen] = React.useState(false);
  const [convertOpen, setConvertOpen] = React.useState(false);
  const [noteText, setNoteText] = React.useState("");
  const [outcome, setOutcome] = React.useState("Follow-up completed");

  const lead = db.leads.find((l) => l.id === params.id);

  if (!lead) {
    return (
      <div className="space-y-4">
        <Button variant="outline" asChild>
          <Link href="/admin/leads">
            <ArrowLeft className="h-4 w-4" /> Back to Leads
          </Link>
        </Button>
        <Card className="p-8 text-center">
          <p className="text-sm font-medium text-foreground">Lead not found</p>
        </Card>
      </div>
    );
  }

  const handleAddFollowUp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteText.trim()) return;
    addLeadFollowUp(lead.id, {
      date: todayISO(),
      note: noteText.trim(),
      counselor: lead.assignedCounselor,
      outcome: outcome.trim() || "Updated",
    });
    setNoteText("");
    toast.success("Follow-up note added.");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/admin/leads">
            <ArrowLeft className="h-4 w-4" /> Leads
          </Link>
        </Button>
      </div>

      <PageHeader
        title={lead.studentName}
        description={`${lead.id} · ${lead.interestedCourse} · Added ${formatDate(lead.createdAt)}`}
        actions={
          <>
            <StatusBadge status={lead.status} className="h-8 px-3 text-xs" />
            <Button variant="outline" onClick={() => setEditOpen(true)}>
              <Pencil className="h-4 w-4" /> Edit Lead
            </Button>
            {lead.status !== "Enrolled" && (
              <Button onClick={() => setConvertOpen(true)}>
                <UserCheck className="h-4 w-4" /> Convert to Student
              </Button>
            )}
          </>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <Card className="lg:col-span-5">
          <CardHeader>
            <CardTitle>Lead Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <p className="text-muted-foreground">Parent / Guardian</p>
                <p className="mt-0.5 font-medium text-foreground">{lead.parentName}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Lead Source</p>
                <p className="mt-0.5 font-medium text-foreground">{lead.leadSource}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Counselor</p>
                <p className="mt-0.5 font-medium text-foreground">{lead.assignedCounselor}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Next Follow-up</p>
                <p className="mt-0.5 inline-flex items-center gap-1 font-medium text-accent-foreground">
                  <Calendar className="h-3.5 w-3.5" />
                  {formatDate(lead.followUpDate)}
                </p>
              </div>
            </div>

            <div className="space-y-2 border-t border-border pt-3 text-xs">
              <div className="flex items-center gap-2 text-foreground">
                <Phone className="h-3.5 w-3.5 text-primary" />
                {lead.phone}
              </div>
              <div className="flex items-center gap-2 text-foreground">
                <Mail className="h-3.5 w-3.5 text-primary" />
                {lead.email}
              </div>
            </div>

            <div className="border-t border-border pt-3">
              <p className="text-xs font-medium text-muted-foreground mb-1">Inquiry Notes</p>
              <p className="rounded-md bg-background p-3 text-xs leading-relaxed text-foreground">
                {lead.notes || "No initial notes recorded."}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-7">
          <CardHeader>
            <CardTitle>Follow-up History</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <form onSubmit={handleAddFollowUp} className="rounded-md border border-border bg-background p-4 space-y-3">
              <p className="text-xs font-semibold text-foreground">Log a follow-up call or visit</p>
              <div className="space-y-1.5">
                <Label>Outcome</Label>
                <Input value={outcome} onChange={(e) => setOutcome(e.target.value)} placeholder="e.g. Demo Scheduled" />
              </div>
              <div className="space-y-1.5">
                <Label>Notes</Label>
                <Textarea rows={2} value={noteText} onChange={(e) => setNoteText(e.target.value)} placeholder="Summarize the conversation…" />
              </div>
              <Button type="submit" size="sm">
                <Plus className="h-3.5 w-3.5" /> Add Follow-up
              </Button>
            </form>

            <div className="space-y-3">
              {lead.followUps.length === 0 ? (
                <p className="py-4 text-center text-xs text-muted-foreground">
                  No follow-ups logged yet.
                </p>
              ) : (
                lead.followUps.map((fu) => (
                  <div
                    key={fu.id}
                    className="rounded-md border border-border border-l-[3px] border-l-primary bg-card p-3.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-foreground">{fu.outcome}</span>
                      <span className="text-[11px] text-muted-foreground">
                        {formatDate(fu.date)} · {fu.counselor}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-muted-foreground">{fu.note}</p>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <LeadFormModal
        open={editOpen}
        onOpenChange={setEditOpen}
        initialLead={lead}
        onSubmit={(values) => {
          updateLead(lead.id, { ...values, notes: values.notes ?? "" });
          toast.success("Lead updated.");
        }}
      />

      <StudentFormModal
        open={convertOpen}
        onOpenChange={setConvertOpen}
        batches={db.batches}
        title={`Admit ${lead.studentName}`}
        prefill={{
          name: lead.studentName,
          parentName: lead.parentName,
          phone: lead.phone,
          parentContact: lead.phone,
          email: lead.email,
          course: lead.interestedCourse,
          address: "Pune, Maharashtra",
        }}
        onSubmit={(values) => {
          const student = addStudent({
            name: values.name,
            dob: values.dob,
            gender: values.gender,
            phone: values.phone,
            email: values.email,
            parentName: values.parentName,
            parentContact: values.parentContact,
            address: values.address,
            course: values.course,
            batchId: values.batchId,
            admissionDate: values.admissionDate,
            totalFees: values.totalFees,
            discount: values.discount,
            initialPayment: values.initialPayment,
            nextDueDate: values.nextDueDate || "2027-01-15",
            accountStatus: "Active",
          });
          updateLead(lead.id, { status: "Enrolled" });
          toast.success(`${student.name} converted to student (${student.id})!`);
          router.push(`/admin/students/${student.id}`);
        }}
      />
    </div>
  );
}
