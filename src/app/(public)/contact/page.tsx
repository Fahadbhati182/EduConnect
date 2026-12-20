"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Clock, Loader2, Mail, MapPin, Phone } from "lucide-react";
import { toast } from "sonner";
import {
  INQUIRY_TYPES,
  INSTITUTE_PUBLIC_INFO,
  PUBLIC_COURSES,
} from "@/data/public-site";
import { publicLeadService } from "@/services/public-lead-service";

const indianPhoneRegex = /^(\+91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}$/;

const inquirySchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  phone: z
    .string()
    .regex(indianPhoneRegex, "Enter a valid 10-digit Indian mobile number"),
  email: z.string().email("Enter a valid email address"),
  inquiryType: z.string().min(1, "Select an inquiry type"),
  interestedCourse: z.string().optional(),
  message: z.string().min(10, "Please share at least a brief message"),
});

type InquiryFormValues = z.infer<typeof inquirySchema>;

function ContactFormContent() {
  const searchParams = useSearchParams();
  const preCourse = searchParams.get("course") || "";

  const [submitting, setSubmitting] = React.useState(false);
  const [sent, setSent] = React.useState(false);

  const form = useForm<InquiryFormValues>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      inquiryType: preCourse ? "Course Information" : "General Inquiry",
      interestedCourse: preCourse,
      message: "",
    },
  });

  const onSubmit = async (values: InquiryFormValues) => {
    if (submitting) return;
    setSubmitting(true);
    try {
      await publicLeadService.submitGeneralInquiry(values);
      setSent(true);
      toast.success("Inquiry saved to Admin Lead Management (demo mode).");
    } catch {
      toast.error("Unable to send inquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (sent) {
    return (
      <div className="rounded-2xl border border-[#E9E1D9] bg-white p-8 text-center shadow-sm">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#E9F5ED] text-[#34845C]">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h2 className="mt-4 text-xl font-bold text-[#282521]">
          Thank you for reaching out!
        </h2>
        <p className="mt-2 text-sm text-[#77716A]">
          Your inquiry has been submitted. Our counselor will respond shortly.
          (Stored locally in Admin → Lead Management → New Inquiry in demo mode.)
        </p>
        <button
          type="button"
          onClick={() => {
            setSent(false);
            form.reset();
          }}
          className="mt-6 rounded-lg bg-[#D95F2B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#BF4D20]"
        >
          Send Another Inquiry
        </button>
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
      className="space-y-4 rounded-2xl border border-[#E9E1D9] bg-white p-6 shadow-sm sm:p-8"
      noValidate
    >
      <h2 className="text-lg font-semibold text-[#282521]">Send an Inquiry</h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass}>Full Name *</label>
          <input className={inputClass} placeholder="Your full name" {...form.register("fullName")} />
          {form.formState.errors.fullName && (
            <p className={errClass}>{form.formState.errors.fullName.message}</p>
          )}
        </div>
        <div>
          <label className={labelClass}>Mobile Number *</label>
          <input className={inputClass} placeholder="+91 98200 12345" {...form.register("phone")} />
          {form.formState.errors.phone && (
            <p className={errClass}>{form.formState.errors.phone.message}</p>
          )}
        </div>
      </div>

      <div>
        <label className={labelClass}>Email Address *</label>
        <input type="email" className={inputClass} placeholder="you@email.com" {...form.register("email")} />
        {form.formState.errors.email && (
          <p className={errClass}>{form.formState.errors.email.message}</p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass}>Inquiry Type *</label>
          <select className={inputClass} {...form.register("inquiryType")}>
            {INQUIRY_TYPES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass}>Interested Course</label>
          <select className={inputClass} {...form.register("interestedCourse")}>
            <option value="">Not sure yet / General</option>
            {PUBLIC_COURSES.map((c) => (
              <option key={c.slug} value={c.name}>{c.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className={labelClass}>Message *</label>
        <textarea
          rows={4}
          className={inputClass}
          placeholder="How can we help you?"
          {...form.register("message")}
        />
        {form.formState.errors.message && (
          <p className={errClass}>{form.formState.errors.message.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#D95F2B] px-6 py-3 text-sm font-semibold text-white hover:bg-[#BF4D20] disabled:opacity-60"
      >
        {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
        {submitting ? "Sending…" : "Send Inquiry"}
      </button>
    </form>
  );
}

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#D95F2B]">
          Get In Touch
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#282521] sm:text-4xl">
          Contact Ember Academy
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#77716A] sm:text-base">
          Have a question about courses, batches, or admissions? Send us a
          message and our team will get back to you.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <React.Suspense fallback={<div className="text-sm text-[#77716A]">Loading form…</div>}>
            <ContactFormContent />
          </React.Suspense>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-[#E9E1D9] bg-white p-6 space-y-4">
            <h3 className="text-base font-semibold text-[#282521]">
              Institute Details
            </h3>
            <div className="space-y-3.5 text-sm text-[#77716A]">
              <p className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D95F2B]" />
                <span>{INSTITUTE_PUBLIC_INFO.address}</span>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#D95F2B]" />
                <span>{INSTITUTE_PUBLIC_INFO.phone}</span>
              </p>
              <p className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#D95F2B]" />
                <span>{INSTITUTE_PUBLIC_INFO.email}</span>
              </p>
              <p className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D95F2B]" />
                <span>{INSTITUTE_PUBLIC_INFO.workingHours}</span>
              </p>
            </div>
            <p className="text-[11px] text-[#99928A] border-t border-[#E9E1D9] pt-3">
              {INSTITUTE_PUBLIC_INFO.disclaimer}
            </p>
          </div>

          <div className="flex h-56 flex-col items-center justify-center rounded-2xl border border-dashed border-[#D9CFC5] bg-[#F3EEE8] p-6 text-center">
            <MapPin className="h-7 w-7 text-[#D95F2B]" />
            <p className="mt-2 text-sm font-semibold text-[#282521]">
              Google Maps Embed Placeholder
            </p>
            <p className="mt-1 text-xs text-[#77716A]">
              Replace with your institute&apos;s actual map location iframe.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
