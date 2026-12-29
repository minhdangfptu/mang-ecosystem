"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { ThemeToggle } from "@/components/ThemeToggle";

const NAV_LINKS = [
  { href: "/", label: "Trang chủ" },
  { href: "/features", label: "Tính năng" },
  { href: "/try-it", label: "Học thử" },
  { href: "/download", label: "Tải xuống" },
  { href: "/about-us", label: "Về chúng tôi" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/85 dark:bg-[#0B1120]/85 backdrop-blur-md border-b border-slate-200/80 dark:border-[#263244]"
          : "bg-[#FAFAFA]/85 dark:bg-[#0B1120]/85 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-[72px]">
          <Link
            href="/"
            aria-label="MăngJP Trang chủ"
            className="flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] rounded-lg"
          >
            <img
              src="/brand/mangjp-lockup-horizontal-color.svg"
              alt="MăngJP"
              className="h-7 sm:h-8 w-auto dark:hidden"
            />
            <div className="hidden dark:flex items-center gap-2.5">
              <img
                src="/brand/mangjp-symbol-color-tile.svg"
                alt=""
                className="h-7 sm:h-8 w-auto rounded-lg"
              />
              <span className="text-lg sm:text-xl font-extrabold tracking-tight text-white">
                MăngJP
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1" aria-label="Điều hướng chính">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-colors ${
                    active
                      ? "bg-[#FFF1F2] dark:bg-[#4C0519]/70 text-[#BE123C] dark:text-[#FDA4AF] font-semibold"
                      : "text-slate-600 dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-white hover:bg-slate-100/70 dark:hover:bg-[#131C2E]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-2.5">
            <ThemeToggle />
            <motion.div whileTap={{ scale: 0.97 }}>
              <Link
                href="/download"
                className="inline-flex items-center gap-2 rounded-xl bg-[#E11D48] hover:bg-[#BE123C] dark:bg-[#F43F5E] dark:hover:bg-[#E11D48] text-white text-sm font-semibold px-4 py-2.5 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Tải miễn phí</span>
              </Link>
            </motion.div>
          </div>

          <div className="flex md:hidden items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Đóng menu" : "Mở menu"}
              className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 dark:border-[#263244] bg-white dark:bg-[#131C2E] text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-[#1E293B] transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden bg-white dark:bg-[#131C2E] border-b border-slate-200 dark:border-[#263244]"
          >
            <div className="px-4 pt-2 pb-5 flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const active =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      active
                        ? "bg-[#FFF1F2] dark:bg-[#4C0519]/70 text-[#BE123C] dark:text-[#FDA4AF] font-semibold"
                        : "text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-[#1E293B]"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <Link
                href="/download"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#E11D48] dark:bg-[#F43F5E] text-white text-sm font-semibold px-4 py-3"
              >
                <Download className="w-4 h-4" />
                <span>Tải miễn phí</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <ScrollProgressBar />
    </header>
  );
}
