import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CtaBanner() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-2xl bg-[#282724] px-6 py-12 text-center sm:px-12 sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#D95F2B]/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#E9824D]/15 blur-3xl"
        />
        <div className="relative mx-auto max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#F1844D]">
            Start With Ember Academy
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Your Learning Journey Starts Here.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#C9C2B8] sm:text-base">
            Take the first step towards better learning. Book a free demo class
            and experience our teaching methodology firsthand.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/book-demo"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#D95F2B] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#BF4D20]"
            >
              Book a Free Demo
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg border border-[#4A4640] bg-transparent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
