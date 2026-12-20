import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { format, isValid, parseISO } from "date-fns";
import type { FeeStatus, Student } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(safe);
}

export function formatDate(dateStr: string | Date | undefined): string {
  if (!dateStr) return "—";
  const parsed = typeof dateStr === "string" ? parseISO(dateStr) : dateStr;
  if (!isValid(parsed)) return String(dateStr);
  return format(parsed, "dd MMM yyyy");
}

export function formatShortDate(dateStr: string | Date | undefined): string {
  if (!dateStr) return "—";
  const parsed = typeof dateStr === "string" ? parseISO(dateStr) : dateStr;
  if (!isValid(parsed)) return String(dateStr);
  return format(parsed, "dd MMM");
}

export function formatTime12h(time24: string): string {
  if (!time24 || !time24.includes(":")) return time24;
  const [hStr, mStr] = time24.split(":");
  const h = parseInt(hStr, 10);
  const period = h >= 12 ? "PM" : "AM";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${mStr} ${period}`;
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
}

export function computeNetFees(student: Pick<Student, "totalFees" | "discount">): number {
  return Math.max(0, student.totalFees - student.discount);
}

export function computeRemainingFees(
  student: Pick<Student, "totalFees" | "discount" | "paidAmount">
): number {
  return Math.max(0, computeNetFees(student) - student.paidAmount);
}

export function computeFeeStatus(
  student: Pick<Student, "totalFees" | "discount" | "paidAmount" | "nextDueDate">
): FeeStatus {
  const remaining = computeRemainingFees(student);
  if (remaining <= 0) return "Paid";
  const today = format(new Date(), "yyyy-MM-dd");
  if (student.nextDueDate && student.nextDueDate < today) {
    return "Overdue";
  }
  if (student.paidAmount > 0) return "Partial";
  return "Pending";
}

export function generateId(prefix: string, existingCount: number): string {
  const num = existingCount + 1;
  return `${prefix}-${String(num).padStart(3, "0")}`;
}

export function calculatePercentage(obtained: number, max: number): number {
  if (!max || max <= 0) return 0;
  return Math.round((obtained / max) * 1000) / 10;
}

export function getGradeLabel(percentage: number): string {
  if (percentage >= 90) return "A+";
  if (percentage >= 80) return "A";
  if (percentage >= 70) return "B+";
  if (percentage >= 60) return "B";
  if (percentage >= 50) return "C";
  if (percentage >= 35) return "D";
  return "F";
}

export function todayISO(): string {
  return format(new Date(), "yyyy-MM-dd");
}

export function downloadTextFile(filename: string, content: string, mime = "text/plain") {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
