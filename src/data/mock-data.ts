import type {
  AppDatabase,
  AttendanceRecord,
  AttendanceStatus,
  Batch,
  FeePayment,
  Lead,
  ParentAccount,
  Student,
  StudyMaterial,
  Teacher,
  TestItem,
  TimetableSlot,
  Announcement,
  AppNotification,
} from "@/types";

export const SEED_VERSION = 1;

// Deterministic pseudo-random helper to prevent hydration mismatch
function seededRandom(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const teachers: Teacher[] = [
  {
    id: "TCH-001",
    name: "Dr. Meera Deshmukh",
    email: "teacher@demo.com",
    phone: "+91 98204 77812",
    qualification: "Ph.D. Physics (IIT Bombay)",
    experienceYears: 12,
    subjects: ["Physics"],
    assignedBatchIds: ["BCH-001", "BCH-002", "BCH-004"],
    joiningDate: "2019-06-01",
    status: "Active",
  },
  {
    id: "TCH-002",
    name: "Prof. Vikramaditya Kulkarni",
    email: "vikram.kulkarni@emberacademy.in",
    phone: "+91 98205 11234",
    qualification: "M.Sc. Mathematics (Pune Univ.)",
    experienceYears: 10,
    subjects: ["Mathematics"],
    assignedBatchIds: ["BCH-001", "BCH-004", "BCH-005"],
    joiningDate: "2020-04-15",
    status: "Active",
  },
  {
    id: "TCH-003",
    name: "Dr. Anjali Joshi",
    email: "anjali.joshi@emberacademy.in",
    phone: "+91 98211 33490",
    qualification: "Ph.D. Organic Chemistry (IISER)",
    experienceYears: 9,
    subjects: ["Chemistry"],
    assignedBatchIds: ["BCH-001", "BCH-003"],
    joiningDate: "2020-07-01",
    status: "Active",
  },
  {
    id: "TCH-004",
    name: "Prof. Rameshwar Iyer",
    email: "rameshwar.iyer@emberacademy.in",
    phone: "+91 98220 55678",
    qualification: "M.Sc. Botany (Gold Medalist)",
    experienceYears: 14,
    subjects: ["Biology"],
    assignedBatchIds: ["BCH-003"],
    joiningDate: "2018-05-10",
    status: "Active",
  },
  {
    id: "TCH-005",
    name: "Sneha Patwardhan",
    email: "sneha.patwardhan@emberacademy.in",
    phone: "+91 98233 66789",
    qualification: "M.Sc. Physics (NIT Nagpur)",
    experienceYears: 6,
    subjects: ["Physics", "Mental Ability"],
    assignedBatchIds: ["BCH-003", "BCH-005", "BCH-006"],
    joiningDate: "2022-03-01",
    status: "Active",
  },
  {
    id: "TCH-006",
    name: "Arjun Malhotra",
    email: "arjun.malhotra@emberacademy.in",
    phone: "+91 98244 88910",
    qualification: "B.Tech Chemical (ICT Mumbai)",
    experienceYears: 7,
    subjects: ["Chemistry"],
    assignedBatchIds: ["BCH-002", "BCH-004", "BCH-006"],
    joiningDate: "2021-08-12",
    status: "Active",
  },
  {
    id: "TCH-007",
    name: "Kavita Gokhale",
    email: "kavita.gokhale@emberacademy.in",
    phone: "+91 98255 99021",
    qualification: "M.Sc. Mathematics (SPPU)",
    experienceYears: 8,
    subjects: ["Mathematics", "Mental Ability"],
    assignedBatchIds: ["BCH-002", "BCH-006"],
    joiningDate: "2021-01-18",
    status: "Active",
  },
  {
    id: "TCH-008",
    name: "Prof. Nikhil Sawant",
    email: "nikhil.sawant@emberacademy.in",
    phone: "+91 98266 10293",
    qualification: "M.A. English Literature",
    experienceYears: 5,
    subjects: ["English"],
    assignedBatchIds: ["BCH-004", "BCH-006"],
    joiningDate: "2023-06-05",
    status: "Inactive",
  },
];

const batches: Batch[] = [
  {
    id: "BCH-001",
    name: "JEE Advanced Alpha",
    code: "JEE-A26",
    course: "JEE Main & Advanced",
    teacherId: "TCH-001",
    subjects: ["Physics", "Chemistry", "Mathematics"],
    capacity: 30,
    startDate: "2026-04-06",
    endDate: "2027-05-15",
    room: "Room 101",
    scheduleSummary: "Mon–Sat · 08:00 AM – 12:00 PM",
    status: "Active",
  },
  {
    id: "BCH-002",
    name: "JEE Main Bravo",
    code: "JEE-B26",
    course: "JEE Main & Advanced",
    teacherId: "TCH-007",
    subjects: ["Physics", "Chemistry", "Mathematics"],
    capacity: 35,
    startDate: "2026-04-13",
    endDate: "2027-04-30",
    room: "Room 102",
    scheduleSummary: "Mon–Sat · 04:00 PM – 07:30 PM",
    status: "Active",
  },
  {
    id: "BCH-003",
    name: "NEET UG Sankalp",
    code: "NEET-S26",
    course: "NEET UG",
    teacherId: "TCH-004",
    subjects: ["Biology", "Physics", "Chemistry"],
    capacity: 32,
    startDate: "2026-04-08",
    endDate: "2027-05-02",
    room: "Room 201",
    scheduleSummary: "Mon–Sat · 09:00 AM – 01:00 PM",
    status: "Active",
  },
  {
    id: "BCH-004",
    name: "Class 12 Boards PCM",
    code: "XII-PCM26",
    course: "Class 12 Boards (PCM)",
    teacherId: "TCH-002",
    subjects: ["Physics", "Chemistry", "Mathematics", "English"],
    capacity: 30,
    startDate: "2026-05-01",
    endDate: "2027-02-28",
    room: "Room 202",
    scheduleSummary: "Mon–Fri · 05:30 PM – 08:00 PM",
    status: "Active",
  },
  {
    id: "BCH-005",
    name: "Class 11 Foundation",
    code: "XI-FND26",
    course: "Class 11 Foundation",
    teacherId: "TCH-005",
    subjects: ["Physics", "Mathematics", "Mental Ability"],
    capacity: 25,
    startDate: "2026-06-15",
    endDate: "2027-03-31",
    room: "Lab A",
    scheduleSummary: "Mon, Wed, Fri · 04:00 PM – 07:00 PM",
    status: "Active",
  },
  {
    id: "BCH-006",
    name: "Class 10 Excellence",
    code: "X-EXC26",
    course: "Class 10 Boards",
    teacherId: "TCH-006",
    subjects: ["Physics", "Chemistry", "Mathematics", "English"],
    capacity: 28,
    startDate: "2026-06-01",
    endDate: "2027-03-15",
    room: "Seminar Hall",
    scheduleSummary: "Tue, Thu, Sat · 04:30 PM – 07:30 PM",
    status: "Active",
  },
];

const studentRaw: Array<{
  name: string;
  gender: "Male" | "Female";
  batchId: string;
  course: string;
  parentId: string;
  parentName: string;
  parentContact: string;
  totalFees: number;
  discount: number;
  paidAmount: number;
  nextDueDate: string;
  admissionDate: string;
  status?: "Active" | "Inactive";
}> = [
  // Batch 1: JEE Advanced Alpha (6 students)
  { name: "Aarav Sharma", gender: "Male", batchId: "BCH-001", course: "JEE Main & Advanced", parentId: "PAR-001", parentName: "Suresh Sharma", parentContact: "+91 98331 20490", totalFees: 120000, discount: 10000, paidAmount: 85000, nextDueDate: "2027-01-10", admissionDate: "2026-04-02" },
  { name: "Diya Nair", gender: "Female", batchId: "BCH-001", course: "JEE Main & Advanced", parentId: "PAR-002", parentName: "Venkat Nair", parentContact: "+91 98210 34512", totalFees: 120000, discount: 15000, paidAmount: 105000, nextDueDate: "2026-12-01", admissionDate: "2026-04-03" },
  { name: "Vihaan Deshpande", gender: "Male", batchId: "BCH-001", course: "JEE Main & Advanced", parentId: "PAR-003", parentName: "Milind Deshpande", parentContact: "+91 98223 45678", totalFees: 120000, discount: 0, paidAmount: 60000, nextDueDate: "2026-11-30", admissionDate: "2026-04-04" },
  { name: "Rohan Verma", gender: "Male", batchId: "BCH-001", course: "JEE Main & Advanced", parentId: "PAR-004", parentName: "Ashok Verma", parentContact: "+91 98245 78901", totalFees: 120000, discount: 5000, paidAmount: 115000, nextDueDate: "2026-12-10", admissionDate: "2026-04-05" },
  { name: "Ishita Gupta", gender: "Female", batchId: "BCH-001", course: "JEE Main & Advanced", parentId: "PAR-005", parentName: "Sanjay Gupta", parentContact: "+91 98256 12398", totalFees: 120000, discount: 0, paidAmount: 90000, nextDueDate: "2027-01-15", admissionDate: "2026-04-05" },
  { name: "Kabir Mehta", gender: "Male", batchId: "BCH-001", course: "JEE Main & Advanced", parentId: "PAR-006", parentName: "Deepak Mehta", parentContact: "+91 98267 23409", totalFees: 120000, discount: 10000, paidAmount: 55000, nextDueDate: "2026-12-05", admissionDate: "2026-04-06" },

  // Batch 2: JEE Main Bravo (5 students)
  { name: "Ananya Sharma", gender: "Female", batchId: "BCH-002", course: "JEE Main & Advanced", parentId: "PAR-001", parentName: "Suresh Sharma", parentContact: "+91 98331 20490", totalFees: 95000, discount: 5000, paidAmount: 90000, nextDueDate: "2026-12-15", admissionDate: "2026-04-10" },
  { name: "Aditya Joshi", gender: "Male", batchId: "BCH-002", course: "JEE Main & Advanced", parentId: "PAR-007", parentName: "Prakash Joshi", parentContact: "+91 98278 34510", totalFees: 95000, discount: 0, paidAmount: 65000, nextDueDate: "2027-01-05", admissionDate: "2026-04-11" },
  { name: "Snehal Patil", gender: "Female", batchId: "BCH-002", course: "JEE Main & Advanced", parentId: "PAR-008", parentName: "Subhash Patil", parentContact: "+91 98289 45621", totalFees: 95000, discount: 0, paidAmount: 30000, nextDueDate: "2026-12-02", admissionDate: "2026-04-12" },
  { name: "Pranav Kale", gender: "Male", batchId: "BCH-002", course: "JEE Main & Advanced", parentId: "PAR-009", parentName: "Satish Kale", parentContact: "+91 98290 56732", totalFees: 95000, discount: 10000, paidAmount: 85000, nextDueDate: "2026-12-12", admissionDate: "2026-04-12" },
  { name: "Tanvi Bhosale", gender: "Female", batchId: "BCH-002", course: "JEE Main & Advanced", parentId: "PAR-010", parentName: "Mahesh Bhosale", parentContact: "+91 98301 67843", totalFees: 95000, discount: 0, paidAmount: 0, nextDueDate: "2026-12-28", admissionDate: "2026-11-20" },

  // Batch 3: NEET UG Sankalp (5 students)
  { name: "Meghna Reddy", gender: "Female", batchId: "BCH-003", course: "NEET UG", parentId: "PAR-011", parentName: "Srinivas Reddy", parentContact: "+91 98312 78954", totalFees: 110000, discount: 10000, paidAmount: 100000, nextDueDate: "2026-12-01", admissionDate: "2026-04-06" },
  { name: "Siddharth Menon", gender: "Male", batchId: "BCH-003", course: "NEET UG", parentId: "PAR-012", parentName: "Gopal Menon", parentContact: "+91 98323 89065", totalFees: 110000, discount: 0, paidAmount: 70000, nextDueDate: "2027-01-12", admissionDate: "2026-04-07" },
  { name: "Shruti Chavan", gender: "Female", batchId: "BCH-003", course: "NEET UG", parentId: "PAR-013", parentName: "Dinesh Chavan", parentContact: "+91 98334 90176", totalFees: 110000, discount: 5000, paidAmount: 55000, nextDueDate: "2026-12-08", admissionDate: "2026-04-07" },
  { name: "Nikhil Pawar", gender: "Male", batchId: "BCH-003", course: "NEET UG", parentId: "PAR-014", parentName: "Rajendra Pawar", parentContact: "+91 98345 01287", totalFees: 110000, discount: 0, paidAmount: 110000, nextDueDate: "2026-12-01", admissionDate: "2026-04-08" },
  { name: "Kavya Subramanian", gender: "Female", batchId: "BCH-003", course: "NEET UG", parentId: "PAR-015", parentName: "Ramesh Subramanian", parentContact: "+91 98356 12398", totalFees: 110000, discount: 0, paidAmount: 80000, nextDueDate: "2027-01-20", admissionDate: "2026-04-08" },

  // Batch 4: Class 12 Boards PCM (5 students)
  { name: "Arnav Chatterjee", gender: "Male", batchId: "BCH-004", course: "Class 12 Boards (PCM)", parentId: "PAR-016", parentName: "Subrata Chatterjee", parentContact: "+91 98367 23409", totalFees: 65000, discount: 5000, paidAmount: 60000, nextDueDate: "2026-12-01", admissionDate: "2026-04-28" },
  { name: "Riya Malhotra", gender: "Female", batchId: "BCH-004", course: "Class 12 Boards (PCM)", parentId: "PAR-017", parentName: "Vijay Malhotra", parentContact: "+91 98378 34510", totalFees: 65000, discount: 0, paidAmount: 40000, nextDueDate: "2027-01-08", admissionDate: "2026-04-29" },
  { name: "Omkar Jadhav", gender: "Male", batchId: "BCH-004", course: "Class 12 Boards (PCM)", parentId: "PAR-018", parentName: "Sharad Jadhav", parentContact: "+91 98389 45621", totalFees: 65000, discount: 0, paidAmount: 25000, nextDueDate: "2026-11-25", admissionDate: "2026-05-01" },
  { name: "Pooja Bansal", gender: "Female", batchId: "BCH-004", course: "Class 12 Boards (PCM)", parentId: "PAR-019", parentName: "Nitin Bansal", parentContact: "+91 98390 56732", totalFees: 65000, discount: 5000, paidAmount: 60000, nextDueDate: "2026-12-01", admissionDate: "2026-05-01" },
  { name: "Yash Kadam", gender: "Male", batchId: "BCH-004", course: "Class 12 Boards (PCM)", parentId: "PAR-020", parentName: "Anil Kadam", parentContact: "+91 98401 67843", totalFees: 65000, discount: 0, paidAmount: 45000, nextDueDate: "2027-01-18", admissionDate: "2026-05-02" },

  // Batch 5: Class 11 Foundation (5 students)
  { name: "Devika Sen", gender: "Female", batchId: "BCH-005", course: "Class 11 Foundation", parentId: "PAR-021", parentName: "Amit Sen", parentContact: "+91 98412 78954", totalFees: 55000, discount: 5000, paidAmount: 50000, nextDueDate: "2026-12-01", admissionDate: "2026-06-10" },
  { name: "Harshvardhan Rao", gender: "Male", batchId: "BCH-005", course: "Class 11 Foundation", parentId: "PAR-022", parentName: "Naveen Rao", parentContact: "+91 98423 89065", totalFees: 55000, discount: 0, paidAmount: 30000, nextDueDate: "2027-01-10", admissionDate: "2026-06-11" },
  { name: "Nandini Pillai", gender: "Female", batchId: "BCH-005", course: "Class 11 Foundation", parentId: "PAR-023", parentName: "Mohan Pillai", parentContact: "+91 98434 90176", totalFees: 55000, discount: 0, paidAmount: 55000, nextDueDate: "2026-12-01", admissionDate: "2026-06-12" },
  { name: "Samarth More", gender: "Male", batchId: "BCH-005", course: "Class 11 Foundation", parentId: "PAR-024", parentName: "Vilash More", parentContact: "+91 98445 01287", totalFees: 55000, discount: 0, paidAmount: 20000, nextDueDate: "2026-12-03", admissionDate: "2026-06-14" },
  { name: "Aisha Khan", gender: "Female", batchId: "BCH-005", course: "Class 11 Foundation", parentId: "PAR-025", parentName: "Imran Khan", parentContact: "+91 98456 12398", totalFees: 55000, discount: 5000, paidAmount: 35000, nextDueDate: "2027-01-22", admissionDate: "2026-11-28" },

  // Batch 6: Class 10 Excellence (4 students)
  { name: "Vedant Kulkarni", gender: "Male", batchId: "BCH-006", course: "Class 10 Boards", parentId: "PAR-026", parentName: "Shrikant Kulkarni", parentContact: "+91 98467 23409", totalFees: 48000, discount: 3000, paidAmount: 45000, nextDueDate: "2026-12-01", admissionDate: "2026-05-25" },
  { name: "Zoya Shaikh", gender: "Female", batchId: "BCH-006", course: "Class 10 Boards", parentId: "PAR-027", parentName: "Farhan Shaikh", parentContact: "+91 98478 34510", totalFees: 48000, discount: 0, paidAmount: 32000, nextDueDate: "2027-01-14", admissionDate: "2026-05-27" },
  { name: "Kunal Agarwal", gender: "Male", batchId: "BCH-006", course: "Class 10 Boards", parentId: "PAR-028", parentName: "Manoj Agarwal", parentContact: "+91 98489 45621", totalFees: 48000, discount: 0, paidAmount: 18000, nextDueDate: "2026-12-04", admissionDate: "2026-05-28" },
  { name: "Sakshi Thorat", gender: "Female", batchId: "BCH-006", course: "Class 10 Boards", parentId: "PAR-029", parentName: "Santosh Thorat", parentContact: "+91 98490 56732", totalFees: 48000, discount: 0, paidAmount: 48000, nextDueDate: "2026-12-01", admissionDate: "2026-12-02", status: "Active" },
];

const students: Student[] = studentRaw.map((s, idx) => {
  const idNum = String(idx + 1).padStart(3, "0");
  const slug = s.name.toLowerCase().replace(/\s+/g, ".");
  return {
    id: `STU-${idNum}`,
    rollNumber: `EA26-${idNum}`,
    name: s.name,
    dob: `${s.course.includes("10") ? "2011" : s.course.includes("11") ? "2010" : "2009"}-${String((idx % 12) + 1).padStart(2, "0")}-${String((idx % 25) + 3).padStart(2, "0")}`,
    gender: s.gender,
    phone: `+91 98${String(331 + idx).padStart(3, "0")} ${String(20491 + idx * 17).slice(0, 5)}`,
    email: idx === 0 ? "student@demo.com" : `${slug}@student.emberacademy.in`,
    parentId: s.parentId,
    parentName: s.parentName,
    parentContact: s.parentContact,
    address: `${14 + idx}, ${["Kothrud", "Baner", "Aundh", "Viman Nagar", "Shivajinagar", "Hadapsar"][idx % 6]}, Pune, Maharashtra`,
    course: s.course,
    batchId: s.batchId,
    admissionDate: s.admissionDate,
    totalFees: s.totalFees,
    discount: s.discount,
    paidAmount: s.paidAmount,
    nextDueDate: s.nextDueDate,
    accountStatus: s.status ?? "Active",
  };
});

const parents: ParentAccount[] = [
  {
    id: "PAR-001",
    name: "Suresh Sharma",
    email: "parent@demo.com",
    phone: "+91 98331 20490",
    relation: "Father",
    studentIds: ["STU-001", "STU-007"],
  },
];

const leads: Lead[] = [
  {
    id: "LED-001", studentName: "Reyansh Deshmukh", parentName: "Nitin Deshmukh", phone: "+91 97650 11221",
    email: "nitin.d@gmail.com", interestedCourse: "JEE Main & Advanced", leadSource: "Website Inquiry",
    assignedCounselor: "Priya Nair", status: "Demo Booked", followUpDate: "2026-12-21",
    notes: "Interested in morning Alpha batch. Requested Physics demo class.", createdAt: "2026-12-10",
    followUps: [
      { id: "FU-1", date: "2026-12-12", note: "Spoke with father about fee structure and scholarship test.", counselor: "Priya Nair", outcome: "Positive" },
      { id: "FU-2", date: "2026-12-16", note: "Booked demo session with Dr. Meera Deshmukh.", counselor: "Priya Nair", outcome: "Demo Scheduled" },
    ],
  },
  {
    id: "LED-002", studentName: "Aadhya Kulkarni", parentName: "Mandar Kulkarni", phone: "+91 97650 22332",
    email: "mandar.k@yahoo.com", interestedCourse: "NEET UG", leadSource: "Student Referral",
    assignedCounselor: "Rohan Joshi", status: "Demo Attended", followUpDate: "2026-12-22",
    notes: "Referred by Meghna Reddy. Loved the Biology demo class.", createdAt: "2026-12-08",
    followUps: [
      { id: "FU-3", date: "2026-12-14", note: "Attended NEET Sankalp demo class. Very impressed with faculty.", counselor: "Rohan Joshi", outcome: "Likely to Enroll" },
    ],
  },
  {
    id: "LED-003", studentName: "Vivaan Joshi", parentName: "Abhijit Joshi", phone: "+91 97650 33443",
    email: "abhijit.joshi@gmail.com", interestedCourse: "Class 11 Foundation", leadSource: "Google Ads",
    assignedCounselor: "Kavita Menon", status: "New Inquiry", followUpDate: "2026-12-20",
    notes: "Submitted online inquiry for next academic cycle.", createdAt: "2026-12-19",
    followUps: [],
  },
  {
    id: "LED-004", studentName: "Myra Agarwal", parentName: "Rakesh Agarwal", phone: "+91 97650 44554",
    email: "rakesh.ag@gmail.com", interestedCourse: "Class 10 Boards", leadSource: "Walk-in",
    assignedCounselor: "Siddharth Rao", status: "Contacted", followUpDate: "2026-12-23",
    notes: "Visited Pune center with mother. Asked about installment plan.", createdAt: "2026-12-15",
    followUps: [
      { id: "FU-4", date: "2026-12-17", note: "Sent brochure and installment schedule on WhatsApp.", counselor: "Siddharth Rao", outcome: "Awaiting Decision" },
    ],
  },
  {
    id: "LED-005", studentName: "Arjun Rao", parentName: "Kishore Rao", phone: "+91 97650 55665",
    email: "kishore.rao@gmail.com", interestedCourse: "JEE Main & Advanced", leadSource: "School Seminar",
    assignedCounselor: "Priya Nair", status: "Enrolled", followUpDate: "2026-12-05",
    notes: "Enrolled in JEE Main Bravo batch.", createdAt: "2026-11-22",
    followUps: [
      { id: "FU-5", date: "2026-12-01", note: "Completed admission paperwork and initial fee.", counselor: "Priya Nair", outcome: "Enrolled" },
    ],
  },
  {
    id: "LED-006", studentName: "Saanvi Tiwari", parentName: "Alok Tiwari", phone: "+91 97650 66776",
    email: "alok.tiwari@gmail.com", interestedCourse: "NEET UG", leadSource: "Instagram",
    assignedCounselor: "Rohan Joshi", status: "New Inquiry", followUpDate: "2026-12-21",
    notes: "Looking for evening or weekend NEET preparation.", createdAt: "2026-12-18",
    followUps: [],
  },
  {
    id: "LED-007", studentName: "Dhruv Sawant", parentName: "Prasad Sawant", phone: "+91 97650 77887",
    email: "prasad.s@rediffmail.com", interestedCourse: "Class 12 Boards (PCM)", leadSource: "Justdial",
    assignedCounselor: "Kavita Menon", status: "Lost", followUpDate: "2026-12-04",
    notes: "Opted for a coaching center closer to home in Wakad.", createdAt: "2026-11-18",
    followUps: [
      { id: "FU-6", date: "2026-11-28", note: "Distance was the main concern for commute.", counselor: "Kavita Menon", outcome: "Closed - Lost" },
    ],
  },
  {
    id: "LED-008", studentName: "Prisha Bhat", parentName: "Sudhir Bhat", phone: "+91 97650 88998",
    email: "sudhir.bhat@gmail.com", interestedCourse: "JEE Main & Advanced", leadSource: "Website Inquiry",
    assignedCounselor: "Priya Nair", status: "Demo Attended", followUpDate: "2026-12-22",
    notes: "Scored 92% in Class 10. Strong aptitude in Mathematics.", createdAt: "2026-12-06",
    followUps: [
      { id: "FU-7", date: "2026-12-11", note: "Attended demo. Asked for merit scholarship criteria.", counselor: "Priya Nair", outcome: "Scholarship Test Scheduled" },
    ],
  },
  {
    id: "LED-009", studentName: "Shaurya Mane", parentName: "Deepak Mane", phone: "+91 97650 99009",
    email: "deepak.mane@gmail.com", interestedCourse: "Class 10 Boards", leadSource: "Walk-in",
    assignedCounselor: "Siddharth Rao", status: "Contacted", followUpDate: "2026-12-24",
    notes: "Wants crash course plus regular weekly tests.", createdAt: "2026-12-14",
    followUps: [],
  },
  {
    id: "LED-010", studentName: "Navya Shetty", parentName: "Harish Shetty", phone: "+91 97651 11220",
    email: "harish.shetty@gmail.com", interestedCourse: "NEET UG", leadSource: "Google Ads",
    assignedCounselor: "Rohan Joshi", status: "Demo Booked", followUpDate: "2026-12-23",
    notes: "Demo booked for Monday morning Biology class.", createdAt: "2026-12-12",
    followUps: [],
  },
  {
    id: "LED-011", studentName: "Advait Gokhale", parentName: "Sanjeev Gokhale", phone: "+91 97651 22331",
    email: "sanjeev.g@gmail.com", interestedCourse: "Class 12 Boards (PCM)", leadSource: "Student Referral",
    assignedCounselor: "Kavita Menon", status: "Enrolled", followUpDate: "2026-12-02",
    notes: "Joined mid-term revision batch.", createdAt: "2026-11-20",
    followUps: [],
  },
  {
    id: "LED-012", studentName: "Kriti Deshpande", parentName: "Hemant Deshpande", phone: "+91 97651 33442",
    email: "hemant.d@gmail.com", interestedCourse: "Class 11 Foundation", leadSource: "School Seminar",
    assignedCounselor: "Siddharth Rao", status: "New Inquiry", followUpDate: "2026-12-20",
    notes: "Collected inquiry card during Modern High School seminar.", createdAt: "2026-12-19",
    followUps: [],
  },
  {
    id: "LED-013", studentName: "Aryan Shinde", parentName: "Ganesh Shinde", phone: "+91 97651 44553",
    email: "ganesh.shinde@gmail.com", interestedCourse: "JEE Main & Advanced", leadSource: "Instagram",
    assignedCounselor: "Priya Nair", status: "Contacted", followUpDate: "2026-12-21",
    notes: "Requested comparison of JEE Alpha vs Bravo timings.", createdAt: "2026-12-13",
    followUps: [],
  },
  {
    id: "LED-014", studentName: "Anvi Mishra", parentName: "Pankaj Mishra", phone: "+91 97651 55664",
    email: "pankaj.mishra@gmail.com", interestedCourse: "NEET UG", leadSource: "Website Inquiry",
    assignedCounselor: "Rohan Joshi", status: "Lost", followUpDate: "2026-11-29",
    notes: "Family relocated to Hyderabad.", createdAt: "2026-11-12",
    followUps: [],
  },
  {
    id: "LED-015", studentName: "Parth Jagtap", parentName: "Sunil Jagtap", phone: "+91 97651 66775",
    email: "sunil.jagtap@gmail.com", interestedCourse: "Class 12 Boards (PCM)", leadSource: "Walk-in",
    assignedCounselor: "Kavita Menon", status: "Demo Booked", followUpDate: "2026-12-22",
    notes: "Interested in Physics & Maths coaching only initially.", createdAt: "2026-12-16",
    followUps: [],
  },
];

const timetable: TimetableSlot[] = [
  // Monday
  { id: "TT-001", day: "Monday", startTime: "08:00", endTime: "09:30", batchId: "BCH-001", subject: "Physics", teacherId: "TCH-001", classroom: "Room 101" },
  { id: "TT-002", day: "Monday", startTime: "09:30", endTime: "11:00", batchId: "BCH-001", subject: "Mathematics", teacherId: "TCH-002", classroom: "Room 101" },
  { id: "TT-003", day: "Monday", startTime: "09:00", endTime: "10:30", batchId: "BCH-003", subject: "Biology", teacherId: "TCH-004", classroom: "Room 201" },
  { id: "TT-004", day: "Monday", startTime: "16:00", endTime: "17:30", batchId: "BCH-002", subject: "Physics", teacherId: "TCH-001", classroom: "Room 102" },
  { id: "TT-005", day: "Monday", startTime: "16:00", endTime: "17:30", batchId: "BCH-005", subject: "Mental Ability", teacherId: "TCH-005", classroom: "Lab A" },
  { id: "TT-006", day: "Monday", startTime: "17:30", endTime: "19:00", batchId: "BCH-004", subject: "Physics", teacherId: "TCH-001", classroom: "Room 202" },
  // Tuesday
  { id: "TT-007", day: "Tuesday", startTime: "08:00", endTime: "09:30", batchId: "BCH-001", subject: "Chemistry", teacherId: "TCH-003", classroom: "Room 101" },
  { id: "TT-008", day: "Tuesday", startTime: "09:30", endTime: "11:00", batchId: "BCH-003", subject: "Physics", teacherId: "TCH-005", classroom: "Room 201" },
  { id: "TT-009", day: "Tuesday", startTime: "16:00", endTime: "17:30", batchId: "BCH-002", subject: "Chemistry", teacherId: "TCH-006", classroom: "Room 102" },
  { id: "TT-010", day: "Tuesday", startTime: "16:30", endTime: "18:00", batchId: "BCH-006", subject: "Mathematics", teacherId: "TCH-007", classroom: "Seminar Hall" },
  { id: "TT-011", day: "Tuesday", startTime: "17:30", endTime: "19:00", batchId: "BCH-004", subject: "Mathematics", teacherId: "TCH-002", classroom: "Room 202" },
  // Wednesday
  { id: "TT-012", day: "Wednesday", startTime: "08:00", endTime: "09:30", batchId: "BCH-001", subject: "Physics", teacherId: "TCH-001", classroom: "Room 101" },
  { id: "TT-013", day: "Wednesday", startTime: "09:30", endTime: "11:00", batchId: "BCH-001", subject: "Chemistry", teacherId: "TCH-003", classroom: "Room 101" },
  { id: "TT-014", day: "Wednesday", startTime: "09:00", endTime: "10:30", batchId: "BCH-003", subject: "Chemistry", teacherId: "TCH-003", classroom: "Room 201" },
  { id: "TT-015", day: "Wednesday", startTime: "16:00", endTime: "17:30", batchId: "BCH-005", subject: "Physics", teacherId: "TCH-005", classroom: "Lab A" },
  { id: "TT-016", day: "Wednesday", startTime: "17:30", endTime: "19:00", batchId: "BCH-002", subject: "Mathematics", teacherId: "TCH-007", classroom: "Room 102" },
  // Thursday
  { id: "TT-017", day: "Thursday", startTime: "08:00", endTime: "09:30", batchId: "BCH-001", subject: "Mathematics", teacherId: "TCH-002", classroom: "Room 101" },
  { id: "TT-018", day: "Thursday", startTime: "09:00", endTime: "10:30", batchId: "BCH-003", subject: "Biology", teacherId: "TCH-004", classroom: "Room 201" },
  { id: "TT-019", day: "Thursday", startTime: "16:00", endTime: "17:30", batchId: "BCH-002", subject: "Physics", teacherId: "TCH-001", classroom: "Room 102" },
  { id: "TT-020", day: "Thursday", startTime: "16:30", endTime: "18:00", batchId: "BCH-006", subject: "Chemistry", teacherId: "TCH-006", classroom: "Seminar Hall" },
  { id: "TT-021", day: "Thursday", startTime: "17:30", endTime: "19:00", batchId: "BCH-004", subject: "Chemistry", teacherId: "TCH-006", classroom: "Room 202" },
  // Friday
  { id: "TT-022", day: "Friday", startTime: "08:00", endTime: "09:30", batchId: "BCH-001", subject: "Physics", teacherId: "TCH-001", classroom: "Room 101" },
  { id: "TT-023", day: "Friday", startTime: "09:30", endTime: "11:00", batchId: "BCH-003", subject: "Physics", teacherId: "TCH-005", classroom: "Room 201" },
  { id: "TT-024", day: "Friday", startTime: "16:00", endTime: "17:30", batchId: "BCH-005", subject: "Mathematics", teacherId: "TCH-002", classroom: "Lab A" },
  { id: "TT-025", day: "Friday", startTime: "17:30", endTime: "19:00", batchId: "BCH-004", subject: "Physics", teacherId: "TCH-001", classroom: "Room 202" },
  // Saturday
  { id: "TT-026", day: "Saturday", startTime: "08:00", endTime: "10:30", batchId: "BCH-001", subject: "Physics", teacherId: "TCH-001", classroom: "Room 101" },
  { id: "TT-027", day: "Saturday", startTime: "09:00", endTime: "11:30", batchId: "BCH-003", subject: "Biology", teacherId: "TCH-004", classroom: "Room 201" },
  { id: "TT-028", day: "Saturday", startTime: "16:30", endTime: "18:00", batchId: "BCH-006", subject: "Physics", teacherId: "TCH-005", classroom: "Seminar Hall" },
  { id: "TT-029", day: "Saturday", startTime: "17:00", endTime: "19:00", batchId: "BCH-002", subject: "Mathematics", teacherId: "TCH-007", classroom: "Room 102" },
];

// Generate deterministic attendance records for Nov 20 – Dec 19, 2026 (skip Sundays)
function buildAttendance(): AttendanceRecord[] {
  const rand = seededRandom(42);
  const records: AttendanceRecord[] = [];
  const dates: string[] = [];
  const start = new Date("2026-11-20T00:00:00");
  const end = new Date("2026-12-19T00:00:00");
  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    if (d.getDay() !== 0) {
      dates.push(d.toISOString().slice(0, 10));
    }
  }
  let counter = 1;
  for (const date of dates) {
    for (const student of students) {
      const r = rand();
      let status: AttendanceStatus = "Present";
      if (r > 0.92) status = "Absent";
      else if (r > 0.85) status = "Late";
      // Keep demo student Aarav Sharma strong attendance
      if (student.id === "STU-001" && r > 0.88 && r <= 0.96) status = "Present";
      records.push({
        id: `ATT-${String(counter++).padStart(5, "0")}`,
        studentId: student.id,
        batchId: student.batchId,
        date,
        status,
        markedBy: batches.find((b) => b.id === student.batchId)?.teacherId ?? "TCH-001",
      });
    }
  }
  return records;
}

const attendance = buildAttendance();

// Build realistic fee payment records matching student paidAmounts
function buildPayments(): FeePayment[] {
  const methods: FeePayment["paymentMethod"][] = [
    "UPI",
    "Bank Transfer",
    "Card",
    "Cash",
    "Cheque",
  ];
  const payments: FeePayment[] = [];
  let idx = 1;
  for (let i = 0; i < students.length; i++) {
    const s = students[i];
    if (s.paidAmount <= 0) continue;
    const firstPart = Math.round(s.paidAmount * 0.6 / 500) * 500;
    const secondPart = s.paidAmount - firstPart;
    payments.push({
      id: `PAY-${String(idx).padStart(4, "0")}`,
      transactionId: `TXN26EA${String(10400 + idx).padStart(6, "0")}`,
      studentId: s.id,
      amount: firstPart,
      paymentDate: s.admissionDate,
      paymentMethod: methods[i % methods.length],
      status: "Completed",
      receiptNumber: `EA-2026-${String(idx).padStart(4, "0")}`,
      notes: "Admission & Term 1 installment",
      collectedBy: "Rajesh Kulkarni",
    });
    idx++;
    if (secondPart > 0) {
      const monthOffset = (i % 4) + 7; // Jul - Oct 2026
      payments.push({
        id: `PAY-${String(idx).padStart(4, "0")}`,
        transactionId: `TXN26EA${String(10400 + idx).padStart(6, "0")}`,
        studentId: s.id,
        amount: secondPart,
        paymentDate: `2026-${String(monthOffset).padStart(2, "0")}-${String((i % 20) + 5).padStart(2, "0")}`,
        paymentMethod: methods[(i + 2) % methods.length],
        status: "Completed",
        receiptNumber: `EA-2026-${String(idx).padStart(4, "0")}`,
        notes: "Term 2 fee installment",
        collectedBy: "Priya Nair",
      });
      idx++;
    }
  }
  return payments.sort((a, b) => (a.paymentDate < b.paymentDate ? 1 : -1));
}

const payments = buildPayments();

function buildMarks(batchId: string, maxMarks: number, seed: number, pending = false) {
  const rand = seededRandom(seed);
  return students
    .filter((s) => s.batchId === batchId)
    .map((s) => {
      if (pending) return { studentId: s.id, obtainedMarks: null };
      const ratio = 0.48 + rand() * 0.48;
      return {
        studentId: s.id,
        obtainedMarks: Math.min(maxMarks, Math.round(maxMarks * ratio)),
      };
    });
}

const tests: TestItem[] = [
  { id: "TST-001", name: "Electrostatics & Capacitance Unit Test", subject: "Physics", batchId: "BCH-001", date: "2026-11-12", maxMarks: 100, passingMarks: 35, durationMinutes: 90, status: "Completed", createdBy: "TCH-001", marks: buildMarks("BCH-001", 100, 101) },
  { id: "TST-002", name: "Calculus Part Test — Integration", subject: "Mathematics", batchId: "BCH-001", date: "2026-11-26", maxMarks: 100, passingMarks: 35, durationMinutes: 120, status: "Completed", createdBy: "TCH-002", marks: buildMarks("BCH-001", 100, 102) },
  { id: "TST-003", name: "Organic Reactions Weekly Quiz", subject: "Chemistry", batchId: "BCH-001", date: "2026-12-08", maxMarks: 60, passingMarks: 21, durationMinutes: 60, status: "Completed", createdBy: "TCH-003", marks: buildMarks("BCH-001", 60, 103) },
  { id: "TST-004", name: "Current Electricity Mock Test", subject: "Physics", batchId: "BCH-002", date: "2026-12-10", maxMarks: 100, passingMarks: 35, durationMinutes: 90, status: "Completed", createdBy: "TCH-001", marks: buildMarks("BCH-002", 100, 104) },
  { id: "TST-005", name: "Human Physiology Full Chapter Test", subject: "Biology", batchId: "BCH-003", date: "2026-12-05", maxMarks: 180, passingMarks: 63, durationMinutes: 120, status: "Completed", createdBy: "TCH-004", marks: buildMarks("BCH-003", 180, 105) },
  { id: "TST-006", name: "Ray Optics & Wave Optics Test", subject: "Physics", batchId: "BCH-004", date: "2026-12-15", maxMarks: 70, passingMarks: 25, durationMinutes: 90, status: "Marks Pending", createdBy: "TCH-001", marks: buildMarks("BCH-004", 70, 106, true) },
  { id: "TST-007", name: "Matrices & Determinants Assessment", subject: "Mathematics", batchId: "BCH-002", date: "2026-12-16", maxMarks: 80, passingMarks: 28, durationMinutes: 90, status: "Marks Pending", createdBy: "TCH-007", marks: buildMarks("BCH-002", 80, 107, true) },
  { id: "TST-008", name: "Kinematics & Newton's Laws Test", subject: "Physics", batchId: "BCH-005", date: "2026-12-09", maxMarks: 50, passingMarks: 18, durationMinutes: 60, status: "Completed", createdBy: "TCH-005", marks: buildMarks("BCH-005", 50, 108) },
  { id: "TST-009", name: "Trigonometry Pre-Board Exam", subject: "Mathematics", batchId: "BCH-006", date: "2026-12-23", maxMarks: 80, passingMarks: 28, durationMinutes: 150, status: "Scheduled", createdBy: "TCH-007", marks: buildMarks("BCH-006", 80, 109, true) },
  { id: "TST-010", name: "Magnetism & EMI Grand Mock", subject: "Physics", batchId: "BCH-001", date: "2026-12-27", maxMarks: 100, passingMarks: 35, durationMinutes: 120, status: "Scheduled", createdBy: "TCH-001", marks: buildMarks("BCH-001", 100, 110, true) },
];

const studyMaterials: StudyMaterial[] = [
  { id: "MAT-001", title: "Electrostatics Formula Sheet & PYQs", subject: "Physics", batchId: "BCH-001", teacherId: "TCH-001", description: "Complete formula summary with last 10 years JEE Advanced solved questions.", fileName: "electrostatics-pyq-pack.pdf", fileType: "PDF", fileSize: "3.4 MB", uploadDate: "2026-12-16" },
  { id: "MAT-002", title: "Definite Integration Practice Set 04", subject: "Mathematics", batchId: "BCH-001", teacherId: "TCH-002", description: "45 graded problems covering King's property, Leibniz rule, and limits of sums.", fileName: "integration-practice-04.pdf", fileType: "PDF", fileSize: "2.1 MB", uploadDate: "2026-12-14" },
  { id: "MAT-003", title: "Named Reactions Mind Maps", subject: "Chemistry", batchId: "BCH-001", teacherId: "TCH-003", description: "Visual reaction pathways for aldehydes, ketones, and amines.", fileName: "organic-named-reactions.pptx", fileType: "PPTX", fileSize: "5.8 MB", uploadDate: "2026-12-12" },
  { id: "MAT-004", title: "Current Electricity — Kirchhoff's Drills", subject: "Physics", batchId: "BCH-002", teacherId: "TCH-001", description: "Circuit analysis worksheet with step-by-step hints and answer key.", fileName: "kirchhoff-drills.pdf", fileType: "PDF", fileSize: "1.9 MB", uploadDate: "2026-12-10" },
  { id: "MAT-005", title: "Human Physiology NCERT Line-by-Line Notes", subject: "Biology", batchId: "BCH-003", teacherId: "TCH-004", description: "Annotated diagrams and high-yield NCERT tables for NEET revision.", fileName: "human-physiology-notes.pdf", fileType: "PDF", fileSize: "6.2 MB", uploadDate: "2026-12-11" },
  { id: "MAT-006", title: "Ray Optics Derivations Booklet", subject: "Physics", batchId: "BCH-004", teacherId: "TCH-001", description: "Board-focused derivations with marking scheme tips.", fileName: "ray-optics-derivations.docx", fileType: "DOCX", fileSize: "1.4 MB", uploadDate: "2026-12-13" },
  { id: "MAT-007", title: "Vectors & 3D Geometry Slide Deck", subject: "Mathematics", batchId: "BCH-004", teacherId: "TCH-002", description: "Class presentation covering shortest distance and plane equations.", fileName: "vectors-3d-deck.pptx", fileType: "PPTX", fileSize: "4.1 MB", uploadDate: "2026-12-09" },
  { id: "MAT-008", title: "Kinematics Starter Workbook", subject: "Physics", batchId: "BCH-005", teacherId: "TCH-005", description: "Graphs, relative velocity, and projectile motion exercises.", fileName: "kinematics-workbook.pdf", fileType: "PDF", fileSize: "2.8 MB", uploadDate: "2026-12-07" },
  { id: "MAT-009", title: "Class 10 Trigonometry Sample Papers", subject: "Mathematics", batchId: "BCH-006", teacherId: "TCH-007", description: "5 board-pattern sample question papers with model solutions.", fileName: "trigonometry-samples.zip", fileType: "ZIP", fileSize: "7.5 MB", uploadDate: "2026-12-15" },
  { id: "MAT-010", title: "Magnetism & EMI Concept Notes", subject: "Physics", batchId: "BCH-001", teacherId: "TCH-001", description: "Pre-read notes for the upcoming Grand Mock test on 27 Dec.", fileName: "magnetism-emi-notes.pdf", fileType: "PDF", fileSize: "3.1 MB", uploadDate: "2026-12-18" },
];

const announcements: Announcement[] = [
  { id: "ANN-001", title: "Winter Mock Test Series Begins 27 Dec", description: "All JEE Advanced Alpha and NEET Sankalp students are informed that the full-syllabus Winter Mock Test Series starts on 27 Dec 2026. Please arrive 20 minutes before the scheduled start time with your admit card.", audience: "All Students", publishDate: "2026-12-18", authorName: "Rajesh Kulkarni", authorRole: "admin", pinned: true },
  { id: "ANN-002", title: "Parent–Teacher Consultation Meeting", description: "The Q3 Parent–Teacher Consultation will be held on Saturday, 26 Dec 2026 from 10:00 AM to 02:00 PM at the Kothrud center. Progress cards and attendance summaries will be reviewed individually.", audience: "All Parents", publishDate: "2026-12-17", authorName: "Rajesh Kulkarni", authorRole: "admin", pinned: true },
  { id: "ANN-003", title: "Extra Doubt-Solving Session — Magnetism", description: "Dr. Meera Deshmukh will conduct an extra doubt-solving clinic for JEE Advanced Alpha on Tuesday at 11:30 AM in Room 101. Bring your Electrostatics and Magnetism assignment sheets.", audience: "Specific Batch", targetBatchId: "BCH-001", publishDate: "2026-12-16", authorName: "Dr. Meera Deshmukh", authorRole: "teacher" },
  { id: "ANN-004", title: "Faculty Curriculum Review Meeting", description: "All faculty members are requested to attend the monthly syllabus completion review this Friday at 02:30 PM in the Seminar Hall. Please carry updated test schedules.", audience: "Teachers", publishDate: "2026-12-15", authorName: "Rajesh Kulkarni", authorRole: "admin" },
  { id: "ANN-005", title: "Term 3 Fee Installment Reminder", description: "Parents with pending Term 3 fee installments are kindly requested to clear dues before 10 Jan 2027 to avoid late payment reminders.", audience: "All Parents", publishDate: "2026-12-14", authorName: "Rajesh Kulkarni", authorRole: "admin" },
  { id: "ANN-006", title: "Updated Study Material for Ray Optics", description: "Board-focused derivation booklets and marking scheme notes for Ray Optics have been uploaded to the Study Materials section.", audience: "Specific Batch", targetBatchId: "BCH-004", publishDate: "2026-12-13", authorName: "Dr. Meera Deshmukh", authorRole: "teacher" },
  { id: "ANN-007", title: "Holiday Notice: Christmas Break", description: "Ember Academy will remain closed on 25 Dec 2026 on account of Christmas. Regular classes resume from Saturday, 26 Dec 2026.", audience: "All Students", publishDate: "2026-12-12", authorName: "Rajesh Kulkarni", authorRole: "admin" },
  { id: "ANN-008", title: "Library Extended Hours for Exam Prep", description: "The reading room will stay open until 09:00 PM Monday through Saturday during the December–January examination season.", audience: "All Students", publishDate: "2026-12-10", authorName: "Rajesh Kulkarni", authorRole: "admin" },
];

const notifications: AppNotification[] = [
  { id: "NOT-001", type: "result", title: "Marks pending for Ray Optics Test", message: "Class 12 Boards PCM — 5 student scores awaiting entry.", timestamp: "2026-12-20T09:15:00", read: false, targetRoles: ["admin", "teacher"], link: "/teacher/tests" },
  { id: "NOT-002", type: "fee", title: "5 overdue fee accounts require follow-up", message: "Total overdue balance currently stands at ₹2,00,000.", timestamp: "2026-12-20T08:40:00", read: false, targetRoles: ["admin"], link: "/admin/fees" },
  { id: "NOT-003", type: "material", title: "New study material uploaded", message: "Magnetism & EMI Concept Notes added to JEE Advanced Alpha.", timestamp: "2026-12-18T17:25:00", read: false, targetRoles: ["student", "parent"], link: "/student/study-materials" },
  { id: "NOT-004", type: "announcement", title: "Winter Mock Test Series Begins 27 Dec", message: "Check your timetable and prepare for the full-syllabus test.", timestamp: "2026-12-18T12:10:00", read: false, targetRoles: ["admin", "teacher", "student", "parent"], link: "/admin/announcements" },
  { id: "NOT-005", type: "attendance", title: "Attendance marked for JEE Advanced Alpha", message: "Dr. Meera Deshmukh submitted attendance for 19 Dec 2026.", timestamp: "2026-12-19T12:05:00", read: true, targetRoles: ["admin", "teacher", "parent"], link: "/admin/attendance" },
  { id: "NOT-006", type: "result", title: "Organic Reactions Quiz results published", message: "Aarav Sharma scored 54/60 (90%). Check detailed analytics.", timestamp: "2026-12-09T15:30:00", read: true, targetRoles: ["student", "parent"], link: "/student/results" },
  { id: "NOT-007", type: "fee", title: "Upcoming fee due reminder", message: "Next installment of ₹25,000 for Aarav Sharma is due 10 Jan 2027.", timestamp: "2026-12-14T10:00:00", read: false, targetRoles: ["student", "parent"], link: "/parent/fees" },
  { id: "NOT-008", type: "announcement", title: "New lead inquiry received", message: "Vivaan Joshi inquired about Class 11 Foundation via Google Ads.", timestamp: "2026-12-19T18:45:00", read: false, targetRoles: ["admin"], link: "/admin/leads" },
  { id: "NOT-009", type: "attendance", title: "Monthly attendance report ready", message: "Institute average attendance for December is 91.4%.", timestamp: "2026-12-17T09:00:00", read: true, targetRoles: ["admin"], link: "/admin/attendance" },
  { id: "NOT-010", type: "announcement", title: "Parent–Teacher Meeting on 26 Dec", message: "Slot booking is open from 10:00 AM to 02:00 PM at Kothrud center.", timestamp: "2026-12-17T11:30:00", read: true, targetRoles: ["parent", "teacher"], link: "/parent/announcements" },
];

export const INITIAL_DATABASE: AppDatabase = {
  version: SEED_VERSION,
  leads,
  students,
  teachers,
  parents,
  batches,
  timetable,
  attendance,
  payments,
  tests,
  studyMaterials,
  announcements,
  notifications,
  settings: {
    name: "Ember Academy",
    tagline: "Excellence in JEE, NEET & Board Preparation",
    email: "office@emberacademy.in",
    phone: "+91 20 2543 8800",
    address: "3rd Floor, Ember Arcade, Paud Road, Kothrud",
    city: "Pune",
    state: "Maharashtra",
    pincode: "411038",
    academicYear: "2026–27",
    gstNumber: "27AAACE1234F1Z5",
    currency: "INR",
    receiptPrefix: "EA-2026",
    notifyAttendance: true,
    notifyFees: true,
    notifyTests: true,
    notifyAnnouncements: true,
  },
};

export const ENROLLMENT_TREND = [
  { month: "Jul", enrolled: 18, inquiries: 42 },
  { month: "Aug", enrolled: 22, inquiries: 51 },
  { month: "Sep", enrolled: 16, inquiries: 38 },
  { month: "Oct", enrolled: 24, inquiries: 58 },
  { month: "Nov", enrolled: 27, inquiries: 64 },
  { month: "Dec", enrolled: 30, inquiries: 72 },
];
