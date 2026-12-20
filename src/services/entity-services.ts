import type {
  Announcement,
  AppDatabase,
  AppNotification,
  AttendanceStatus,
  Batch,
  FeePayment,
  InstituteSettings,
  Lead,
  LeadFollowUp,
  Student,
  StudyMaterial,
  Teacher,
  TestItem,
  TestMark,
  TimetableSlot,
} from "@/types";
import { todayISO } from "@/lib/utils";

function nextCode(prefix: string, items: { id: string }[], pad = 3): string {
  let max = 0;
  for (const item of items) {
    const parts = item.id.split("-");
    const num = parseInt(parts[parts.length - 1] ?? "0", 10);
    if (Number.isFinite(num) && num > max) max = num;
  }
  return `${prefix}-${String(max + 1).padStart(pad, "0")}`;
}

export const leadService = {
  create(
    db: AppDatabase,
    input: Omit<Lead, "id" | "createdAt" | "followUps">
  ): { db: AppDatabase; lead: Lead } {
    const lead: Lead = {
      ...input,
      id: nextCode("LED", db.leads),
      createdAt: todayISO(),
      followUps: [],
    };
    const notification: AppNotification = {
      id: nextCode("NOT", db.notifications),
      type: "announcement",
      title: `New lead added: ${lead.studentName}`,
      message: `${lead.interestedCourse} inquiry assigned to ${lead.assignedCounselor}.`,
      timestamp: new Date().toISOString(),
      read: false,
      targetRoles: ["admin"],
      link: `/admin/leads/${lead.id}`,
    };
    return {
      lead,
      db: {
        ...db,
        leads: [lead, ...db.leads],
        notifications: [notification, ...db.notifications],
      },
    };
  },

  update(db: AppDatabase, id: string, patch: Partial<Lead>): AppDatabase {
    return {
      ...db,
      leads: db.leads.map((l) => (l.id === id ? { ...l, ...patch } : l)),
    };
  },

  addFollowUp(
    db: AppDatabase,
    leadId: string,
    followUp: Omit<LeadFollowUp, "id">
  ): AppDatabase {
    return {
      ...db,
      leads: db.leads.map((l) =>
        l.id === leadId
          ? {
              ...l,
              followUps: [
                { ...followUp, id: `FU-${Date.now()}` },
                ...l.followUps,
              ],
            }
          : l
      ),
    };
  },

  remove(db: AppDatabase, id: string): AppDatabase {
    return { ...db, leads: db.leads.filter((l) => l.id !== id) };
  },
};

export const studentService = {
  create(
    db: AppDatabase,
    input: Omit<Student, "id" | "rollNumber" | "parentId" | "paidAmount"> & {
      initialPayment?: number;
    }
  ): { db: AppDatabase; student: Student } {
    const id = nextCode("STU", db.students);
    const num = id.split("-")[1];
    const initial = Math.max(0, input.initialPayment ?? 0);
    const { initialPayment: _ignore, ...rest } = input;
    const student: Student = {
      ...rest,
      id,
      rollNumber: `EA26-${num}`,
      parentId: `PAR-${num}`,
      paidAmount: initial,
    };

    const nextPayments = [...db.payments];
    if (initial > 0) {
      const payId = nextCode("PAY", db.payments, 4);
      const payNum = payId.split("-")[1];
      nextPayments.unshift({
        id: payId,
        transactionId: `TXN26EA${String(10400 + nextPayments.length + 1).padStart(6, "0")}`,
        studentId: student.id,
        amount: initial,
        paymentDate: student.admissionDate,
        paymentMethod: "UPI",
        status: "Completed",
        receiptNumber: `${db.settings.receiptPrefix}-${payNum}`,
        notes: "Initial admission fee payment",
        collectedBy: "Rajesh Kulkarni",
      });
    }

    return {
      student,
      db: {
        ...db,
        students: [student, ...db.students],
        payments: nextPayments,
      },
    };
  },

  update(db: AppDatabase, id: string, patch: Partial<Student>): AppDatabase {
    return {
      ...db,
      students: db.students.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    };
  },

  remove(db: AppDatabase, id: string): AppDatabase {
    return {
      ...db,
      students: db.students.filter((s) => s.id !== id),
      attendance: db.attendance.filter((a) => a.studentId !== id),
    };
  },
};

export const teacherService = {
  create(
    db: AppDatabase,
    input: Omit<Teacher, "id">
  ): { db: AppDatabase; teacher: Teacher } {
    const teacher: Teacher = { ...input, id: nextCode("TCH", db.teachers) };
    return { teacher, db: { ...db, teachers: [teacher, ...db.teachers] } };
  },

  update(db: AppDatabase, id: string, patch: Partial<Teacher>): AppDatabase {
    return {
      ...db,
      teachers: db.teachers.map((t) => (t.id === id ? { ...t, ...patch } : t)),
    };
  },

  remove(db: AppDatabase, id: string): AppDatabase {
    return { ...db, teachers: db.teachers.filter((t) => t.id !== id) };
  },
};

export const batchService = {
  create(
    db: AppDatabase,
    input: Omit<Batch, "id">
  ): { db: AppDatabase; batch: Batch } {
    const batch: Batch = { ...input, id: nextCode("BCH", db.batches) };
    return { batch, db: { ...db, batches: [batch, ...db.batches] } };
  },

  update(db: AppDatabase, id: string, patch: Partial<Batch>): AppDatabase {
    return {
      ...db,
      batches: db.batches.map((b) => (b.id === id ? { ...b, ...patch } : b)),
    };
  },

  remove(db: AppDatabase, id: string): AppDatabase {
    return { ...db, batches: db.batches.filter((b) => b.id !== id) };
  },
};

export const timetableService = {
  create(db: AppDatabase, input: Omit<TimetableSlot, "id">): AppDatabase {
    const slot: TimetableSlot = { ...input, id: nextCode("TT", db.timetable) };
    return { ...db, timetable: [...db.timetable, slot] };
  },

  update(db: AppDatabase, id: string, patch: Partial<TimetableSlot>): AppDatabase {
    return {
      ...db,
      timetable: db.timetable.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    };
  },

  remove(db: AppDatabase, id: string): AppDatabase {
    return { ...db, timetable: db.timetable.filter((s) => s.id !== id) };
  },
};

export const attendanceService = {
  saveBatchAttendance(
    db: AppDatabase,
    batchId: string,
    date: string,
    entries: Record<string, AttendanceStatus>,
    markedBy: string
  ): AppDatabase {
    const remaining = db.attendance.filter(
      (a) => !(a.batchId === batchId && a.date === date)
    );
    let idx = db.attendance.length + 1;
    const newRecords = Object.entries(entries).map(([studentId, status]) => ({
      id: `ATT-${String(idx++).padStart(5, "0")}-${Date.now().toString().slice(-3)}`,
      studentId,
      batchId,
      date,
      status,
      markedBy,
    }));
    const batch = db.batches.find((b) => b.id === batchId);
    const notification: AppNotification = {
      id: nextCode("NOT", db.notifications),
      type: "attendance",
      title: `Attendance saved: ${batch?.name ?? batchId}`,
      message: `${Object.keys(entries).length} students marked for ${date}.`,
      timestamp: new Date().toISOString(),
      read: false,
      targetRoles: ["admin", "teacher", "parent"],
      link: "/admin/attendance",
    };
    return {
      ...db,
      attendance: [...remaining, ...newRecords],
      notifications: [notification, ...db.notifications],
    };
  },
};

export const feeService = {
  recordPayment(
    db: AppDatabase,
    input: Omit<FeePayment, "id" | "transactionId" | "receiptNumber">
  ): { db: AppDatabase; payment: FeePayment } {
    const payId = nextCode("PAY", db.payments, 4);
    const num = payId.split("-")[1];
    const payment: FeePayment = {
      ...input,
      id: payId,
      transactionId: `TXN26EA${String(10500 + db.payments.length + 1).padStart(6, "0")}`,
      receiptNumber: `${db.settings.receiptPrefix}-${num}`,
    };
    const nextStudents = db.students.map((s) =>
      s.id === input.studentId && input.status === "Completed"
        ? { ...s, paidAmount: s.paidAmount + input.amount }
        : s
    );
    const student = db.students.find((s) => s.id === input.studentId);
    const notification: AppNotification = {
      id: nextCode("NOT", db.notifications),
      type: "fee",
      title: `Fee payment recorded: ${student?.name ?? "Student"}`,
      message: `₹${input.amount.toLocaleString("en-IN")} received via ${input.paymentMethod} (${payment.receiptNumber}).`,
      timestamp: new Date().toISOString(),
      read: false,
      targetRoles: ["admin", "parent", "student"],
      link: "/admin/fees",
    };
    return {
      payment,
      db: {
        ...db,
        students: nextStudents,
        payments: [payment, ...db.payments],
        notifications: [notification, ...db.notifications],
      },
    };
  },
};

export const testService = {
  create(
    db: AppDatabase,
    input: Omit<TestItem, "id" | "marks">
  ): { db: AppDatabase; test: TestItem } {
    const studentsInBatch = db.students.filter((s) => s.batchId === input.batchId);
    const test: TestItem = {
      ...input,
      id: nextCode("TST", db.tests),
      marks: studentsInBatch.map((s) => ({ studentId: s.id, obtainedMarks: null })),
    };
    return { test, db: { ...db, tests: [test, ...db.tests] } };
  },

  update(db: AppDatabase, id: string, patch: Partial<TestItem>): AppDatabase {
    return {
      ...db,
      tests: db.tests.map((t) => (t.id === id ? { ...t, ...patch } : t)),
    };
  },

  saveMarks(db: AppDatabase, testId: string, marks: TestMark[]): AppDatabase {
    const allFilled = marks.length > 0 && marks.every((m) => m.obtainedMarks !== null);
    const targetTest = db.tests.find((t) => t.id === testId);
    const notification: AppNotification = {
      id: nextCode("NOT", db.notifications),
      type: "result",
      title: `Results updated: ${targetTest?.name ?? testId}`,
      message: allFilled
        ? "All student marks have been published."
        : "Partial marks saved for this test.",
      timestamp: new Date().toISOString(),
      read: false,
      targetRoles: ["admin", "teacher", "student", "parent"],
      link: "/student/results",
    };
    return {
      ...db,
      tests: db.tests.map((t) =>
        t.id === testId
          ? {
              ...t,
              marks,
              status: allFilled ? "Completed" : "Marks Pending",
            }
          : t
      ),
      notifications: [notification, ...db.notifications],
    };
  },

  remove(db: AppDatabase, id: string): AppDatabase {
    return { ...db, tests: db.tests.filter((t) => t.id !== id) };
  },
};

export const materialService = {
  create(db: AppDatabase, input: Omit<StudyMaterial, "id">): AppDatabase {
    const item: StudyMaterial = { ...input, id: nextCode("MAT", db.studyMaterials) };
    const notification: AppNotification = {
      id: nextCode("NOT", db.notifications),
      type: "material",
      title: `New study material: ${item.title}`,
      message: `${item.subject} (${item.fileType}) uploaded for your batch.`,
      timestamp: new Date().toISOString(),
      read: false,
      targetRoles: ["student", "parent"],
      link: "/student/study-materials",
    };
    return {
      ...db,
      studyMaterials: [item, ...db.studyMaterials],
      notifications: [notification, ...db.notifications],
    };
  },

  remove(db: AppDatabase, id: string): AppDatabase {
    return {
      ...db,
      studyMaterials: db.studyMaterials.filter((m) => m.id !== id),
    };
  },
};

export const announcementService = {
  create(db: AppDatabase, input: Omit<Announcement, "id">): AppDatabase {
    const item: Announcement = { ...input, id: nextCode("ANN", db.announcements) };
    const targetRoles =
      input.audience === "Teachers"
        ? (["admin", "teacher"] as const)
        : input.audience === "All Parents"
          ? (["admin", "parent"] as const)
          : input.audience === "All Students"
            ? (["admin", "student", "parent"] as const)
            : (["admin", "teacher", "student", "parent"] as const);

    const notification: AppNotification = {
      id: nextCode("NOT", db.notifications),
      type: "announcement",
      title: item.title,
      message: item.description.slice(0, 90),
      timestamp: new Date().toISOString(),
      read: false,
      targetRoles: [...targetRoles],
      link: "/admin/announcements",
    };
    return {
      ...db,
      announcements: [item, ...db.announcements],
      notifications: [notification, ...db.notifications],
    };
  },

  remove(db: AppDatabase, id: string): AppDatabase {
    return { ...db, announcements: db.announcements.filter((a) => a.id !== id) };
  },
};

export const notificationService = {
  markAsRead(db: AppDatabase, id: string): AppDatabase {
    return {
      ...db,
      notifications: db.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      ),
    };
  },

  markAllAsRead(db: AppDatabase, role: string): AppDatabase {
    return {
      ...db,
      notifications: db.notifications.map((n) =>
        n.targetRoles.includes(role as AppNotification["targetRoles"][number])
          ? { ...n, read: true }
          : n
      ),
    };
  },
};

export const settingsService = {
  update(db: AppDatabase, patch: Partial<InstituteSettings>): AppDatabase {
    return { ...db, settings: { ...db.settings, ...patch } };
  },
};
