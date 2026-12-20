"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Flame, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Courses", href: "/courses" },
  { label: "About Us", href: "/about" },
  { label: "Our Faculty", href: "/faculty" },
  { label: "Contact", href: "/contact" },
];

export function PublicNavbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  React.useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E9E1D9] bg-[#FAF7F3]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#D95F2B] text-white shadow-sm">
            <Flame className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <span className="block text-[15px] font-bold tracking-tight text-[#282521]">
              Ember Academy
            </span>
            <span className="hidden sm:block text-[10px] font-medium uppercase tracking-wider text-[#77716A]">
              Academic Excellence
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-md px-3.5 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-[#FFF0E7] text-[#D95F2B]"
                    : "text-[#77716A] hover:bg-[#F3EEE8] hover:text-[#282521]"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <Link
            href="/login"
            className="rounded-lg border border-[#E9E1D9] bg-white px-4 py-2 text-sm font-medium text-[#282521] transition-colors hover:border-[#D95F2B]/40 hover:bg-[#FFF0E7]/50"
          >
            Login
          </Link>
          <Link
            href="/book-demo"
            className="rounded-lg bg-[#D95F2B] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#BF4D20]"
          >
            Book a Free Demo
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E9E1D9] bg-white text-[#282521] md:hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-[#E9E1D9] bg-white md:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              {NAV_LINKS.map((link) => {
                const active =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "block rounded-lg px-3 py-2.5 text-sm font-medium",
                      active
                        ? "bg-[#FFF0E7] text-[#D95F2B]"
                        : "text-[#282521] hover:bg-[#FAF7F3]"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div className="mt-4 flex flex-col gap-2 border-t border-[#E9E1D9] pt-4">
                <Link
                  href="/login"
                  className="w-full rounded-lg border border-[#E9E1D9] py-2.5 text-center text-sm font-medium text-[#282521]"
                >
                  Login to Portal
                </Link>
                <Link
                  href="/book-demo"
                  className="w-full rounded-lg bg-[#D95F2B] py-2.5 text-center text-sm font-semibold text-white"
                >
                  Book a Free Demo
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
