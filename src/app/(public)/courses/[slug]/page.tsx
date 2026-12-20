import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  GraduationCap,
} from "lucide-react";
import {
  METHODOLOGY_STEPS,
  PUBLIC_COURSES,
  PUBLIC_FACULTY,
} from "@/data/public-site";
import { CtaBanner } from "@/components/public/CtaBanner";

export function generateStaticParams() {
  return PUBLIC_COURSES.map((c) => ({ slug: c.slug }));
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = PUBLIC_COURSES.find((c) => c.slug === slug);
  if (!course) notFound();

  const faculty = PUBLIC_FACULTY.find((f) => f.slug === course.leadFacultySlug);

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-[#E9E1D9] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <Link
            href="/courses"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#77716A] hover:text-[#D95F2B]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Courses
          </Link>

          <div className="mt-6 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex rounded-full border border-[#F5D0BA] bg-[#FFF0E7] px-3 py-1 text-xs font-semibold text-[#BF4D20]">
                {course.level}
              </span>
              <h1 className="text-3xl font-bold tracking-tight text-[#282521] sm:text-4xl">
                {course.name}
              </h1>
              <p className="text-base leading-relaxed text-[#77716A]">
                {course.overview}
              </p>

              <div className="flex flex-wrap gap-4 pt-2 text-sm text-[#282521]">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-[#D95F2B]" />
                  {course.duration}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <GraduationCap className="h-4 w-4 text-[#D95F2B]" />
                  {course.subjects.join(", ")}
                </span>
              </div>

              <div className="flex flex-wrap gap-3 pt-4">
                <Link
                  href={`/book-demo?course=${encodeURIComponent(course.name)}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#D95F2B] px-6 py-3 text-sm font-semibold text-white hover:bg-[#BF4D20] transition-colors"
                >
                  Book Free Demo Class <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href={`/contact?course=${encodeURIComponent(course.name)}`}
                  className="inline-flex items-center rounded-lg border border-[#E9E1D9] bg-white px-6 py-3 text-sm font-semibold text-[#282521] hover:bg-[#FFF0E7]/50 transition-colors"
                >
                  Enquire About Fees
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={course.image}
                alt={course.name}
                className="h-72 w-full rounded-2xl border border-[#E9E1D9] object-cover shadow-md sm:h-80"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Details Body */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8 space-y-10">
          {/* Highlights */}
          <div className="rounded-xl border border-[#E9E1D9] bg-white p-6">
            <h2 className="text-xl font-semibold text-[#282521]">
              What Students Will Learn
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {course.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-sm text-[#282521]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D95F2B]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Curriculum */}
          <div className="rounded-xl border border-[#E9E1D9] bg-white p-6">
            <h2 className="text-xl font-semibold text-[#282521]">
              Course Curriculum Overview
            </h2>
            <div className="mt-4 space-y-4">
              {course.curriculum.map((mod) => (
                <div
                  key={mod.module}
                  className="rounded-lg border border-[#E9E1D9] bg-[#FAF7F3] p-4"
                >
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-[#282521]">
                    <BookOpen className="h-4 w-4 text-[#D95F2B]" />
                    {mod.module}
                  </h3>
                  <ul className="mt-2.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2 text-xs text-[#77716A]">
                    {mod.topics.map((t) => (
                      <li key={t}>• {t}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* FAQs */}
          <div className="rounded-xl border border-[#E9E1D9] bg-white p-6">
            <h2 className="text-xl font-semibold text-[#282521]">
              Frequently Asked Questions
            </h2>
            <div className="mt-4 divide-y divide-[#E9E1D9]">
              {course.faqs.map((faq) => (
                <div key={faq.question} className="py-4 first:pt-0 last:pb-0">
                  <p className="text-sm font-semibold text-[#282521]">
                    {faq.question}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#77716A]">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4 space-y-6">
          {faculty && (
            <div className="rounded-xl border border-[#E9E1D9] bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#D95F2B]">
                Lead Educator
              </p>
              <div className="mt-3 flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={faculty.photo}
                  alt={faculty.name}
                  className="h-14 w-14 rounded-lg object-cover object-top"
                />
                <div>
                  <p className="text-sm font-semibold text-[#282521]">
                    {faculty.name}
                  </p>
                  <p className="text-xs text-[#77716A]">
                    {faculty.subject} · {faculty.experience}
                  </p>
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#77716A]">
                {faculty.bio}
              </p>
            </div>
          )}

          <div className="rounded-xl border border-[#E9E1D9] bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#D95F2B]">
              Teaching Approach
            </p>
            <ol className="mt-3 space-y-2.5 text-xs text-[#282521]">
              {METHODOLOGY_STEPS.map((s) => (
                <li key={s.step} className="flex items-start gap-2.5">
                  <span className="font-bold text-[#D95F2B]">{s.step}</span>
                  <span>{s.title}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
