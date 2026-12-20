export type UserRole = "admin" | "teacher" | "student" | "parent";

export type LeadStatus =
  | "New Inquiry"
  | "Contacted"
  | "Demo Booked"
  | "Demo Attended"
  | "Enrolled"
  | "Lost";

export type FeeStatus = "Paid" | "Partial" | "Pending" | "Overdue";

export type AccountStatus = "Active" | "Inactive";

export type AttendanceStatus = "Present" | "Absent" | "Late";

export type PaymentMethod = "Cash" | "UPI" | "Bank Transfer" | "Card" | "Cheque";

export type PaymentStatus = "Completed" | "Pending" | "Failed";

export type TestStatus = "Scheduled" | "Ongoing" | "Completed" | "Marks Pending";

export type BatchStatus = "Active" | "Upcoming" | "Completed";

export type AudienceType =
  | "All Students"
  | "All Parents"
  | "Teachers"
  | "Specific Batch";

export type NotificationType =
  | "attendance"
  | "fee"
  | "result"
  | "material"
  | "announcement";

export type DayOfWeek =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  avatarInitials: string;
  linkedEntityId?: string; // teacherId, studentId, or parentId
}

export interface LeadFollowUp {
  id: string;
  date: string;
  note: string;
  counselor: string;
  outcome: string;
}

export interface Lead {
  id: string;
  studentName: string;
  parentName: string;
  phone: string;
  email: string;
  interestedCourse: string;
  leadSource: string;
  assignedCounselor: string;
  status: LeadStatus;
  followUpDate: string;
  notes: string;
  createdAt: string;
  followUps: LeadFollowUp[];
}

export interface Student {
  id: string;
  rollNumber: string;
  name: string;
  dob: string;
  gender: "Male" | "Female" | "Other";
  phone: string;
  email: string;
  parentId: string;
  parentName: string;
  parentContact: string;
  address: string;
  course: string;
  batchId: string;
  admissionDate: string;
  totalFees: number;
  discount: number;
  paidAmount: number;
  nextDueDate: string;
  accountStatus: AccountStatus;
}

export interface Teacher {
  id: string;
  name: string;
  email: string;
  phone: string;
  qualification: string;
  experienceYears: number;
  subjects: string[];
  assignedBatchIds: string[];
  joiningDate: string;
  status: AccountStatus;
}

export interface Batch {
  id: string;
  name: string;
  code: string;
  course: string;
  teacherId: string;
  subjects: string[];
  capacity: number;
  startDate: string;
  endDate: string;
  room: string;
  scheduleSummary: string;
  status: BatchStatus;
}

export interface TimetableSlot {
  id: string;
  day: DayOfWeek;
  startTime: string; // "08:00"
  endTime: string;   // "09:30"
  batchId: string;
  subject: string;
  teacherId: string;
  classroom: string;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  batchId: string;
  date: string; // YYYY-MM-DD
  status: AttendanceStatus;
  markedBy: string;
  remarks?: string;
}

export interface FeePayment {
  id: string;
  transactionId: string;
  studentId: string;
  amount: number;
  paymentDate: string; // YYYY-MM-DD
  paymentMethod: PaymentMethod;
  status: PaymentStatus;
  receiptNumber: string;
  notes?: string;
  collectedBy: string;
}

export interface TestMark {
  studentId: string;
  obtainedMarks: number | null;
  remarks?: string;
}

export interface TestItem {
  id: string;
  name: string;
  subject: string;
  batchId: string;
  date: string; // YYYY-MM-DD
  maxMarks: number;
  passingMarks: number;
  durationMinutes: number;
  status: TestStatus;
  createdBy: string;
  marks: TestMark[];
}

export interface StudyMaterial {
  id: string;
  title: string;
  subject: string;
  batchId: string;
  teacherId: string;
  description: string;
  fileName: string;
  fileType: "PDF" | "DOCX" | "PPTX" | "ZIP";
  fileSize: string;
  uploadDate: string; // YYYY-MM-DD
}

export interface Announcement {
  id: string;
  title: string;
  description: string;
  audience: AudienceType;
  targetBatchId?: string;
  publishDate: string; // YYYY-MM-DD
  authorName: string;
  authorRole: UserRole;
  pinned?: boolean;
}

export interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  timestamp: string; // ISO string
  read: boolean;
  targetRoles: UserRole[];
  link?: string;
}

export interface ParentAccount {
  id: string;
  name: string;
  email: string;
  phone: string;
  relation: "Father" | "Mother" | "Guardian";
  studentIds: string[];
}

export interface InstituteSettings {
  name: string;
  tagline: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  academicYear: string;
  gstNumber: string;
  currency: string;
  receiptPrefix: string;
  notifyAttendance: boolean;
  notifyFees: boolean;
  notifyTests: boolean;
  notifyAnnouncements: boolean;
}

export interface AppDatabase {
  version: number;
  leads: Lead[];
  students: Student[];
  teachers: Teacher[];
  parents: ParentAccount[];
  batches: Batch[];
  timetable: TimetableSlot[];
  attendance: AttendanceRecord[];
  payments: FeePayment[];
  tests: TestItem[];
  studyMaterials: StudyMaterial[];
  announcements: Announcement[];
  notifications: AppNotification[];
  settings: InstituteSettings;
}
