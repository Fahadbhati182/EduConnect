import type { Metadata } from "next";
import { PUBLIC_FACULTY } from "@/data/public-site";
import { CtaBanner } from "@/components/public/CtaBanner";

export const metadata: Metadata = {
  title: "Our Faculty | Ember Academy",
  description:
    "Meet the dedicated educators guiding students across Physics, Chemistry, Mathematics, and Biology.",
};

export default function FacultyPage() {
  return (
    <div>
      <section className="border-b border-[#E9E1D9] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#D95F2B]">
            Educators
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#282521] sm:text-4xl">
            Learn From Experienced Educators
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#77716A] sm:text-base">
            Our faculty focus on clarity, patience, and helping every student
            build genuine confidence in core subjects.
          </p>
          <p className="mt-2 text-[11px] text-[#99928A]">
            * Sample faculty profiles shown for demonstration — replace with verified institute details.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PUBLIC_FACULTY.map((f) => (
            <div
              key={f.slug}
              className="overflow-hidden rounded-xl border border-[#E9E1D9] bg-white shadow-sm transition-shadow hover:shadow-md"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={f.photo}
                alt={f.name}
                className="h-64 w-full object-cover object-top"
                loading="lazy"
              />
              <div className="p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#D95F2B]">
                  {f.subject} · {f.experience}
                </p>
                <h2 className="mt-1 text-lg font-semibold text-[#282521]">
                  {f.name}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#77716A]">
                  {f.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
