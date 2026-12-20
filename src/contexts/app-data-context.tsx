"use client";

import * as React from "react";
import { INITIAL_DATABASE } from "@/data/mock-data";
import { loadDatabase, resetDatabase, saveDatabase } from "@/services/storage";
import {
  announcementService,
  attendanceService,
  batchService,
  feeService,
  leadService,
  materialService,
  notificationService,
  settingsService,
  studentService,
  teacherService,
  testService,
  timetableService,
} from "@/services/entity-services";
import type {
  Announcement,
  AppDatabase,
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

interface AppDataContextValue {
  db: AppDatabase;
  hydrated: boolean;
  // Leads
  addLead: (input: Omit<Lead, "id" | "createdAt" | "followUps">) => Lead;
  updateLead: (id: string, patch: Partial<Lead>) => void;
  addLeadFollowUp: (leadId: string, followUp: Omit<LeadFollowUp, "id">) => void;
  deleteLead: (id: string) => void;
  // Students
  addStudent: (
    input: Omit<Student, "id" | "rollNumber" | "parentId" | "paidAmount"> & {
      initialPayment?: number;
    }
  ) => Student;
  updateStudent: (id: string, patch: Partial<Student>) => void;
  deleteStudent: (id: string) => void;
  // Teachers
  addTeacher: (input: Omit<Teacher, "id">) => Teacher;
  updateTeacher: (id: string, patch: Partial<Teacher>) => void;
  deleteTeacher: (id: string) => void;
  // Batches
  addBatch: (input: Omit<Batch, "id">) => Batch;
  updateBatch: (id: string, patch: Partial<Batch>) => void;
  deleteBatch: (id: string) => void;
  // Timetable
  addTimetableSlot: (input: Omit<TimetableSlot, "id">) => void;
  updateTimetableSlot: (id: string, patch: Partial<TimetableSlot>) => void;
  deleteTimetableSlot: (id: string) => void;
  // Attendance
  saveBatchAttendance: (
    batchId: string,
    date: string,
    entries: Record<string, AttendanceStatus>,
    markedBy: string
  ) => void;
  // Fees
  recordFeePayment: (
    input: Omit<FeePayment, "id" | "transactionId" | "receiptNumber">
  ) => FeePayment;
  // Tests
  addTest: (input: Omit<TestItem, "id" | "marks">) => TestItem;
  updateTest: (id: string, patch: Partial<TestItem>) => void;
  saveTestMarks: (testId: string, marks: TestMark[]) => void;
  deleteTest: (id: string) => void;
  // Materials
  addMaterial: (input: Omit<StudyMaterial, "id">) => void;
  deleteMaterial: (id: string) => void;
  // Announcements
  addAnnouncement: (input: Omit<Announcement, "id">) => void;
  deleteAnnouncement: (id: string) => void;
  // Notifications
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: (role: string) => void;
  // Settings
  updateSettings: (patch: Partial<InstituteSettings>) => void;
  resetDemoData: () => void;
}

const AppDataContext = React.createContext<AppDataContextValue | null>(null);

export function AppDataProvider({ children }: { children: React.ReactNode }) {
  const [db, setDb] = React.useState<AppDatabase>(INITIAL_DATABASE);
  const [hydrated, setHydrated] = React.useState(false);

  React.useEffect(() => {
    setDb(loadDatabase());
    setHydrated(true);
  }, []);

  const commit = React.useCallback((updater: (prev: AppDatabase) => AppDatabase) => {
    setDb((prev) => {
      const next = updater(prev);
      saveDatabase(next);
      return next;
    });
  }, []);

  const dbRef = React.useRef(db);
  dbRef.current = db;

  const value = React.useMemo<AppDataContextValue>(
    () => ({
      db,
      hydrated,
      addLead: (input) => {
        const res = leadService.create(dbRef.current, input);
        commit(() => res.db);
        return res.lead;
      },
      updateLead: (id, patch) => commit((prev) => leadService.update(prev, id, patch)),
      addLeadFollowUp: (leadId, fu) =>
        commit((prev) => leadService.addFollowUp(prev, leadId, fu)),
      deleteLead: (id) => commit((prev) => leadService.remove(prev, id)),
      addStudent: (input) => {
        const res = studentService.create(dbRef.current, input);
        commit(() => res.db);
        return res.student;
      },
      updateStudent: (id, patch) =>
        commit((prev) => studentService.update(prev, id, patch)),
      deleteStudent: (id) => commit((prev) => studentService.remove(prev, id)),
      addTeacher: (input) => {
        const res = teacherService.create(dbRef.current, input);
        commit(() => res.db);
        return res.teacher;
      },
      updateTeacher: (id, patch) =>
        commit((prev) => teacherService.update(prev, id, patch)),
      deleteTeacher: (id) => commit((prev) => teacherService.remove(prev, id)),
      addBatch: (input) => {
        const res = batchService.create(dbRef.current, input);
        commit(() => res.db);
        return res.batch;
      },
      updateBatch: (id, patch) => commit((prev) => batchService.update(prev, id, patch)),
      deleteBatch: (id) => commit((prev) => batchService.remove(prev, id)),
      addTimetableSlot: (input) =>
        commit((prev) => timetableService.create(prev, input)),
      updateTimetableSlot: (id, patch) =>
        commit((prev) => timetableService.update(prev, id, patch)),
      deleteTimetableSlot: (id) =>
        commit((prev) => timetableService.remove(prev, id)),
      saveBatchAttendance: (batchId, date, entries, markedBy) =>
        commit((prev) =>
          attendanceService.saveBatchAttendance(prev, batchId, date, entries, markedBy)
        ),
      recordFeePayment: (input) => {
        const res = feeService.recordPayment(dbRef.current, input);
        commit(() => res.db);
        return res.payment;
      },
      addTest: (input) => {
        const res = testService.create(dbRef.current, input);
        commit(() => res.db);
        return res.test;
      },
      updateTest: (id, patch) => commit((prev) => testService.update(prev, id, patch)),
      saveTestMarks: (testId, marks) =>
        commit((prev) => testService.saveMarks(prev, testId, marks)),
      deleteTest: (id) => commit((prev) => testService.remove(prev, id)),
      addMaterial: (input) => commit((prev) => materialService.create(prev, input)),
      deleteMaterial: (id) => commit((prev) => materialService.remove(prev, id)),
      addAnnouncement: (input) =>
        commit((prev) => announcementService.create(prev, input)),
      deleteAnnouncement: (id) =>
        commit((prev) => announcementService.remove(prev, id)),
      markNotificationRead: (id) =>
        commit((prev) => notificationService.markAsRead(prev, id)),
      markAllNotificationsRead: (role) =>
        commit((prev) => notificationService.markAllAsRead(prev, role)),
      updateSettings: (patch) => commit((prev) => settingsService.update(prev, patch)),
      resetDemoData: () => {
        const fresh = resetDatabase();
        setDb(fresh);
      },
    }),
    [db, hydrated, commit]
  );

  return (
    <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>
  );
}

export function useAppData() {
  const ctx = React.useContext(AppDataContext);
  if (!ctx) {
    throw new Error("useAppData must be used inside AppDataProvider");
  }
  return ctx;
}
