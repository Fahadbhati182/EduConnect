import Link from "next/link";
import { Flame, Mail, MapPin, Phone } from "lucide-react";
import { INSTITUTE_PUBLIC_INFO } from "@/data/public-site";

export function PublicFooter() {
  return (
    <footer className="bg-[#282724] text-[#EAE4DC]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Col 1: Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#D95F2B] text-white">
                <Flame className="h-5 w-5" />
              </div>
              <span className="text-base font-bold tracking-tight text-white">
                {INSTITUTE_PUBLIC_INFO.name}
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-[#A8A198]">
              Structured coaching, experienced educators, and transparent
              student tracking designed to help learners succeed with confidence.
            </p>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A8A198]">
              <li><Link href="/" className="hover:text-[#F1844D] transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-[#F1844D] transition-colors">About Us</Link></li>
              <li><Link href="/courses" className="hover:text-[#F1844D] transition-colors">Courses</Link></li>
              <li><Link href="/faculty" className="hover:text-[#F1844D] transition-colors">Our Faculty</Link></li>
            </ul>
          </div>

          {/* Col 3: Student Resources */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Student Resources
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A8A198]">
              <li><Link href="/book-demo" className="hover:text-[#F1844D] transition-colors">Book a Free Demo</Link></li>
              <li><Link href="/contact" className="hover:text-[#F1844D] transition-colors">Contact & Inquiry</Link></li>
              <li><Link href="/login" className="hover:text-[#F1844D] transition-colors">Student / Parent Login</Link></li>
            </ul>
          </div>

          {/* Col 4: Contact Info */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Contact Info
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#A8A198]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F1844D]" />
                <span>{INSTITUTE_PUBLIC_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#F1844D]" />
                <span>{INSTITUTE_PUBLIC_INFO.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#F1844D]" />
                <span>{INSTITUTE_PUBLIC_INFO.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#3B3833] pt-6 text-xs text-[#9C958C] sm:flex-row">
          <p>© {new Date().getFullYear()} {INSTITUTE_PUBLIC_INFO.name}. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
