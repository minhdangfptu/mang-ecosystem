"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BellRing,
  CheckCircle2,
  Flame,
  Laptop,
  Play,
  RotateCw,
  Smartphone,
  Sparkles,
  Volume2,
} from "lucide-react";
import {
  RELEASE_PAGE_URL,
  WINDOWS_VERSION,
} from "@/data/releases";

const EASE = [0.22, 1, 0.36, 1] as const;

const HERO_CARDS = [
  {
    term: "席",
    reading: "セキ / せき",
    hanViet: "TỊCH",
    meaning: "Chỗ ngồi, ghế ngồi",
    radical: "广 NGHIỄM, 廿 NHẬP, 巾 CÂN",
    tip: "Dưới mái nhà 广 có 20 廿 cái ghế 席 trải vải 巾.",
    exampleJp: "こちらの席へどうぞ。",
    exampleVi: "Xin mời ngồi vào chỗ này.",
  },
  {
    term: "駅",
    reading: "エキ / えき",
    hanViet: "DỊCH",
    meaning: "Nhà ga, trạm tàu",
    radical: "馬 MÃ (con ngựa)",
    tip: "Nơi dừng chân đổi ngựa thời xưa chính là nhà ga.",
    exampleJp: "次の駅で降ります。",
    exampleVi: "Tôi sẽ xuống ở ga tiếp theo.",
  },
  {
    term: "予約",
    reading: "よやく",
    hanViet: "DỰ ƯỚC",
    meaning: "Đặt trước (bàn, vé, phòng)",
    radical: "予 DỰ + 約 ƯỚC",
    tip: "Hẹn ước trước ngày đi để giữ chỗ sẵn.",
    exampleJp: "席を予約しました。",
    exampleVi: "Tôi đã đặt trước chỗ ngồi.",
  },
];

const HERO_TABS = ["Flashcard", "Trắc nghiệm", "Điền từ", "Ghép thẻ"] as const;

export function HeroSection() {
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [activeTab, setActiveTab] = useState<(typeof HERO_TABS)[number]>("Flashcard");
  const [lastFeedback, setLastFeedback] = useState<string | null>(null);
  const [reviewedCount, setReviewedCount] = useState(18);

  const card = HERO_CARDS[cardIdx];

  function handleRate(label: string, time: string) {
    setLastFeedback(`Đã đánh dấu "${label}" · Nhắc lại sau ${time}`);
    setReviewedCount((c) => (c < 20 ? c + 1 : 20));
    setFlipped(false);
    setCardIdx((i) => (i + 1) % HERO_CARDS.length);
  }

  return (
    <section className="relative overflow-hidden hero-grid-bg pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] w-[540px] h-[540px] rounded-full bg-[#E11D48]/[0.05] dark:bg-[#F43F5E]/[0.1] blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="lg:col-span-6 flex flex-col items-start gap-6"
          >
            <a
              href={RELEASE_PAGE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#FFF1F2] dark:bg-[#4C0519]/70 border border-[#FECDD3] dark:border-[#9F1239] px-3.5 py-1.5 text-xs font-semibold text-[#BE123C] dark:text-[#FDA4AF] hover:bg-[#FFE4E6] dark:hover:bg-[#4C0519] transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#E11D48] dark:text-[#FDA4AF]" />
              <span>Phiên bản {WINDOWS_VERSION} · Tích hợp AI miễn phí</span>
            </a>

            <h1 className="text-[2.25rem] sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-[-0.03em] leading-[1.12] text-[#0F172A] dark:text-white">
              Chụp ảnh bài học.
              <br />
              Nhớ tiếng Nhật{" "}
              <span className="text-[#E11D48] dark:text-[#F43F5E]">lâu hơn gấp 3 lần.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
              Biến slide Kanji, ảnh chụp sách hay ghi chú thô thành bộ Flashcard,
              Quiz trắc nghiệm, Điền từ và Game ghép thẻ chỉ trong vài giây — kèm
              nhắc ôn thông minh tự động ngay trên Windows &amp; Android.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto pt-1">
              <motion.a
                href="/download"
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#E11D48] hover:bg-[#BE123C] dark:bg-[#F43F5E] dark:hover:bg-[#E11D48] text-white font-semibold px-6 py-3.5 text-sm sm:text-base transition-colors"
              >
                <Laptop className="w-4.5 h-4.5" />
                <span>Tải xuống miễn phí</span>
                <ArrowRight className="w-4 h-4" />
              </motion.a>

              <motion.a
                href="/try-it"
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white dark:bg-[#131C2E] hover:bg-slate-50 dark:hover:bg-[#1E293B] text-[#0F172A] dark:text-white border border-slate-200/90 dark:border-[#263244] font-semibold px-5 py-3.5 text-sm sm:text-base transition-colors"
              >
                <Play className="w-4 h-4 text-[#E11D48] dark:text-[#F43F5E]" />
                <span>Học thử ngay</span>
              </motion.a>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                AI hoàn toàn miễn phí
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Smartphone className="w-4 h-4 text-slate-400" />
                Windows &amp; Android
              </span>
              <span className="inline-flex items-center gap-1.5">
                <BellRing className="w-4 h-4 text-slate-400" />
                Nhắc ôn nền tự động
              </span>
            </div>
          </motion.div>

          {/* Right column: Flat Interactive MăngJP App Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
            className="lg:col-span-6 relative flex justify-center lg:justify-end"
          >
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="hidden sm:flex items-center gap-2.5 absolute -top-4 left-2 lg:-left-4 z-20 rounded-2xl bg-white dark:bg-[#131C2E] border border-slate-200 dark:border-[#263244] px-3.5 py-2.5"
            >
              <div className="w-8 h-8 rounded-xl bg-[#FFF1F2] dark:bg-[#4C0519] flex items-center justify-center">
                <Flame className="w-4.5 h-4.5 text-[#E11D48] dark:text-[#FDA4AF]" />
              </div>
              <div className="leading-tight">
                <div className="text-xs font-bold text-[#0F172A] dark:text-white">
                  Chuỗi 14 ngày
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  Hôm nay: {reviewedCount}/20 từ
                </div>
              </div>
            </motion.div>

            <div className="w-full max-w-[520px] rounded-[24px] bg-white dark:bg-[#131C2E] border border-slate-200 dark:border-[#263244] overflow-hidden">
              <div className="flex items-center justify-between px-4 sm:px-5 py-3.5 bg-[#F8FAFC] dark:bg-[#162033] border-b border-slate-200/80 dark:border-[#263244]">
                <div className="flex items-center gap-2.5">
                  <img
                    src="/brand/mangjp-symbol-color-tile.svg"
                    alt=""
                    className="w-6 h-6 rounded-md"
                  />
                  <span className="text-xs font-bold text-[#0F172A] dark:text-white">
                    Đấu trường học tập
                  </span>
                  <span className="hidden sm:inline-flex text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#FFF1F2] dark:bg-[#4C0519] text-[#BE123C] dark:text-[#FDA4AF]">
                    Kanji N4 · Bài 12
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-200 dark:bg-slate-600" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-200 dark:bg-slate-600" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-200 dark:bg-slate-600" />
                </div>
              </div>

              <div className="px-4 sm:px-5 pt-4 flex items-center gap-1.5 overflow-x-auto">
                {HERO_TABS.map((tab) => {
                  const isActive = activeTab === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => {
                        setActiveTab(tab);
                        setFlipped(false);
                      }}
                      className={`relative shrink-0 text-xs font-semibold px-3 py-1.5 rounded-full border transition-colors cursor-pointer ${
                        isActive
                          ? "text-[#BE123C] dark:text-[#FDA4AF] border-[#FECDD3] dark:border-[#9F1239]"
                          : "bg-white dark:bg-[#1A2332] text-slate-500 dark:text-slate-400 border-slate-200 dark:border-[#263244] hover:text-[#0F172A] dark:hover:text-white"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="hero-tab-pill"
                          transition={{ type: "spring", stiffness: 360, damping: 28 }}
                          className="absolute inset-0 rounded-full bg-[#FFF1F2] dark:bg-[#4C0519]/80 -z-0"
                        />
                      )}
                      <span className="relative z-10">{tab}</span>
                    </button>
                  );
                })}
              </div>

              <div className="p-4 sm:p-5">
                <div style={{ perspective: 1400 }} className="w-full">
                  <motion.button
                    key={card.term}
                    type="button"
                    onClick={() => setFlipped((f) => !f)}
                    animate={{ rotateY: flipped ? 180 : 0 }}
                    transition={{ duration: 0.55, ease: EASE }}
                    style={{ transformStyle: "preserve-3d" }}
                    aria-label="Lật thẻ flashcard mẫu"
                    className="group relative grid w-full min-h-[255px] text-left cursor-pointer focus:outline-none"
                  >
                    {/* FRONT FACE */}
                    <div
                      style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
                      className="col-start-1 row-start-1 rounded-2xl border border-slate-200 dark:border-[#263244] bg-[#F8FAFC] dark:bg-[#0B1120] hover:border-[#FDA4AF] dark:hover:border-[#F43F5E]/70 transition-colors p-4 sm:p-7 flex flex-col justify-between"
                    >
                      <div className="flex items-center justify-between w-full">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                          Mặt trước · {activeTab}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#E11D48] dark:text-[#FDA4AF]">
                          <RotateCw className="w-3.5 h-3.5 transition-transform group-hover:rotate-45" />
                          Chạm để lật
                        </span>
                      </div>

                      <div className="my-4 text-center flex flex-col items-center gap-2">
                        <span className="font-jp text-6xl sm:text-8xl font-bold text-[#0F172A] dark:text-white leading-none">
                          {card.term}
                        </span>
                        <div className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 dark:text-slate-400 mt-1">
                          <Volume2 className="w-4 h-4 text-[#E11D48] dark:text-[#F43F5E]" />
                          <span className="font-jp">{card.reading}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-slate-200/70 dark:border-[#263244] text-[11px] text-slate-400">
                        <span>Bấm nút đánh giá bên dưới để sang thẻ tiếp</span>
                        <span className="font-semibold text-slate-600 dark:text-slate-300">
                          {cardIdx + 1} / {HERO_CARDS.length}
                        </span>
                      </div>
                    </div>

                    {/* BACK FACE */}
                    <div
                      style={{
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                        transform: "rotateY(180deg)",
                      }}
                      className="col-start-1 row-start-1 rounded-2xl border border-[#FDA4AF] dark:border-[#F43F5E]/70 bg-[#F8FAFC] dark:bg-[#0B1120] transition-colors p-4 sm:p-7 flex flex-col justify-between"
                    >
                      <div className="flex items-center justify-between w-full">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#E11D48] dark:text-[#FDA4AF]">
                          Mặt sau · Nghĩa &amp; Mẹo nhớ
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#E11D48] dark:text-[#FDA4AF]">
                          <RotateCw className="w-3.5 h-3.5" />
                          Xem mặt trước
                        </span>
                      </div>

                      <div className="my-3 flex flex-col gap-3">
                        <div className="flex items-baseline gap-2.5 flex-wrap">
                          <span className="text-xl sm:text-2xl font-extrabold text-[#0F172A] dark:text-white">
                            {card.meaning}
                          </span>
                          <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-slate-200/70 dark:bg-[#1E293B] text-slate-700 dark:text-slate-300">
                            {card.hanViet}
                          </span>
                        </div>
                        <div className="rounded-xl bg-white dark:bg-[#131C2E] border border-slate-200/80 dark:border-[#263244] p-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                          <span className="font-bold text-[#BE123C] dark:text-[#FDA4AF]">
                            BỘ:
                          </span>{" "}
                          {card.radical}.
                          <br />
                          <span className="font-bold text-[#BE123C] dark:text-[#FDA4AF]">
                            MẸO:
                          </span>{" "}
                          {card.tip}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          <span className="font-jp font-medium text-[#0F172A] dark:text-white">
                            {card.exampleJp}
                          </span>{" "}
                          — {card.exampleVi}
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-slate-200/70 dark:border-[#263244] text-[11px] text-slate-400">
                        <span>Bấm nút đánh giá bên dưới để sang thẻ tiếp</span>
                        <span className="font-semibold text-slate-600 dark:text-slate-300">
                          {cardIdx + 1} / {HERO_CARDS.length}
                        </span>
                      </div>
                    </div>
                  </motion.button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3.5">
                  {[
                    {
                      label: "Chưa nhớ",
                      time: "10 phút",
                      cls: "bg-[#FFF1F2] dark:bg-[#4C0519]/70 text-[#BE123C] dark:text-[#FDA4AF] border-[#FECDD3] dark:border-[#9F1239] hover:bg-[#FFE4E6] dark:hover:bg-[#4C0519]",
                    },
                    {
                      label: "Hơi khó",
                      time: "1 ngày",
                      cls: "bg-amber-50 dark:bg-[#451A03]/70 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-800 hover:bg-amber-100/70",
                    },
                    {
                      label: "Nhớ rồi",
                      time: "3 ngày",
                      cls: "bg-slate-50 dark:bg-[#1E293B] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-[#334155] hover:bg-slate-100 dark:hover:bg-[#334155]",
                    },
                    {
                      label: "Quá dễ",
                      time: "7 ngày",
                      cls: "bg-[#ECFDF5] dark:bg-[#064E3B]/80 text-[#065F46] dark:text-[#6EE7B7] border-[#A7F3D0] dark:border-[#047857] hover:bg-[#D1FAE5] dark:hover:bg-[#064E3B]",
                    },
                  ].map((btn) => (
                    <motion.button
                      key={btn.label}
                      type="button"
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleRate(btn.label, btn.time)}
                      className={`rounded-xl border px-2 py-2 text-center transition-colors cursor-pointer ${btn.cls}`}
                    >
                      <div className="text-[11px] font-bold leading-tight">{btn.label}</div>
                      <div className="text-[10px] opacity-80 mt-0.5">{btn.time}</div>
                    </motion.button>
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  {lastFeedback && (
                    <motion.div
                      key={lastFeedback}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      className="mt-3 rounded-xl bg-[#ECFDF5] dark:bg-[#064E3B]/50 border border-[#A7F3D0] dark:border-[#047857] px-3 py-2 text-[11px] font-semibold text-[#065F46] dark:text-[#6EE7B7] flex items-center justify-between gap-2"
                    >
                      <span>{lastFeedback}</span>
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
