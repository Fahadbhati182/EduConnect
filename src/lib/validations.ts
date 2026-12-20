import { z } from "zod";

export const loginSchema = z.object({
  identifier: z.string().min(3, "Enter a valid email or mobile number"),
  password: z.string().min(4, "Password must be at least 4 characters"),
  rememberMe: z.boolean().optional(),
});

export type LoginFormValues = z.infer<typeof loginSchema>;

export const leadSchema = z.object({
  studentName: z.string().min(2, "Student name is required"),
  parentName: z.string().min(2, "Parent name is required"),
  phone: z.string().min(10, "Enter a valid 10-digit mobile number"),
  email: z.string().email("Enter a valid email address"),
  interestedCourse: z.string().min(1, "Select a course"),
  leadSource: z.string().min(1, "Select a lead source"),
  assignedCounselor: z.string().min(1, "Assign a counselor"),
  status: z.enum([
    "New Inquiry",
    "Contacted",
    "Demo Booked",
    "Demo Attended",
    "Enrolled",
    "Lost",
  ]),
  followUpDate: z.string().min(1, "Select a follow-up date"),
  notes: z.string().optional(),
});

export type LeadFormValues = z.infer<typeof leadSchema>;

export const studentSchema = z.object({
  name: z.string().min(2, "Student name is required"),
  dob: z.string().min(1, "Date of birth is required"),
  gender: z.enum(["Male", "Female", "Other"]),
  phone: z.string().min(10, "Enter a valid mobile number"),
  email: z.string().email("Enter a valid email address"),
  parentName: z.string().min(2, "Parent name is required"),
  parentContact: z.string().min(10, "Enter parent contact number"),
  address: z.string().min(5, "Address is required"),
  course: z.string().min(1, "Select a course"),
  batchId: z.string().min(1, "Select a batch"),
  admissionDate: z.string().min(1, "Admission date is required"),
  totalFees: z.coerce.number().min(1000, "Enter total course fees"),
  discount: z.coerce.number().min(0, "Discount cannot be negative").default(0),
  initialPayment: z.coerce.number().min(0, "Payment cannot be negative").default(0),
  nextDueDate: z.string().optional(),
});

export type StudentFormValues = z.infer<typeof studentSchema>;

export const teacherSchema = z.object({
  name: z.string().min(2, "Teacher name is required"),
  email: z.string().email("Enter a valid email address"),
  phone: z.string().min(10, "Enter a valid phone number"),
  qualification: z.string().min(2, "Qualification is required"),
  experienceYears: z.coerce.number().min(0).max(50),
  subjects: z.array(z.string()).min(1, "Select at least one subject"),
  assignedBatchIds: z.array(z.string()).default([]),
  joiningDate: z.string().min(1, "Joining date is required"),
  status: z.enum(["Active", "Inactive"]).default("Active"),
});

export type TeacherFormValues = z.infer<typeof teacherSchema>;

export const batchSchema = z.object({
  name: z.string().min(2, "Batch name is required"),
  code: z.string().min(2, "Batch code is required"),
  course: z.string().min(1, "Select a course"),
  teacherId: z.string().min(1, "Assign a primary teacher"),
  subjects: z.array(z.string()).min(1, "Select at least one subject"),
  capacity: z.coerce.number().min(5, "Minimum capacity is 5").max(200),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().min(1, "End date is required"),
  room: z.string().min(1, "Assign a classroom"),
  scheduleSummary: z.string().min(3, "Schedule summary is required"),
  status: z.enum(["Active", "Upcoming", "Completed"]).default("Active"),
});

export type BatchFormValues = z.infer<typeof batchSchema>;

export const timetableSlotSchema = z.object({
  day: z.enum([
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ]),
  startTime: z.string().min(1, "Start time required"),
  endTime: z.string().min(1, "End time required"),
  batchId: z.string().min(1, "Select a batch"),
  subject: z.string().min(1, "Select a subject"),
  teacherId: z.string().min(1, "Assign a teacher"),
  classroom: z.string().min(1, "Select a classroom"),
});

export type TimetableSlotFormValues = z.infer<typeof timetableSlotSchema>;

export const feePaymentSchema = z.object({
  studentId: z.string().min(1, "Select a student"),
  amount: z.coerce.number().min(100, "Minimum payment amount is ₹100"),
  paymentDate: z.string().min(1, "Select payment date"),
  paymentMethod: z.enum(["Cash", "UPI", "Bank Transfer", "Card", "Cheque"]),
  status: z.enum(["Completed", "Pending", "Failed"]).default("Completed"),
  notes: z.string().optional(),
});

export type FeePaymentFormValues = z.infer<typeof feePaymentSchema>;

export const testSchema = z.object({
  name: z.string().min(3, "Test name is required"),
  subject: z.string().min(1, "Select a subject"),
  batchId: z.string().min(1, "Select a batch"),
  date: z.string().min(1, "Select a test date"),
  maxMarks: z.coerce.number().min(10, "Maximum marks must be at least 10").max(1000),
  passingMarks: z.coerce.number().min(1, "Passing marks required"),
  durationMinutes: z.coerce.number().min(15).max(360),
  status: z.enum(["Scheduled", "Ongoing", "Completed", "Marks Pending"]).default("Scheduled"),
});

export type TestFormValues = z.infer<typeof testSchema>;

export const announcementSchema = z.object({
  title: z.string().min(3, "Title is required"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  audience: z.enum(["All Students", "All Parents", "Teachers", "Specific Batch"]),
  targetBatchId: z.string().optional(),
  publishDate: z.string().min(1, "Publish date is required"),
  pinned: z.boolean().optional(),
});

export type AnnouncementFormValues = z.infer<typeof announcementSchema>;

export const studyMaterialSchema = z.object({
  title: z.string().min(3, "Title is required"),
  subject: z.string().min(1, "Select a subject"),
  batchId: z.string().min(1, "Select a batch"),
  description: z.string().min(5, "Add a brief description"),
  fileName: z.string().min(1, "Select or enter a file name"),
  fileType: z.enum(["PDF", "DOCX", "PPTX", "ZIP"]),
  fileSize: z.string().default("1.2 MB"),
  uploadDate: z.string().min(1, "Upload date is required"),
});

export type StudyMaterialFormValues = z.infer<typeof studyMaterialSchema>;

export const settingsSchema = z.object({
  name: z.string().min(2, "Institute name is required"),
  tagline: z.string().optional(),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(10, "Enter a valid phone number"),
  address: z.string().min(5, "Address is required"),
  city: z.string().min(2, "City is required"),
  state: z.string().min(2, "State is required"),
  pincode: z.string().min(6, "Enter valid pincode"),
  academicYear: z.string().min(4),
  gstNumber: z.string().optional(),
  receiptPrefix: z.string().min(2),
  notifyAttendance: z.boolean(),
  notifyFees: z.boolean(),
  notifyTests: z.boolean(),
  notifyAnnouncements: z.boolean(),
});

export type SettingsFormValues = z.infer<typeof settingsSchema>;
