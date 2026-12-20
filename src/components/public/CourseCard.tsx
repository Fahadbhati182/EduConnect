"use client";

import Link from "next/link";
import { ArrowRight, Clock, GraduationCap } from "lucide-react";
import type { PublicCourse } from "@/data/public-site";

interface CourseCardProps {
  course: PublicCourse;
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-[#E9E1D9] bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D95F2B]/40 hover:shadow-md">
      <div className="relative h-48 w-full overflow-hidden bg-[#F3EEE8]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={course.image}
          alt={course.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        <span className="absolute left-3 top-3 rounded-md bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#D95F2B] shadow-sm">
          {course.level}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-3 text-xs text-[#77716A]">
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-[#D95F2B]" />
            {course.duration}
          </span>
          <span className="inline-flex items-center gap-1">
            <GraduationCap className="h-3.5 w-3.5 text-[#D95F2B]" />
            {course.subjects.length} Subjects
          </span>
        </div>

        <h3 className="mt-2.5 text-lg font-semibold tracking-tight text-[#282521] group-hover:text-[#D95F2B] transition-colors">
          {course.name}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-[#77716A]">
          {course.shortDescription}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {course.subjects.map((subj) => (
            <span
              key={subj}
              className="rounded-md bg-[#FAF7F3] border border-[#E9E1D9] px-2 py-0.5 text-[11px] font-medium text-[#57514A]"
            >
              {subj}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center gap-2.5 border-t border-[#E9E1D9] pt-4">
          <Link
            href={`/courses/${course.slug}`}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#E9E1D9] bg-white px-3 py-2 text-xs font-semibold text-[#282521] transition-colors hover:border-[#D95F2B]/40 hover:bg-[#FFF0E7]/60"
          >
            View Details
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href={`/contact?course=${encodeURIComponent(course.name)}`}
            className="inline-flex flex-1 items-center justify-center rounded-lg bg-[#D95F2B] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#BF4D20]"
          >
            Enquire Now
          </Link>
        </div>
      </div>
    </article>
  );
}
