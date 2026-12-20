import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Ember Academy",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-[#282521]">Privacy Policy</h1>
      <p className="mt-2 text-xs text-[#77716A]">
        Placeholder policy template — replace with your institute&apos;s legal copy before production launch.
      </p>
      <div className="mt-8 space-y-6 rounded-xl border border-[#E9E1D9] bg-white p-6 text-sm leading-relaxed text-[#77716A]">
        <section>
          <h2 className="text-base font-semibold text-[#282521]">1. Information We Collect</h2>
          <p className="mt-2">
            When you submit a demo class request or general inquiry, we collect contact information such as student name, parent name, phone number, email address, and course preferences solely to follow up regarding your request.
          </p>
        </section>
        <section>
          <h2 className="text-base font-semibold text-[#282521]">2. How We Use Information</h2>
          <p className="mt-2">
            Submitted information is used strictly for academic counseling, scheduling demo classes, and responding to admission or course inquiries.
          </p>
        </section>
        <section>
          <h2 className="text-base font-semibold text-[#282521]">3. Demo Environment Notice</h2>
          <p className="mt-2">
            In this frontend demonstration build, form submissions are stored locally in your browser&apos;s localStorage and are not transmitted to an external server.
          </p>
        </section>
      </div>
    </div>
  );
}
