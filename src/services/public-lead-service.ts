import { loadDatabase, saveDatabase } from "@/services/storage";
import { todayISO } from "@/lib/utils";
import type { Lead } from "@/types";

export interface PublicDemoLeadInput {
  studentName: string;
  currentClass: string;
  schoolName?: string;
  parentName: string;
  phone: string;
  email: string;
  interestedCourse: string;
  preferredSubject: string;
  preferredBatchTiming: string;
  preferredDemoDate: string;
  preferredTimeSlot: string;
  learningMode: "ONLINE" | "OFFLINE";
  message?: string;
}

export interface PublicInquiryLeadInput {
  fullName: string;
  phone: string;
  email: string;
  inquiryType: string;
  interestedCourse?: string;
  message: string;
}

export interface PublicLeadSubmissionPayload {
  id: string;
  studentName: string;
  parentName?: string;
  phone: string;
  email?: string;
  interestedCourse?: string;
  inquiryType: string;
  leadSource: "WEBSITE_DEMO" | "WEBSITE_INQUIRY";
  status: "NEW_INQUIRY";
  preferredDemoDate?: string;
  preferredTime?: string;
  learningMode?: "ONLINE" | "OFFLINE";
  message?: string;
  createdAt: string;
}

function appendToAdminLeadStore(payload: PublicLeadSubmissionPayload): Lead {
  const db = loadDatabase();
  const nextNum = db.leads.length + 1;
  const leadId = `LED-${String(nextNum).padStart(3, "0")}`;

  const noteParts = [
    `[${payload.leadSource}] ${payload.inquiryType}`,
    payload.preferredDemoDate ? `Preferred demo: ${payload.preferredDemoDate}` : "",
    payload.preferredTime ? `Time: ${payload.preferredTime}` : "",
    payload.learningMode ? `Mode: ${payload.learningMode}` : "",
    payload.message ? `Message: ${payload.message}` : "",
  ].filter(Boolean);

  const adminLead: Lead = {
    id: leadId,
    studentName: payload.studentName,
    parentName: payload.parentName || payload.studentName,
    phone: payload.phone,
    email: payload.email || "—",
    interestedCourse: payload.interestedCourse || "General Inquiry",
    leadSource:
      payload.leadSource === "WEBSITE_DEMO"
        ? "Website Demo Request"
        : "Website Inquiry",
    assignedCounselor: "Priya Nair",
    status: "New Inquiry",
    followUpDate: payload.preferredDemoDate || todayISO(),
    notes: noteParts.join(" · "),
    createdAt: todayISO(),
    followUps: [],
  };

  saveDatabase({
    ...db,
    leads: [adminLead, ...db.leads],
    notifications: [
      {
        id: `NOT-${String(db.notifications.length + 1).padStart(3, "0")}`,
        type: "announcement",
        title:
          payload.leadSource === "WEBSITE_DEMO"
            ? `New Demo Request: ${adminLead.studentName}`
            : `New Website Inquiry: ${adminLead.studentName}`,
        message: `${adminLead.interestedCourse} — ${adminLead.phone}`,
        timestamp: new Date().toISOString(),
        read: false,
        targetRoles: ["admin"],
        link: "/admin/leads",
      },
      ...db.notifications,
    ],
  });

  return adminLead;
}

/**
 * Centralized public lead submission service.
 * Future backend integration:
 *   - POST /api/public/leads/demo
 *   - POST /api/public/leads/inquiry
 * Currently persists to the local frontend demo store so submissions
 * appear in Admin Dashboard → Lead Management → New Inquiry.
 */
export const publicLeadService = {
  async submitDemoRequest(
    input: PublicDemoLeadInput
  ): Promise<{ mode: "demo"; payload: PublicLeadSubmissionPayload }> {
    await new Promise((r) => setTimeout(r, 650));

    const payload: PublicLeadSubmissionPayload = {
      id: `DEMO-${Date.now()}`,
      studentName: input.studentName,
      parentName: input.parentName,
      phone: input.phone,
      email: input.email,
      interestedCourse: input.interestedCourse,
      inquiryType: "Free Demo Class Request",
      leadSource: "WEBSITE_DEMO",
      status: "NEW_INQUIRY",
      preferredDemoDate: input.preferredDemoDate,
      preferredTime: input.preferredTimeSlot,
      learningMode: input.learningMode,
      message: [
        `Class: ${input.currentClass}`,
        input.schoolName ? `School: ${input.schoolName}` : "",
        `Subject: ${input.preferredSubject}`,
        `Batch: ${input.preferredBatchTiming}`,
        input.message || "",
      ]
        .filter(Boolean)
        .join(" | "),
      createdAt: new Date().toISOString(),
    };

    appendToAdminLeadStore(payload);
    return { mode: "demo", payload };
  },

  async submitGeneralInquiry(
    input: PublicInquiryLeadInput
  ): Promise<{ mode: "demo"; payload: PublicLeadSubmissionPayload }> {
    await new Promise((r) => setTimeout(r, 600));

    const payload: PublicLeadSubmissionPayload = {
      id: `INQ-${Date.now()}`,
      studentName: input.fullName,
      parentName: input.fullName,
      phone: input.phone,
      email: input.email,
      interestedCourse: input.interestedCourse || "General Inquiry",
      inquiryType: input.inquiryType,
      leadSource: "WEBSITE_INQUIRY",
      status: "NEW_INQUIRY",
      message: input.message,
      createdAt: new Date().toISOString(),
    };

    appendToAdminLeadStore(payload);
    return { mode: "demo", payload };
  },
};
