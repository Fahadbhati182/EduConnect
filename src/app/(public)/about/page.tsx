import type { Metadata } from "next";
import { Compass, Eye, HeartHandshake, Target } from "lucide-react";
import { PUBLIC_BENEFITS } from "@/data/public-site";
import { CtaBanner } from "@/components/public/CtaBanner";

export const metadata: Metadata = {
  title: "About Us | Ember Academy",
  description:
    "Learn about Ember Academy's mission, vision, and student-first teaching philosophy.",
};

export default function AboutPage() {
  return (
    <div>
      <section className="border-b border-[#E9E1D9] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#D95F2B]">
              About Ember Academy
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-[#282521] sm:text-4xl">
              Focused Guidance for Every Learner
            </h1>
            <p className="text-base leading-relaxed text-[#77716A]">
              Ember Academy is built around a simple belief: students thrive
              when clear teaching, disciplined practice, and honest progress
              tracking come together in a supportive environment.
            </p>
          </div>
          <div className="lg:col-span-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80"
              alt="Students collaborating at Ember Academy"
              className="h-72 w-full rounded-2xl border border-[#E9E1D9] object-cover shadow-sm"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              icon: Target,
              title: "Our Mission",
              text: "To provide structured, concept-driven coaching that empowers students to build lasting academic confidence.",
            },
            {
              icon: Eye,
              title: "Our Vision",
              text: "To become a trusted academic partner for families by combining warm mentorship with transparent progress tracking.",
            },
            {
              icon: Compass,
              title: "Teaching Philosophy",
              text: "Understand deeply before memorizing. Practice purposefully. Test regularly. Review calmly and improve steadily.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-xl border border-[#E9E1D9] bg-white p-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FFF0E7] text-[#D95F2B]">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-4 text-lg font-semibold text-[#282521]">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#77716A]">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-14 rounded-2xl border border-[#E9E1D9] bg-white p-8">
          <div className="flex items-center gap-2 text-[#D95F2B]">
            <HeartHandshake className="h-5 w-5" />
            <h2 className="text-xl font-semibold text-[#282521]">
              Why Students Choose Us
            </h2>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PUBLIC_BENEFITS.map((b) => (
              <div key={b.title} className="rounded-lg bg-[#FAF7F3] p-4 border border-[#E9E1D9]">
                <h3 className="text-sm font-semibold text-[#282521]">{b.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#77716A]">{b.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
