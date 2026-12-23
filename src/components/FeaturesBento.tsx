"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BellRing,
  BookOpenText,
  CalendarClock,
  Gamepad2,
  PenTool,
  ScanText,
  Sparkles,
  Timer,
} from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE },
  },
};

const SRS_STAGES = [
  {
    id: "again",
    label: "Chưa nhớ",
    cycle: "Học lại sau 10 phút",
    dot: "bg-[#E11D48]",
    tag: "Ưu tiên",
    toast: "Bạn có 3 từ chưa nhớ cần ôn gấp ngay bây giờ.",
  },
  {
    id: "new",
    label: "Mới học",
    cycle: "Ôn lại sau 1 ngày",
    dot: "bg-amber-500",
    tag: "Lần 1",
    toast: "Đừng quên ôn lại 6 từ mới học hôm qua nhé!",
  },
  {
    id: "learning",
    label: "Đang nhớ",
    cycle: "Ôn lại sau 3 → 7 ngày",
    dot: "bg-slate-400",
    tag: "Lần 2–3",
    toast: "5 từ vựng đang đến hạn ôn để nhớ chắc hơn.",
  },
  {
    id: "mastered",
    label: "Nhớ vững",
    cycle: "Nhắc định kỳ 14+ ngày",
    dot: "bg-[#10B981]",
    tag: "Đã thuộc",
    toast: "Tuyệt vời! Bạn đã giữ vững 24 từ trong trí nhớ dài hạn.",
  },
];

const STUDY_MODES = [
  { name: "Flashcard", desc: "Lật thẻ mượt, phát âm chuẩn & tự chấm mức độ nhớ." },
  { name: "Trắc nghiệm", desc: "4 đáp án thông minh, hiện câu ví dụ & ghi chú." },
  { name: "Điền từ", desc: "Gõ Kanji hoặc Hiragana để luyện nhớ mặt chữ." },
  { name: "Học kết hợp", desc: "Trắc nghiệm trước, tự điền sau để thuộc sâu." },
  { name: "Ghép thẻ", desc: "Nối nhanh 6 cặp Nhật–Việt chạy đua thời gian." },
];

export function FeaturesBento() {
  const [parseSource, setParseSource] = useState<"image" | "text">("image");
  const [activeStage, setActiveStage] = useState(0);
  const [activeMode, setActiveMode] = useState(0);
  const [showRadicals, setShowRadicals] = useState(false);

  return (
    <section id="tinh-nang" className="py-20 lg:py-28 bg-[#FAFAFA] dark:bg-[#0B1120]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, ease: EASE }}
          className="max-w-2xl mb-12 lg:mb-16"
        >
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E11D48] dark:text-[#F43F5E] mb-3">
            Tính năng nổi bật
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] dark:text-white leading-tight">
            Mọi công cụ cần thiết để học tiếng Nhật đều nằm trong một ứng dụng.
          </h2>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Thử bấm trực tiếp vào từng thẻ bên dưới để xem cách MăngJP xử lý bài học,
            nhắc ôn thông minh và luyện viết Kanji.
          </p>
        </motion.div>

        {/* Flat Asymmetric Bento Grid (Zero drop shadows) */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: "some" }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } },
          }}
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
        >
          {/* Card 1: Interactive AI Import Switcher (col-span-2) */}
          <motion.div
            variants={cardVariants}
            className="md:col-span-2 rounded-3xl bg-white dark:bg-[#131C2E] border border-slate-200 dark:border-[#263244] p-6 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="max-w-lg">
                <div className="w-10 h-10 rounded-xl bg-[#FFF1F2] dark:bg-[#4C0519] text-[#E11D48] dark:text-[#FDA4AF] flex items-center justify-center mb-4">
                  <ScanText className="w-5 h-5" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F172A] dark:text-white">
                  Nhập bài học bằng AI — từ ảnh chụp hoặc ghi chú thô
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  Tự tách Kanji đơn, từ ghép, cách đọc, câu ví dụ và{" "}
                  <strong className="font-semibold text-[#0F172A] dark:text-white">
                    giữ nguyên bộ thủ cùng câu chuyện mẹo nhớ
                  </strong>
                  .
                </p>
              </div>

              {/* Interactive Input Toggle */}
              <div className="inline-flex self-start p-1 rounded-xl bg-[#F2F5F9] dark:bg-[#0B1120] border border-slate-200 dark:border-[#263244] shrink-0">
                {[
                  { id: "image" as const, label: "Ảnh slide" },
                  { id: "text" as const, label: "Ghi chú thô" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setParseSource(opt.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      parseSource === opt.id
                        ? "bg-white dark:bg-[#131C2E] text-[#0F172A] dark:text-white border border-slate-200 dark:border-[#263244]"
                        : "text-slate-500 dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white border border-transparent"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={parseSource}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: EASE }}
                className="rounded-2xl bg-[#F8FAFC] dark:bg-[#0B1120] border border-slate-200 dark:border-[#263244] p-4 grid grid-cols-1 sm:grid-cols-[1fr_auto_1.35fr] gap-4 items-center"
              >
                <div className="rounded-xl bg-white dark:bg-[#131C2E] border border-slate-200 dark:border-[#263244] p-3.5 text-xs text-slate-500 dark:text-slate-400">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-[#0F172A] dark:text-white">
                      {parseSource === "image" ? "Ảnh bài học" : "Đoạn ghi chú"}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-[#1E293B] text-slate-600 dark:text-slate-300">
                      {parseSource === "image" ? "JPG / PNG" : "Văn bản"}
                    </span>
                  </div>
                  <div className="rounded-lg bg-[#F2F5F9] dark:bg-[#162033] p-3 font-jp leading-relaxed text-[#0F172A] dark:text-white">
                    {parseSource === "image" ? (
                      <>
                        <div className="text-lg font-bold">席（セキ / せき）</div>
                        <div className="font-sans text-[11px] text-slate-600 dark:text-slate-300 mt-1">
                          BỘ: 广 NGHIỄM, 廿 NHẬP, 巾 CÂN
                          <br />
                          MẸO: Dưới mái nhà có 20 ghế vải…
                        </div>
                      </>
                    ) : (
                      <div className="font-sans text-[11px] text-slate-700 dark:text-slate-200 space-y-1">
                        <div>駅 - えき - nhà ga</div>
                        <div>予約 - よやく - đặt trước</div>
                        <div>出席 - しゅっせき - tham dự</div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="hidden sm:flex flex-col items-center gap-1 text-[#E11D48] dark:text-[#FDA4AF]">
                  <div className="w-8 h-8 rounded-full bg-[#FFF1F2] dark:bg-[#4C0519] border border-[#FECDD3] dark:border-[#9F1239] flex items-center justify-center">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-bold uppercase">AI tách</span>
                </div>

                <div className="rounded-xl bg-white dark:bg-[#131C2E] border border-slate-200 dark:border-[#263244] p-3.5 flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-[#065F46] dark:text-[#6EE7B7] bg-[#ECFDF5] dark:bg-[#064E3B] px-2 py-0.5 rounded-full">
                      {parseSource === "image" ? "Giữ trọn mẹo nhớ" : "Đã tách 3 từ"}
                    </span>
                    <span className="text-[11px] text-slate-400">Siêu nhanh</span>
                  </div>
                  {parseSource === "image" ? (
                    <>
                      <div className="flex items-center justify-between text-xs border-b border-slate-100 dark:border-[#263244] pb-2">
                        <span className="font-jp font-bold text-[#0F172A] dark:text-white">
                          席 · セキ
                        </span>
                        <span className="text-slate-600 dark:text-slate-300">
                          TỊCH · Chỗ ngồi
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-jp font-bold text-[#0F172A] dark:text-white">
                          出席 · しゅっせき
                        </span>
                        <span className="text-slate-600 dark:text-slate-300">
                          Tham dự, có mặt
                        </span>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center justify-between text-xs border-b border-slate-100 dark:border-[#263244] pb-1.5">
                        <span className="font-jp font-bold text-[#0F172A] dark:text-white">
                          駅 · えき
                        </span>
                        <span className="text-slate-600 dark:text-slate-300">Nhà ga</span>
                      </div>
                      <div className="flex items-center justify-between text-xs border-b border-slate-100 dark:border-[#263244] pb-1.5">
                        <span className="font-jp font-bold text-[#0F172A] dark:text-white">
                          予約 · よやく
                        </span>
                        <span className="text-slate-600 dark:text-slate-300">Đặt trước</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-jp font-bold text-[#0F172A] dark:text-white">
                          出席 · しゅっせき
                        </span>
                        <span className="text-slate-600 dark:text-slate-300">Tham dự</span>
                      </div>
                    </>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Card 2: Interactive Smart Reminders (row-span-2) */}
          <motion.div
            variants={cardVariants}
            className="md:row-span-2 rounded-3xl bg-white dark:bg-[#131C2E] border border-slate-200 dark:border-[#263244] p-6 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] dark:bg-[#064E3B] text-[#10B981] dark:text-[#6EE7B7] flex items-center justify-center mb-4">
                <BellRing className="w-5 h-5" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F172A] dark:text-white">
                Nhắc ôn thông minh đúng thời điểm
              </h3>
              <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Chạm vào từng mức bên dưới để xem trước cách MăngJP gửi lời nhắc ôn tập.
              </p>
            </div>

            <div className="rounded-2xl bg-[#F8FAFC] dark:bg-[#0B1120] border border-slate-200 dark:border-[#263244] p-3.5 flex flex-col gap-2.5">
              {SRS_STAGES.map((step, i) => {
                const selected = i === activeStage;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setActiveStage(i)}
                    className={`w-full text-left flex items-center justify-between gap-3 rounded-xl border px-3 py-2.5 transition-colors cursor-pointer ${
                      selected
                        ? "bg-white dark:bg-[#131C2E] border-[#E11D48] dark:border-[#F43F5E]"
                        : "bg-white/70 dark:bg-[#131C2E]/60 border-slate-200/70 dark:border-[#263244] hover:border-slate-300 dark:hover:border-slate-600"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${step.dot}`} />
                      <div>
                        <div className="text-xs font-bold text-[#0F172A] dark:text-white">
                          {step.label}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          {step.cycle}
                        </div>
                      </div>
                    </div>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-[#1E293B] text-slate-600 dark:text-slate-300">
                      {step.tag}
                    </span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeStage}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                className="rounded-2xl bg-[#0F172A] dark:bg-[#1E293B] border border-transparent dark:border-[#334155] text-white p-4"
              >
                <div className="flex items-start gap-3">
                  <img
                    src="/brand/mangjp-symbol-color-tile.svg"
                    alt=""
                    className="w-7 h-7 rounded-lg shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-bold flex items-center justify-between gap-2">
                      <span>MăngJP · Nhắc ôn tập</span>
                      <span className="text-[10px] text-slate-400 font-normal">
                        {SRS_STAGES[activeStage].tag}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-300 mt-1 leading-relaxed">
                      {SRS_STAGES[activeStage].toast}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Card 3: Interactive 5 Study Modes */}
          <motion.div
            variants={cardVariants}
            className="rounded-3xl bg-white dark:bg-[#131C2E] border border-slate-200 dark:border-[#263244] p-6 flex flex-col justify-between gap-4"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#FFF1F2] dark:bg-[#4C0519] text-[#E11D48] dark:text-[#FDA4AF] flex items-center justify-center mb-4">
                <Gamepad2 className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold tracking-tight text-[#0F172A] dark:text-white">
                5 chế độ luyện phản xạ
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed min-h-[42px]">
                {STUDY_MODES[activeMode].desc}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {STUDY_MODES.map((mode, idx) => (
                <button
                  key={mode.name}
                  type="button"
                  onClick={() => setActiveMode(idx)}
                  className={`text-xs font-semibold px-3 py-1.5 rounded-full border transition-colors cursor-pointer ${
                    idx === activeMode
                      ? "bg-[#E11D48] dark:bg-[#F43F5E] border-[#E11D48] dark:border-[#F43F5E] text-white"
                      : "bg-[#F8FAFC] dark:bg-[#1E293B] border-slate-200 dark:border-[#334155] text-slate-700 dark:text-slate-200 hover:border-[#FDA4AF]"
                  }`}
                >
                  {mode.name}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Card 4: Interactive Kanji Writing Grid */}
          <motion.div
            variants={cardVariants}
            className="rounded-3xl bg-white dark:bg-[#131C2E] border border-slate-200 dark:border-[#263244] p-6 flex flex-col justify-between gap-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-[#1E293B] text-[#0F172A] dark:text-white flex items-center justify-center mb-4">
                  <PenTool className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold tracking-tight text-[#0F172A] dark:text-white">
                  Luyện viết Kana &amp; Kanji
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {showRadicals
                    ? "Gồm: 广 (mái nhà) + 廿 (20) + 巾 (khăn vải)."
                    : "Bấm vào ô chữ 席 để xem tách bộ thủ bằng AI."}
                </p>
              </div>
              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={() => setShowRadicals((v) => !v)}
                aria-label="Tách bộ thủ chữ 席"
                className={`w-20 h-20 shrink-0 rounded-2xl border kanji-grid flex items-center justify-center transition-colors cursor-pointer ${
                  showRadicals
                    ? "border-[#E11D48] bg-[#FFF1F2] dark:bg-[#4C0519]/70"
                    : "border-[#FECDD3] dark:border-[#9F1239] bg-[#FFF1F2]/60 dark:bg-[#4C0519]/40"
                }`}
              >
                <span className="font-jp text-5xl font-bold text-[#0F172A]/85 dark:text-white">
                  {showRadicals ? "广" : "席"}
                </span>
              </motion.button>
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-[#1E293B] text-slate-700 dark:text-slate-200 font-semibold">
                  10 nét
                </span>
                <span>Hán Việt: TỊCH · N4</span>
              </div>
              <button
                type="button"
                onClick={() => setShowRadicals((v) => !v)}
                className="font-semibold text-[#E11D48] dark:text-[#FDA4AF] cursor-pointer"
              >
                {showRadicals ? "Xem cả chữ" : "Tách bộ"}
              </button>
            </div>
          </motion.div>

          {/* Card 5: All-in-one Study Workspace */}
          <motion.div
            variants={cardVariants}
            className="md:col-span-3 rounded-3xl bg-[#F2F5F9] dark:bg-[#111A2B] border border-slate-200 dark:border-[#263244] p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
          >
            <div>
              <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[#0F172A] dark:text-white">
                Đầy đủ trợ thủ học tập ngay bên cạnh bộ từ vựng
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                Không cần chuyển đổi qua lại giữa hàng chục ứng dụng rời rạc mỗi ngày.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full lg:w-auto">
              {[
                {
                  icon: BookOpenText,
                  title: "Từ điển & Giải bài tập AI",
                  desc: "Tra nhanh & giải đáp tức thì",
                },
                {
                  icon: CalendarClock,
                  title: "Lịch học & Ghi chú",
                  desc: "Sắp xếp bài học gọn gàng",
                },
                {
                  icon: Timer,
                  title: "Đồng hồ tập trung",
                  desc: "Giữ nhịp học hiệu quả mỗi ngày",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-3 rounded-2xl bg-white dark:bg-[#131C2E] border border-slate-200 dark:border-[#263244] px-4 py-3.5 hover:border-[#FDA4AF] dark:hover:border-[#F43F5E]/60 transition-colors"
                  >
                    <Icon className="w-4.5 h-4.5 text-[#E11D48] dark:text-[#F43F5E] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-[#0F172A] dark:text-white">
                        {item.title}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {item.desc}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
