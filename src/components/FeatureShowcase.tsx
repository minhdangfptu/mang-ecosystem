"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeftRight,
  BarChart3,
  BookOpenText,
  CalendarClock,
  FileText,
  ImagePlus,
  Languages,
  Sparkles,
  Timer,
} from "lucide-react";

type CategoryId = "all" | "ai" | "tools";

interface ShowcaseItem {
  id: string;
  category: Exclude<CategoryId, "all">;
  icon: typeof Sparkles;
  title: string;
  description: string;
  tag: string;
}

const EASE = [0.22, 1, 0.36, 1] as const;

const CATEGORIES: Array<{ id: CategoryId; label: string }> = [
  { id: "all", label: "Tất cả" },
  { id: "ai", label: "AI miễn phí" },
  { id: "tools", label: "Công cụ & Tiện ích" },
];

// Complementary features only (no duplicating the 4 core Bento cards above)
const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: "kanji-analysis",
    category: "ai",
    icon: Languages,
    title: "Phân tích Kanji chuyên sâu",
    description: "Tra âm Hán Việt, On/Kun, bộ thủ, số nét, cấp độ JLPT và mẹo nhớ.",
    tag: "AI miễn phí",
  },
  {
    id: "exercise-solver",
    category: "ai",
    icon: Sparkles,
    title: "Giải bài tập từ ảnh & chữ",
    description: "Nhận lời giải từng bước kèm giải thích ngữ pháp bằng tiếng Việt.",
    tag: "AI miễn phí",
  },
  {
    id: "lesson-notes",
    category: "ai",
    icon: FileText,
    title: "Ghi chú bài học thông minh",
    description: "Trích nội dung từ ảnh chụp vở/bảng và lưu ngay cạnh bộ từ vựng.",
    tag: "AI miễn phí",
  },
  {
    id: "dictionary",
    category: "tools",
    icon: BookOpenText,
    title: "Từ điển & tìm không dấu",
    description: "Tra nhanh Nhật–Việt, hỗ trợ gõ không dấu (vd: \"cho ngoi\" → Chỗ ngồi).",
    tag: "Tiện ích",
  },
  {
    id: "word-image",
    category: "tools",
    icon: ImagePlus,
    title: "Hình ảnh minh họa thẻ từ",
    description: "Gắn ảnh trực quan vào từng từ giúp liên tưởng nhanh và nhớ lâu hơn.",
    tag: "Tiện ích",
  },
  {
    id: "analytics",
    category: "tools",
    icon: BarChart3,
    title: "Thống kê tiến độ học tập",
    description: "Theo dõi số từ đã thuộc, từ sắp quên và chuỗi ngày học liên tiếp.",
    tag: "Tiện ích",
  },
  {
    id: "calendar",
    category: "tools",
    icon: CalendarClock,
    title: "Lịch học Google Calendar",
    description: "Sắp xếp buổi học và đồng bộ lịch nhắc trực tiếp vào lịch cá nhân.",
    tag: "Tiện ích",
  },
  {
    id: "portability",
    category: "tools",
    icon: ArrowLeftRight,
    title: "Nhập/xuất & tách offline",
    description: "Tự lọc từ trùng lặp, chia sẻ bộ thẻ và nhập nhanh khi không có mạng.",
    tag: "Tiện ích",
  },
  {
    id: "focus-timer",
    category: "tools",
    icon: Timer,
    title: "Đồng hồ tập trung",
    description: "Chia phiên học hợp lý ngay trong app, kèm giao diện Sáng / Tối dịu mắt.",
    tag: "Tiện ích",
  },
];

const BADGE_STYLE: Record<Exclude<CategoryId, "all">, string> = {
  ai: "bg-[#ECFDF5] dark:bg-[#064E3B]/80 text-[#065F46] dark:text-[#6EE7B7]",
  tools: "bg-slate-100 dark:bg-[#1E293B] text-slate-600 dark:text-slate-300",
};

export function FeatureShowcase() {
  const [category, setCategory] = useState<CategoryId>("all");

  const filtered =
    category === "all"
      ? SHOWCASE_ITEMS
      : SHOWCASE_ITEMS.filter((item) => item.category === category);

  return (
    <section
      id="tat-ca-tinh-nang"
      className="py-16 sm:py-20 bg-white dark:bg-[#111A2B] border-t border-slate-200/80 dark:border-[#263244]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-9">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, ease: EASE }}
            className="max-w-xl"
          >
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E11D48] dark:text-[#F43F5E] mb-2.5">
              Các công cụ đi kèm
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A] dark:text-white">
              Thêm nhiều tiện ích hỗ trợ mỗi ngày
            </h2>
          </motion.div>

          <div
            role="tablist"
            aria-label="Lọc tiện ích MăngJP"
            className="inline-flex flex-wrap gap-1 p-1 rounded-2xl bg-[#F2F5F9] dark:bg-[#0B1120] border border-slate-200 dark:border-[#263244] self-start"
          >
            {CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat.id)}
                  className={`relative px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? "text-[#0F172A] dark:text-white"
                      : "text-slate-600 dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="showcase-filter-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-xl bg-white dark:bg-[#131C2E] border border-slate-200 dark:border-[#263244]"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.22, ease: EASE }}
                  className="rounded-2xl bg-[#FAFAFA] dark:bg-[#0B1120] border border-slate-200 dark:border-[#263244] p-5 flex items-start gap-4"
                >
                  <div className="w-9 h-9 rounded-xl bg-white dark:bg-[#131C2E] border border-slate-200 dark:border-[#263244] text-[#E11D48] dark:text-[#FDA4AF] flex items-center justify-center shrink-0">
                    <Icon className="w-4.5 h-4.5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-[#0F172A] dark:text-white">
                        {item.title}
                      </h3>
                      <span
                        className={`shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full ${BADGE_STYLE[item.category]}`}
                      >
                        {item.tag}
                      </span>
                    </div>
                    <p className="mt-1 text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
