"use client";

import { motion } from "framer-motion";
import { Download, Laptop, ShieldCheck, Smartphone } from "lucide-react";

import {
  ANDROID_DOWNLOAD_URL,
  ANDROID_FILE_SIZE,
  ANDROID_VERSION,
  RELEASE_PAGE_URL,
  RELEASE_VERSION,
  WINDOWS_DOWNLOAD_URL,
  WINDOWS_FILE_SIZE,
  WINDOWS_VERSION,
} from "@/data/releases";

const EASE = [0.22, 1, 0.36, 1] as const;

export function DownloadBanner() {
  return (
    <section id="tai-app" className="py-16 sm:py-24 bg-[#FAFAFA] dark:bg-[#0B1120]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: EASE }}
          className="relative overflow-hidden rounded-[32px] bg-[#0F172A] dark:bg-[#131C2E] border border-transparent dark:border-[#263244] text-white px-6 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20"
        >
          {/* Subtle crimson accent glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-16 w-[420px] h-[420px] rounded-full bg-[#E11D48]/25 blur-3xl"
          />

          <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-10">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2.5 mb-5">
                <img
                  src="/brand/mangjp-symbol-color-tile.svg"
                  alt="MăngJP Logo"
                  className="w-9 h-9 rounded-xl"
                />
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FDA4AF]">
                  Măng Định Ecosystems · {RELEASE_VERSION}
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight leading-[1.15]">
                Sẵn sàng học tiếng Nhật nhẹ nhàng và nhớ lâu hơn mỗi ngày?
              </h2>
              <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
                Tải miễn phí phiên bản mới nhất cho máy tính Windows hoặc điện thoại
                Android. Ứng dụng tích hợp AI hoàn toàn miễn phí và không chèn quảng
                cáo.
              </p>

              <div className="mt-6 flex items-center gap-2 text-xs text-slate-400">
                <ShieldCheck className="w-4 h-4 text-[#10B981] shrink-0" />
                <span>Không quảng cáo · Riêng tư · Cập nhật trực tiếp từ trang phát hành chính thức</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3.5 shrink-0 w-full lg:w-[280px]">
              <motion.a
                href={WINDOWS_DOWNLOAD_URL}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-between gap-3 rounded-2xl bg-[#E11D48] hover:bg-[#F43F5E] text-white px-5 py-4 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Laptop className="w-5 h-5 shrink-0" />
                  <div className="text-left leading-tight">
                    <div className="text-sm font-bold">Windows (.exe)</div>
                    <div className="text-[11px] text-rose-100">
                      {WINDOWS_VERSION} · {WINDOWS_FILE_SIZE}
                    </div>
                  </div>
                </div>
                <Download className="w-4 h-4 shrink-0" />
              </motion.a>

              <motion.a
                href={ANDROID_DOWNLOAD_URL}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-between gap-3 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 text-white px-5 py-4 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Smartphone className="w-5 h-5 shrink-0" />
                  <div className="text-left leading-tight">
                    <div className="text-sm font-bold">Android (.apk)</div>
                    <div className="text-[11px] text-slate-300">
                      {ANDROID_VERSION} · {ANDROID_FILE_SIZE}
                    </div>
                  </div>
                </div>
                <Download className="w-4 h-4 shrink-0" />
              </motion.a>

              <div
                aria-disabled="true"
                className="inline-flex items-center justify-between gap-3 rounded-2xl bg-white/5 border border-dashed border-white/20 text-white/75 px-5 py-4 cursor-not-allowed select-none"
              >
                <div className="flex items-center gap-3">
                  <Smartphone className="w-5 h-5 shrink-0 opacity-70" />
                  <div className="text-left leading-tight">
                    <div className="text-sm font-bold">iOS</div>
                    <div className="text-[11px] text-slate-400">
                      Coming soon
                    </div>
                  </div>
                </div>
                <span className="shrink-0 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/10 text-slate-300">
                  Sắp ra mắt
                </span>
              </div>

              <a
                href="/download#huong-dan-cai-dat"
                className="text-center text-xs text-amber-300 hover:text-amber-200 transition-colors pt-1"
              >
                Bị Windows chặn khi cài? Xem hướng dẫn →
              </a>
              <a
                href={RELEASE_PAGE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-center text-xs text-slate-400 hover:text-white transition-colors"
              >
                Xem chi tiết bản phát hành mới nhất →
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
