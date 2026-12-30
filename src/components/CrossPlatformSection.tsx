"use client";

import { motion } from "framer-motion";
import {
  CheckCircle2,
  Download,
  Laptop,
  RefreshCw,
  Smartphone,
} from "lucide-react";
import {
  ANDROID_DOWNLOAD_URL,
  ANDROID_FILE_SIZE,
  WINDOWS_DOWNLOAD_URL,
  WINDOWS_FILE_SIZE,
} from "@/data/releases";

const EASE = [0.22, 1, 0.36, 1] as const;

export function CrossPlatformSection() {
  return (
    <section
      id="da-nen-tang"
      className="py-16 sm:py-20 lg:py-28 bg-white dark:bg-[#111A2B] border-y border-slate-200/80 dark:border-[#263244] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Copy & Platform Download Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.5, ease: EASE }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E11D48] dark:text-[#F43F5E] mb-3">
                Đa nền tảng
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] dark:text-white leading-tight">
                Học liền mạch trên cả máy tính lẫn điện thoại
              </h2>
              <p className="mt-3.5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Buổi tối chụp bài &amp; tạo bộ thẻ nhanh trên màn hình lớn Windows;
                sáng đi học mở ngay điện thoại Android để ôn lại từ vựng chỉ với vài
                chạm.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              {[
                "Giao diện Sáng / Tối đồng nhất trên cả 2 thiết bị",
                "Nhẹ máy, cài đặt nhanh, không quảng cáo làm phiền",
                "Nhắc ôn thông minh đúng lúc dù bạn đang dùng thiết bị nào",
              ].map((line) => (
                <div
                  key={line}
                  className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200"
                >
                  <CheckCircle2 className="w-4.5 h-4.5 text-[#10B981] shrink-0 mt-0.5" />
                  <span>{line}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <motion.a
                href={WINDOWS_DOWNLOAD_URL}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-between gap-2.5 rounded-2xl bg-[#FAFAFA] dark:bg-[#131C2E] hover:bg-[#FFF1F2] dark:hover:bg-[#4C0519]/50 border border-slate-200/90 dark:border-[#263244] hover:border-[#FECDD3] dark:hover:border-[#9F1239] px-4 py-3.5 transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Laptop className="w-4.5 h-4.5 text-[#E11D48] dark:text-[#FDA4AF] shrink-0" />
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[#0F172A] dark:text-white truncate">
                      Tải bản Windows
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      .exe · {WINDOWS_FILE_SIZE}
                    </div>
                  </div>
                </div>
                <Download className="w-4 h-4 text-slate-400 shrink-0" />
              </motion.a>

              <motion.a
                href={ANDROID_DOWNLOAD_URL}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-between gap-2.5 rounded-2xl bg-[#FAFAFA] dark:bg-[#131C2E] hover:bg-[#FFF1F2] dark:hover:bg-[#4C0519]/50 border border-slate-200/90 dark:border-[#263244] hover:border-[#FECDD3] dark:hover:border-[#9F1239] px-4 py-3.5 transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Smartphone className="w-4.5 h-4.5 text-[#E11D48] dark:text-[#FDA4AF] shrink-0" />
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[#0F172A] dark:text-white truncate">
                      Tải bản Android
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      .apk · {ANDROID_FILE_SIZE}
                    </div>
                  </div>
                </div>
                <Download className="w-4 h-4 text-slate-400 shrink-0" />
              </motion.a>

              <div
                aria-disabled="true"
                className="sm:col-span-2 inline-flex items-center justify-between gap-2.5 rounded-2xl bg-slate-100/80 dark:bg-[#131C2E]/60 border border-dashed border-slate-300 dark:border-[#334155] px-4 py-3.5 opacity-80 cursor-not-allowed select-none"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Smartphone className="w-4.5 h-4.5 text-slate-400 shrink-0" />
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-slate-600 dark:text-slate-300 truncate">
                      iOS (iPhone / iPad)
                    </div>
                    <div className="text-[11px] text-slate-400 dark:text-slate-500">
                      Coming soon
                    </div>
                  </div>
                </div>
                <span className="shrink-0 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-200/80 dark:bg-[#1E293B] text-slate-500 dark:text-slate-400">
                  Sắp ra mắt
                </span>
              </div>
            </div>
          </motion.div>

          {/* Visual: Windows Desktop + Android Phone side-by-side, zero overlap */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-[1fr_205px] gap-6 sm:gap-5 items-center"
          >
            {/* Desktop Window Mockup */}
            <div className="w-full rounded-2xl sm:rounded-3xl bg-[#FAFAFA] dark:bg-[#0B1120] border border-slate-200 dark:border-[#263244] overflow-hidden">
              <div className="flex items-center justify-between gap-2 px-4 py-3 bg-white dark:bg-[#131C2E] border-b border-slate-200/70 dark:border-[#263244]">
                <div className="flex items-center gap-2 min-w-0">
                  <img
                    src="/brand/mangjp-symbol-color-tile.svg"
                    alt=""
                    className="w-5 h-5 rounded-md shrink-0"
                  />
                  <span className="text-xs font-bold text-[#0F172A] dark:text-white truncate">
                    MăngJP Windows
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#ECFDF5] dark:bg-[#064E3B] text-[#065F46] dark:text-[#6EE7B7]">
                  <RefreshCw className="w-3 h-3" />
                  Đã đồng bộ
                </span>
              </div>

              <div className="p-4 flex flex-col gap-2.5">
                {[
                  {
                    title: "Kanji N4 · Bài 12",
                    count: "18 thẻ",
                    status: "Cần ôn 3 từ",
                    tone: "text-[#BE123C] dark:text-[#FDA4AF] bg-[#FFF1F2] dark:bg-[#4C0519]/70",
                  },
                  {
                    title: "Từ vựng Minna 14",
                    count: "32 thẻ",
                    status: "Đã nhớ 85%",
                    tone: "text-[#065F46] dark:text-[#6EE7B7] bg-[#ECFDF5] dark:bg-[#064E3B]/70",
                  },
                  {
                    title: "Ngữ pháp xin phép",
                    count: "10 thẻ",
                    status: "Đang học",
                    tone: "text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-[#1E293B]",
                  },
                  {
                    title: "Hán tự chủ đề Du lịch",
                    count: "24 thẻ",
                    status: "Mới tạo AI",
                    tone: "text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-[#451A03]/70",
                  },
                ].map((deck) => (
                  <div
                    key={deck.title}
                    className="rounded-xl bg-white dark:bg-[#131C2E] border border-slate-200/80 dark:border-[#263244] px-3.5 py-3 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#0F172A] dark:text-white truncate">
                        {deck.title}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {deck.count}
                      </div>
                    </div>
                    <span
                      className={`shrink-0 text-[10px] font-semibold px-2.5 py-1 rounded-full ${deck.tone}`}
                    >
                      {deck.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Realistic Tall Android Phone Mockup */}
            <div className="mx-auto w-[210px] sm:w-full rounded-[30px] bg-[#0F172A] dark:bg-[#1E293B] p-[3px] ring-1 ring-slate-900/10 dark:ring-white/10">
              <div className="rounded-[27px] bg-white dark:bg-[#131C2E] overflow-hidden flex flex-col min-h-[388px]">
                {/* Top status bar with subtle punch-hole camera */}
                <div className="relative flex items-center justify-between px-4 pt-2.5 pb-1.5 text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                  <span>9:41</span>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#0F172A] dark:bg-[#0B1120] absolute left-1/2 -translate-x-1/2 top-2.5" />
                  <span className="flex items-center gap-1">
                    <span className="w-3 h-2 rounded-[2px] border border-current inline-flex items-center p-[1px]">
                      <span className="w-full h-full bg-current rounded-[1px]" />
                    </span>
                  </span>
                </div>

                {/* App header */}
                <div className="px-3.5 py-2 flex items-center justify-between border-b border-slate-100 dark:border-[#263244]">
                  <div className="flex items-center gap-1.5">
                    <img
                      src="/brand/mangjp-symbol-color-tile.svg"
                      alt=""
                      className="w-4.5 h-4.5 rounded-[5px]"
                    />
                    <span className="text-[11px] font-bold text-[#0F172A] dark:text-white">
                      MăngJP
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[9px] font-semibold text-[#065F46] dark:text-[#6EE7B7]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                    Ôn nhanh
                  </span>
                </div>

                {/* Study progress & Flashcard */}
                <div className="flex-1 p-3.5 flex flex-col justify-between gap-3">
                  <div>
                    <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1.5">
                      <span>Kanji N4 · Bài 12</span>
                      <span className="font-semibold text-slate-600 dark:text-slate-300">
                        4/18
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-slate-100 dark:bg-[#1E293B] overflow-hidden">
                      <div className="h-full w-1/4 rounded-full bg-[#E11D48] dark:bg-[#F43F5E]" />
                    </div>
                  </div>

                  <div className="flex-1 rounded-2xl bg-[#F8FAFC] dark:bg-[#0B1120] border border-slate-200/80 dark:border-[#263244] px-3 py-6 flex flex-col items-center justify-center text-center gap-1.5">
                    <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                      Kanji
                    </span>
                    <div className="font-jp text-5xl font-bold text-[#0F172A] dark:text-white leading-none my-1">
                      駅
                    </div>
                    <div className="font-jp text-xs text-slate-500 dark:text-slate-400">
                      エキ · えき
                    </div>
                    <div className="mt-1.5 text-xs font-bold text-[#0F172A] dark:text-white">
                      Nhà ga, trạm tàu
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-1.5 text-[10px] font-bold">
                    <span className="rounded-xl py-2 text-center bg-[#FFF1F2] dark:bg-[#4C0519] text-[#BE123C] dark:text-[#FDA4AF] border border-[#FECDD3] dark:border-[#9F1239]">
                      Chưa nhớ
                    </span>
                    <span className="rounded-xl py-2 text-center bg-[#ECFDF5] dark:bg-[#064E3B] text-[#065F46] dark:text-[#6EE7B7] border border-[#A7F3D0] dark:border-[#047857]">
                      Đã nhớ
                    </span>
                  </div>
                </div>

                {/* Bottom app navigation bar */}
                <div className="px-3 py-2 border-t border-slate-100 dark:border-[#263244] bg-[#FAFAFA] dark:bg-[#0B1120] flex items-center justify-around text-[9px] font-medium text-slate-400">
                  <span>Trang chủ</span>
                  <span>Bộ từ</span>
                  <span className="text-[#E11D48] dark:text-[#FDA4AF] font-bold">Học</span>
                  <span>AI</span>
                </div>
                {/* Gesture pill */}
                <div className="pb-1.5 pt-1 bg-[#FAFAFA] dark:bg-[#0B1120] flex justify-center">
                  <span className="w-16 h-1 rounded-full bg-slate-300 dark:bg-slate-600" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
