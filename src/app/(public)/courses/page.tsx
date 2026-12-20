import type { Metadata } from "next";
import { PUBLIC_COURSES } from "@/data/public-site";
import { CourseCard } from "@/components/public/CourseCard";
import { CtaBanner } from "@/components/public/CtaBanner";

export const metadata: Metadata = {
  title: "Courses | Ember Academy",
  description:
    "Explore JEE, NEET, Board Exam, and Foundation coaching programs offered at Ember Academy.",
};

export default function CoursesPage() {
  return (
    <div>
      <section className="border-b border-[#E9E1D9] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#D95F2B]">
            Academic Programs
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#282521] sm:text-4xl">
            Explore Our Courses
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#77716A] sm:text-base">
            Structured coaching programs designed to build deep conceptual
            clarity, exam confidence, and measurable progress.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PUBLIC_COURSES.map((course) => (
            <CourseCard key={course.slug} course={course} />
          ))}
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
