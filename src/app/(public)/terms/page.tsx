import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions | Ember Academy",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-[#282521]">Terms & Conditions</h1>
      <p className="mt-2 text-xs text-[#77716A]">
        Placeholder terms template — replace with your institute&apos;s legal copy before production launch.
      </p>
      <div className="mt-8 space-y-6 rounded-xl border border-[#E9E1D9] bg-white p-6 text-sm leading-relaxed text-[#77716A]">
        <section>
          <h2 className="text-base font-semibold text-[#282521]">1. Demo Class Requests</h2>
          <p className="mt-2">
            Submitting a demo class request does not immediately confirm a seat or time slot. Our team will reach out to verify availability and confirm the schedule.
          </p>
        </section>
        <section>
          <h2 className="text-base font-semibold text-[#282521]">2. Course & Batch Information</h2>
          <p className="mt-2">
            Course durations, schedules, and faculty assignments displayed on this website are subject to change based on academic calendar updates.
          </p>
        </section>
        <section>
          <h2 className="text-base font-semibold text-[#282521]">3. Portal Access</h2>
          <p className="mt-2">
            Authorized students, parents, teachers, and administrators may access their respective dashboards using issued credentials.
          </p>
        </section>
      </div>
    </div>
  );
}
