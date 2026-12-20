import type {
  AudienceType,
  DayOfWeek,
  LeadStatus,
  PaymentMethod,
  UserRole,
} from "@/types";

export const APP_NAME = "Ember Academy";
export const APP_TAGLINE = "Coaching Management & Student Tracking";

export const DEMO_ACCOUNTS: {
  role: UserRole;
  name: string;
  email: string;
  password: string;
  phone: string;
  linkedEntityId?: string;
  description: string;
}[] = [
  {
    role: "admin",
    name: "Rajesh Kulkarni",
    email: "admin@demo.com",
    password: "admin123",
    phone: "+91 98201 44510",
    description: "Full institute oversight, admissions, fees & scheduling",
  },
  {
    role: "teacher",
    name: "Dr. Meera Deshmukh",
    email: "teacher@demo.com",
    password: "teacher123",
    phone: "+91 98204 77812",
    linkedEntityId: "TCH-001",
    description: "Physics faculty — assigned batches, attendance & tests",
  },
  {
    role: "student",
    name: "Aarav Sharma",
    email: "student@demo.com",
    password: "student123",
    phone: "+91 98331 20491",
    linkedEntityId: "STU-001",
    description: "JEE Advanced 2026 — timetable, results & materials",
  },
  {
    role: "parent",
    name: "Suresh Sharma",
    email: "parent@demo.com",
    password: "parent123",
    phone: "+91 98331 20490",
    linkedEntityId: "PAR-001",
    description: "Parent of Aarav Sharma & Ananya Sharma",
  },
];

export const ROLE_DEFAULT_ROUTES: Record<UserRole, string> = {
  admin: "/admin/dashboard",
  teacher: "/teacher/dashboard",
  student: "/student/dashboard",
  parent: "/parent/dashboard",
};

export const ROLE_LABELS: Record<UserRole, string> = {
  admin: "Administrator",
  teacher: "Faculty",
  student: "Student",
  parent: "Parent",
};

export const COURSES = [
  "JEE Main & Advanced",
  "NEET UG",
  "Class 12 Boards (PCM)",
  "Class 12 Boards (PCB)",
  "Class 11 Foundation",
  "Class 10 Boards",
];

export const SUBJECTS = [
  "Physics",
  "Chemistry",
  "Mathematics",
  "Biology",
  "English",
  "Mental Ability",
];

export const LEAD_SOURCES = [
  "Website Inquiry",
  "Google Ads",
  "Walk-in",
  "Student Referral",
  "Instagram",
  "School Seminar",
  "Justdial",
];

export const COUNSELORS = [
  "Priya Nair",
  "Rohan Joshi",
  "Kavita Menon",
  "Siddharth Rao",
];

export const LEAD_STATUSES: LeadStatus[] = [
  "New Inquiry",
  "Contacted",
  "Demo Booked",
  "Demo Attended",
  "Enrolled",
  "Lost",
];

export const PAYMENT_METHODS: PaymentMethod[] = [
  "UPI",
  "Cash",
  "Bank Transfer",
  "Card",
  "Cheque",
];

export const DAYS_OF_WEEK: DayOfWeek[] = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export const CLASSROOMS = [
  "Room 101",
  "Room 102",
  "Room 201",
  "Room 202",
  "Lab A",
  "Seminar Hall",
];

export const TIME_SLOTS = [
  "07:30",
  "08:00",
  "09:00",
  "09:30",
  "10:30",
  "11:00",
  "12:00",
  "14:00",
  "15:30",
  "16:00",
  "17:00",
  "17:30",
  "18:30",
  "19:00",
  "20:00",
];

export const AUDIENCE_TYPES: AudienceType[] = [
  "All Students",
  "All Parents",
  "Teachers",
  "Specific Batch",
];

export interface NavItemConfig {
  label: string;
  href: string;
  icon: string;
}

export const ROLE_NAV_ITEMS: Record<UserRole, NavItemConfig[]> = {
  admin: [
    { label: "Dashboard", href: "/admin/dashboard", icon: "LayoutDashboard" },
    { label: "Leads", href: "/admin/leads", icon: "UserPlus" },
    { label: "Students", href: "/admin/students", icon: "GraduationCap" },
    { label: "Teachers", href: "/admin/teachers", icon: "Users" },
    { label: "Batches", href: "/admin/batches", icon: "Layers" },
    { label: "Timetable", href: "/admin/timetable", icon: "CalendarDays" },
    { label: "Attendance", href: "/admin/attendance", icon: "ClipboardCheck" },
    { label: "Fees", href: "/admin/fees", icon: "IndianRupee" },
    { label: "Tests & Marks", href: "/admin/tests", icon: "FileSpreadsheet" },
    { label: "Announcements", href: "/admin/announcements", icon: "Megaphone" },
    { label: "Notifications", href: "/admin/notifications", icon: "Bell" },
    { label: "Settings", href: "/admin/settings", icon: "Settings" },
  ],
  teacher: [
    { label: "Dashboard", href: "/teacher/dashboard", icon: "LayoutDashboard" },
    { label: "My Schedule", href: "/teacher/schedule", icon: "CalendarDays" },
    { label: "Assigned Batches", href: "/teacher/batches", icon: "Layers" },
    { label: "Attendance", href: "/teacher/attendance", icon: "ClipboardCheck" },
    { label: "Tests & Marks", href: "/teacher/tests", icon: "FileSpreadsheet" },
    { label: "Study Materials", href: "/teacher/study-materials", icon: "BookOpen" },
    { label: "Announcements", href: "/teacher/announcements", icon: "Megaphone" },
    { label: "Settings", href: "/teacher/settings", icon: "Settings" },
  ],
  student: [
    { label: "Dashboard", href: "/student/dashboard", icon: "LayoutDashboard" },
    { label: "Timetable", href: "/student/timetable", icon: "CalendarDays" },
    { label: "Attendance", href: "/student/attendance", icon: "ClipboardCheck" },
    { label: "Results", href: "/student/results", icon: "TrendingUp" },
    { label: "Study Materials", href: "/student/study-materials", icon: "BookOpen" },
    { label: "Fees", href: "/student/fees", icon: "IndianRupee" },
    { label: "Announcements", href: "/student/announcements", icon: "Megaphone" },
    { label: "Settings", href: "/student/settings", icon: "Settings" },
  ],
  parent: [
    { label: "Dashboard", href: "/parent/dashboard", icon: "LayoutDashboard" },
    { label: "Attendance", href: "/parent/attendance", icon: "ClipboardCheck" },
    { label: "Results", href: "/parent/results", icon: "TrendingUp" },
    { label: "Fees", href: "/parent/fees", icon: "IndianRupee" },
    { label: "Announcements", href: "/parent/announcements", icon: "Megaphone" },
    { label: "Settings", href: "/parent/settings", icon: "Settings" },
  ],
};
