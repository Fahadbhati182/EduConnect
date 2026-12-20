"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { PUBLIC_COURSES } from "@/data/public-site";
import { publicLeadService } from "@/services/public-lead-service";
import { todayISO } from "@/lib/utils";

const indianPhoneRegex = /^(\+91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}$/;

const demoSchema = z.object({
  studentName: z.string().min(2, "Student full name is required"),
  currentClass: z.string().min(1, "Select current class / grade"),
  schoolName: z.string().optional(),
  parentName: z.string().min(2, "Parent / guardian name is required"),
  phone: z
    .string()
    .regex(indianPhoneRegex, "Enter a valid 10-digit Indian mobile number"),
  email: z.string().email("Enter a valid email address"),
  interestedCourse: z.string().min(1, "Select a course"),
  preferredSubject: z.string().min(1, "Select a subject"),
  preferredBatchTiming: z.string().min(1, "Select preferred batch timing"),
  preferredDemoDate: z.string().min(1, "Select a preferred demo date"),
  preferredTimeSlot: z.string().min(1, "Select a preferred time slot"),
  learningMode: z.enum(["OFFLINE", "ONLINE"]),
  message: z.string().optional(),
  consent: z.boolean().refine((val) => val === true, {
    message: "Please agree to be contacted regarding your demo request",
  }),
});

type DemoFormValues = z.infer<typeof demoSchema>;

function BookDemoFormContent() {
  const searchParams = useSearchParams();
  const preCourse = searchParams.get("course") || PUBLIC_COURSES[0].name;

  const [submitting, setSubmitting] = React.useState(false);
  const [submittedData, setSubmittedData] = React.useState<DemoFormValues | null>(
    null
  );

  const form = useForm<DemoFormValues>({
    resolver: zodResolver(demoSchema),
    defaultValues: {
      studentName: "",
      currentClass: "Class 11",
      schoolName: "",
      parentName: "",
      phone: "",
      email: "",
      interestedCourse: preCourse,
      preferredSubject: "Physics",
      preferredBatchTiming: "Evening Batch (4:00 PM – 7:30 PM)",
      preferredDemoDate: todayISO(),
      preferredTimeSlot: "05:00 PM – 06:00 PM",
      learningMode: "OFFLINE",
      message: "",
      consent: false,
    },
  });

  const onSubmit = async (values: DemoFormValues) => {
    if (submitting) return;
    setSubmitting(true);
    try {
      await publicLeadService.submitDemoRequest({
        studentName: values.studentName,
        currentClass: values.currentClass,
        schoolName: values.schoolName,
        parentName: values.parentName,
        phone: values.phone,
        email: values.email,
        interestedCourse: values.interestedCourse,
        preferredSubject: values.preferredSubject,
        preferredBatchTiming: values.preferredBatchTiming,
        preferredDemoDate: values.preferredDemoDate,
        preferredTimeSlot: values.preferredTimeSlot,
        learningMode: values.learningMode,
        message: values.message,
      });
      setSubmittedData(values);
      toast.success("Demo request saved to Admin Lead Management (demo mode).");
    } catch {
      toast.error("Could not submit your request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedData) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-[#E9E1D9] bg-white p-8 text-center shadow-sm sm:p-10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E9F5ED] text-[#34845C]">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h2 className="mt-5 text-2xl font-bold text-[#282521]">
          Your demo class request has been received!
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#77716A]">
          We&apos;ll contact you shortly to confirm your preferred demo schedule.
          (In this frontend demo, your request has been stored under Admin →
          Lead Management → New Inquiry.)
        </p>

        <div className="mt-6 grid grid-cols-1 gap-3 rounded-xl border border-[#E9E1D9] bg-[#FAF7F3] p-4 text-left text-sm sm:grid-cols-2">
          <div>
            <p className="text-xs text-[#77716A]">Student Name</p>
            <p className="font-semibold text-[#282521]">
              {submittedData.studentName}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#77716A]">Selected Course</p>
            <p className="font-semibold text-[#282521]">
              {submittedData.interestedCourse}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#77716A]">Preferred Date</p>
            <p className="font-semibold text-[#282521]">
              {submittedData.preferredDemoDate}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#77716A]">Preferred Time</p>
            <p className="font-semibold text-[#282521]">
              {submittedData.preferredTimeSlot}
            </p>
          </div>
        </div>

        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="rounded-lg bg-[#D95F2B] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#BF4D20]"
          >
            Back to Home
          </Link>
          <button
            type="button"
            onClick={() => {
              setSubmittedData(null);
              form.reset();
            }}
            className="rounded-lg border border-[#E9E1D9] bg-white px-6 py-2.5 text-sm font-semibold text-[#282521] hover:bg-[#FAF7F3]"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  const inputClass =
    "mt-1.5 w-full rounded-lg border border-[#E9E1D9] bg-white px-3.5 py-2.5 text-sm text-[#282521] placeholder:text-[#99928A] focus:border-[#D95F2B] focus:outline-none focus:ring-2 focus:ring-[#D95F2B]/20";
  const labelClass = "block text-xs font-semibold text-[#282521]";
  const errClass = "mt-1 text-xs text-[#C6453E]";

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="mx-auto max-w-3xl space-y-6 rounded-2xl border border-[#E9E1D9] bg-white p-6 shadow-sm sm:p-8"
      noValidate
    >
      {/* Student Information */}
      <div className="space-y-4">
        <h2 className="border-b border-[#E9E1D9] pb-2 text-sm font-bold uppercase tracking-wider text-[#D95F2B]">
          1. Student Information
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Student Full Name *</label>
            <input className={inputClass} placeholder="e.g. Aarav Sharma" {...form.register("studentName")} />
            {form.formState.errors.studentName && (
              <p className={errClass}>{form.formState.errors.studentName.message}</p>
            )}
          </div>
          <div>
            <label className={labelClass}>Current Class / Grade *</label>
            <select className={inputClass} {...form.register("currentClass")}>
              <option>Class 9</option>
              <option>Class 10</option>
              <option>Class 11</option>
              <option>Class 12</option>
              <option>Dropper / Repeater</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass}>School Name (Optional)</label>
            <input className={inputClass} placeholder="Current school or college" {...form.register("schoolName")} />
          </div>
        </div>
      </div>

      {/* Parent / Contact */}
      <div className="space-y-4">
        <h2 className="border-b border-[#E9E1D9] pb-2 text-sm font-bold uppercase tracking-wider text-[#D95F2B]">
          2. Parent / Contact Information
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Parent Name *</label>
            <input className={inputClass} placeholder="Father / Mother / Guardian" {...form.register("parentName")} />
            {form.formState.errors.parentName && (
              <p className={errClass}>{form.formState.errors.parentName.message}</p>
            )}
          </div>
          <div>
            <label className={labelClass}>Mobile Number *</label>
            <input className={inputClass} placeholder="+91 98200 12345" {...form.register("phone")} />
            {form.formState.errors.phone && (
              <p className={errClass}>{form.formState.errors.phone.message}</p>
            )}
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass}>Email Address *</label>
            <input type="email" className={inputClass} placeholder="parent@email.com" {...form.register("email")} />
            {form.formState.errors.email && (
              <p className={errClass}>{form.formState.errors.email.message}</p>
            )}
          </div>
        </div>
      </div>

      {/* Course Preferences */}
      <div className="space-y-4">
        <h2 className="border-b border-[#E9E1D9] pb-2 text-sm font-bold uppercase tracking-wider text-[#D95F2B]">
          3. Course & Demo Preferences
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Interested Course *</label>
            <select className={inputClass} {...form.register("interestedCourse")}>
              {PUBLIC_COURSES.map((c) => (
                <option key={c.slug} value={c.name}>{c.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass}>Preferred Subject *</label>
            <select className={inputClass} {...form.register("preferredSubject")}>
              <option>Physics</option>
              <option>Chemistry</option>
              <option>Mathematics</option>
              <option>Biology</option>
              <option>All Subjects</option>
            </select>
          </div>
          <div>
            <label className={labelClass}>Preferred Batch Timing *</label>
            <select className={inputClass} {...form.register("preferredBatchTiming")}>
              <option>Morning Batch (8:00 AM – 11:30 AM)</option>
              <option>Evening Batch (4:00 PM – 7:30 PM)</option>
              <option>Weekend Intensive</option>
            </select>
          </div>
          <div>
            <label className={labelClass}>Learning Mode *</label>
            <div className="mt-1.5 grid grid-cols-2 gap-2">
              {(["OFFLINE", "ONLINE"] as const).map((m) => {
                const active = form.watch("learningMode") === m;
                return (
                  <button
                    key={m}
                    type="button"
                    onClick={() => form.setValue("learningMode", m)}
                    className={`rounded-lg border px-3 py-2.5 text-xs font-semibold transition-colors ${
                      active
                        ? "border-[#D95F2B] bg-[#FFF0E7] text-[#BF4D20]"
                        : "border-[#E9E1D9] bg-white text-[#77716A] hover:bg-[#FAF7F3]"
                    }`}
                  >
                    {m === "OFFLINE" ? "Offline (Classroom)" : "Online (Live)"}
                  </button>
                );
              })}
            </div>
          </div>
          <div>
            <label className={labelClass}>Preferred Demo Date *</label>
            <input type="date" className={inputClass} {...form.register("preferredDemoDate")} />
            {form.formState.errors.preferredDemoDate && (
              <p className={errClass}>{form.formState.errors.preferredDemoDate.message}</p>
            )}
          </div>
          <div>
            <label className={labelClass}>Preferred Time Slot *</label>
            <select className={inputClass} {...form.register("preferredTimeSlot")}>
              <option>10:00 AM – 11:00 AM</option>
              <option>04:00 PM – 05:00 PM</option>
              <option>05:00 PM – 06:00 PM</option>
              <option>06:30 PM – 07:30 PM</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass}>Additional Message (Optional)</label>
            <textarea
              rows={3}
              className={inputClass}
              placeholder="Share any specific questions or learning goals…"
              {...form.register("message")}
            />
          </div>
        </div>
      </div>

      {/* Consent */}
      <div>
        <label className="flex items-start gap-2.5 text-xs text-[#282521] cursor-pointer">
          <input
            type="checkbox"
            className="mt-0.5 h-4 w-4 accent-[#D95F2B]"
            {...form.register("consent")}
          />
          <span>
            I agree to be contacted by Ember Academy regarding my demo class request.
          </span>
        </label>
        {form.formState.errors.consent && (
          <p className={errClass}>{form.formState.errors.consent.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#D95F2B] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#BF4D20] disabled:opacity-60"
      >
        {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
        {submitting ? "Submitting Request…" : "Request Free Demo Class"}
      </button>
    </form>
  );
}

export default function BookDemoPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto mb-10 max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#D95F2B]">
          Free Trial Session
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#282521] sm:text-4xl">
          Book a Free Demo Class
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#77716A] sm:text-base">
          Experience Ember Academy&apos;s faculty, classroom clarity, and learning
          structure before you enroll.
        </p>
      </div>

      <React.Suspense fallback={<div className="text-center text-sm text-[#77716A]">Loading form…</div>}>
        <BookDemoFormContent />
      </React.Suspense>
    </div>
  );
}
