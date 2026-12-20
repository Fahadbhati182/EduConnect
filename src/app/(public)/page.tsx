"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  GraduationCap,
  HeartHandshake,
  Star,
  TrendingUp,
  Users,
} from "lucide-react";
import {
  METHODOLOGY_STEPS,
  PUBLIC_BENEFITS,
  PUBLIC_COURSES,
  PUBLIC_FACULTY,
  PUBLIC_STATS,
  PUBLIC_TESTIMONIALS,
} from "@/data/public-site";
import { CourseCard } from "@/components/public/CourseCard";
import { CtaBanner } from "@/components/public/CtaBanner";

const BENEFIT_ICONS: Record<string, React.ElementType> = {
  GraduationCap,
  BookOpen,
  Users,
  ClipboardCheck,
  TrendingUp,
  HeartHandshake,
};

export default function HomePage() {
  return (
    <div className="overflow-x-hidden">
      {/* HERO SECTION */}
      <section className="relative border-b border-[#E9E1D9] bg-[#FAF7F3]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F5D0BA] bg-[#FFF0E7] px-3.5 py-1.5 text-xs font-semibold text-[#BF4D20]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D95F2B]" />
              Learn. Practice. Improve. Succeed.
            </div>

            <h1 className="text-4xl font-bold leading-[1.12] tracking-tight text-[#282521] sm:text-5xl">
              Build Your Future With the{" "}
              <span className="text-[#D95F2B]">Right Guidance.</span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#77716A] sm:text-lg">
              Discover a better way to learn with experienced faculty, structured
              courses, and personalized academic support at Ember Academy.
            </p>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
              <Link
                href="/book-demo"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#D95F2B] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#BF4D20]"
              >
                Book a Free Demo Class
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/courses"
                className="inline-flex items-center justify-center rounded-lg border border-[#E9E1D9] bg-white px-6 py-3.5 text-sm font-semibold text-[#282521] transition-colors hover:border-[#D95F2B]/40 hover:bg-[#FFF0E7]/50"
              >
                Explore Our Courses
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-2xl border border-[#E9E1D9] bg-white p-2 shadow-lg">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80"
                alt="Students learning in a modern classroom at Ember Academy"
                className="h-[320px] w-full rounded-xl object-cover sm:h-[400px]"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* TRUST & STATISTICS */}
      <section className="border-b border-[#E9E1D9] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {PUBLIC_STATS.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="rounded-xl border border-[#E9E1D9] bg-[#FAF7F3] p-5 text-center"
              >
                <p className="text-3xl font-bold tracking-tight text-[#D95F2B] sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-sm font-medium text-[#282521]">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
          <p className="mt-4 text-center text-[11px] text-[#99928A]">
            * Demonstration metrics — editable in institute configuration.
          </p>
        </div>
      </section>

      {/* COURSES SECTION */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#D95F2B]">
              Academic Programs
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#282521]">
              Explore Our Courses
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#77716A] sm:text-base">
              Find the right learning program to achieve your academic goals.
            </p>
          </div>
          <Link
            href="/courses"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D95F2B] hover:text-[#BF4D20]"
          >
            View all courses <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PUBLIC_COURSES.slice(0, 6).map((course) => (
            <CourseCard key={course.slug} course={course} />
          ))}
        </div>
      </section>

      {/* WHY CHOOSE EMBER ACADEMY */}
      <section className="border-y border-[#E9E1D9] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#D95F2B]">
              Why Choose Us
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#282521]">
              Why Students & Parents Choose Ember Academy
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PUBLIC_BENEFITS.map((b) => {
              const Icon = BENEFIT_ICONS[b.icon] ?? GraduationCap;
              return (
                <div
                  key={b.title}
                  className="rounded-xl border border-[#E9E1D9] bg-[#FAF7F3] p-6 transition-all duration-200 hover:border-[#D95F2B]/40 hover:bg-white hover:shadow-sm"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#FFF0E7] text-[#D95F2B] border border-[#F5D0BA]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-[#282521]">
                    {b.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#77716A]">
                    {b.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TEACHING METHODOLOGY */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#D95F2B]">
            How We Teach
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#282521]">
            A Clear, Proven Learning Journey
          </h2>
        </div>

        <div className="relative mt-12 grid grid-cols-1 gap-6 md:grid-cols-4">
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-12 right-12 top-7 h-[2px] bg-[#F5D0BA]"
          />
          {METHODOLOGY_STEPS.map((s) => (
            <div key={s.step} className="relative flex flex-col items-start md:items-center md:text-center">
              <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#D95F2B] bg-[#FFF0E7] text-sm font-bold text-[#BF4D20] shadow-sm">
                {s.step}
              </div>
              <h3 className="mt-4 text-base font-semibold text-[#282521]">
                {s.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#77716A]">
                {s.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FACULTY PREVIEW */}
      <section className="border-y border-[#E9E1D9] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#D95F2B]">
                Educators
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#282521]">
                Learn From Experienced Educators
              </h2>
            </div>
            <Link
              href="/faculty"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D95F2B] hover:text-[#BF4D20]"
            >
              View All Faculty <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PUBLIC_FACULTY.slice(0, 3).map((f) => (
              <div
                key={f.slug}
                className="overflow-hidden rounded-xl border border-[#E9E1D9] bg-[#FAF7F3] transition-shadow hover:shadow-md"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={f.photo}
                  alt={f.name}
                  className="h-60 w-full object-cover object-top"
                  loading="lazy"
                />
                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#D95F2B]">
                    {f.subject} · {f.experience}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-[#282521]">
                    {f.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#77716A]">
                    {f.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#D95F2B]">
            Testimonials
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#282521]">
            What Students & Parents Say
          </h2>
          <p className="mt-1.5 text-xs text-[#99928A]">
            Sample feedback placeholders — replace with verified reviews.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PUBLIC_TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="flex flex-col rounded-xl border border-[#E9E1D9] bg-white p-6 shadow-sm"
            >
              <div className="flex items-center gap-1 text-[#D95F2B]">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-[#282521]">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-5 border-t border-[#E9E1D9] pt-4">
                <p className="text-sm font-semibold text-[#282521]">{t.name}</p>
                <p className="text-xs text-[#77716A]">
                  {t.role} · {t.course}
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
