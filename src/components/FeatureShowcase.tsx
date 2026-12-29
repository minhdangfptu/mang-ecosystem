"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeftRight,
  BarChart3,
  BellRing,
  BookOpenText,
  CalendarClock,
  FileText,
  Gamepad2,
  ImagePlus,
  Languages,
  PenTool,
  ScanText,
  Sparkles,
  Timer,
} from "lucide-react";

type CategoryId = "all" | "study" | "ai" | "tools";

interface ShowcaseItem {
  id: string;
  category: Exclude<CategoryId, "all">;
  icon: typeof Gamepad2;
  title: string;
  description: string;
  tag: string;
}

const EASE = [0.22, 1, 0.36, 1] as const;

const CATEGORIES: Array<{ id: CategoryId; label: string }> = [
  { id: "all", label: "Tất cả (12)" },
  { id: "study", label: "Học tập" },
  { id: "ai", label: "AI miễn phí" },
  { id: "tools", label: "Tiện ích" },
];

const SHOWCASE_ITEMS: ShowcaseItem[] = [
  // Học tập
  {
    id: "arena",
    category: "study",
    icon: Gamepad2,
    title: "Đấu trường 5 chế độ học",
    description:
      "Flashcard lật thẻ có phát âm, Trắc nghiệm 4 đáp án, Điền từ, Học kết hợp và Game ghép thẻ tốc độ kèm bảng kỷ lục.",
    tag: "Học tập",
  },
  {
    id: "reminder",
    category: "study",
    icon: BellRing,
    title: "Nhắc ôn thông minh chạy nền",
    description:
      "Tự phân loại từ chưa nhớ (ôn lại sau 10 phút) và từ đã nhớ (giãn chu kỳ 1 → 3 → 7 → 14+ ngày) kèm thông báo đúng lúc.",
    tag: "Học tập",
  },
  {
    id: "writing",
    category: "study",
    icon: PenTool,
    title: "Luyện viết Kana & Kanji",
    description:
      "Tập viết trực tiếp trên ô vuông chuẩn Nhật, giúp nhớ kỹ nét chữ và cách viết của Hiragana, Katakana lẫn Hán tự.",
    tag: "Học tập",
  },
  {
    id: "analytics",
    category: "study",
    icon: BarChart3,
    title: "Thống kê tiến độ & chuỗi học",
    description:
      "Theo dõi trực quan số từ đã thuộc, số từ cần ôn lại và chuỗi ngày học liên tiếp ngay trên màn hình tổng quan.",
    tag: "Học tập",
  },

  // AI miễn phí
  {
    id: "ai-import",
    category: "ai",
    icon: ScanText,
    title: "Quét ảnh & tách bài học bằng AI",
    description:
      "Dán ảnh chụp sách, slide Kanji hoặc ghi chú thô — AI tự tách từ vựng, ngữ pháp, ví dụ và giữ nguyên bộ thủ, mẹo nhớ.",
    tag: "AI miễn phí",
  },
  {
    id: "kanji-analysis",
    category: "ai",
    icon: Languages,
    title: "Phân tích Kanji chuyên sâu",
    description:
      "Xem nhanh âm Hán Việt, âm On/Kun, bộ thủ cấu thành, số nét, cấp độ JLPT và câu chuyện ghi nhớ dễ thuộc.",
    tag: "AI miễn phí",
  },
  {
    id: "exercise-solver",
    category: "ai",
    icon: Sparkles,
    title: "Giải bài tập tiếng Nhật bằng AI",
    description:
      "Chụp ảnh đề bài hoặc dán câu hỏi để nhận lời giải từng bước kèm giải thích ngữ pháp rõ ràng bằng tiếng Việt.",
    tag: "AI miễn phí",
  },
  {
    id: "lesson-notes",
    category: "ai",
    icon: FileText,
    title: "Ghi chú bài học thông minh",
    description:
      "Lưu ghi chú lớp học ngay cạnh bộ từ vựng, hỗ trợ trích xuất nhanh nội dung từ ảnh chụp vở hoặc bảng.",
    tag: "AI miễn phí",
  },

  // Tiện ích
  {
    id: "dictionary",
    category: "tools",
    icon: BookOpenText,
    title: "Từ điển & tìm kiếm không dấu",
    description:
      "Tra nhanh nghĩa Nhật–Việt, hỗ trợ gõ tiếng Việt không dấu (vd: \"cho ngoi\" → Chỗ ngồi) cực tiện.",
    tag: "Tiện ích",
  },
  {
    id: "word-image",
    category: "tools",
    icon: ImagePlus,
    title: "Hình ảnh minh họa cho thẻ từ",
    description:
      "Gắn hình ảnh trực quan vào từ vựng giúp não bộ liên tưởng nhanh hơn và ghi nhớ lâu hơn.",
    tag: "Tiện ích",
  },
  {
    id: "calendar",
    category: "tools",
    icon: CalendarClock,
    title: "Lịch học đồng bộ Google Calendar",
    description:
      "Lên lịch ôn tập hàng ngày và đồng bộ thẳng sang lịch cá nhân để không bao giờ bỏ lỡ buổi học.",
    tag: "Tiện ích",
  },
  {
    id: "portability",
    category: "tools",
    icon: ArrowLeftRight,
    title: "Nhập/xuất, lọc trùng & tách offline",
    description:
      "Tự phát hiện từ vựng trùng lặp, dễ dàng chia sẻ bộ thẻ, tách nhanh không cần mạng và tích hợp sẵn đồng hồ tập trung.",
    tag: "Tiện ích",
  },
];

const BADGE_STYLE: Record<Exclude<CategoryId, "all">, string> = {
  study: "bg-[#FFF1F2] dark:bg-[#4C0519]/80 text-[#BE123C] dark:text-[#FDA4AF]",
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
      className="py-16 sm:py-20 lg:py-28 bg-white dark:bg-[#111A2B] border-t border-slate-200/80 dark:border-[#263244]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.5, ease: EASE }}
            className="max-w-2xl"
          >
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E11D48] dark:text-[#F43F5E] mb-3">
              Danh mục tính năng hiện có
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] dark:text-white leading-tight">
              Tất cả những gì MăngJP đang có sẵn cho bạn hôm nay
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Không chỉ là ứng dụng flashcard — MăngJP tích hợp trọn bộ công cụ học,
              tra cứu, luyện viết và nhắc ôn trong một không gian gọn nhẹ.
            </p>
          </motion.div>

          {/* Filter Tabs with smooth layoutId sliding pill */}
          <div
            role="tablist"
            aria-label="Lọc tính năng MăngJP"
            className="inline-flex flex-wrap gap-1 p-1.5 rounded-2xl bg-[#F2F5F9] dark:bg-[#0B1120] border border-slate-200 dark:border-[#263244] self-start lg:self-end"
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
                  className={`relative px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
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

        {/* Crisp flat responsive grid (zero drop shadows) */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, y: 14, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.24, ease: EASE }}
                  className="group rounded-2xl sm:rounded-3xl bg-[#FAFAFA] dark:bg-[#0B1120] border border-slate-200 dark:border-[#263244] hover:border-[#FDA4AF] dark:hover:border-[#F43F5E]/60 p-5 sm:p-6 flex flex-col gap-4 transition-colors"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white dark:bg-[#131C2E] border border-slate-200 dark:border-[#263244] text-[#E11D48] dark:text-[#FDA4AF] flex items-center justify-center shrink-0 group-hover:bg-[#E11D48] group-hover:border-[#E11D48] group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span
                      className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${BADGE_STYLE[item.category]}`}
                    >
                      {item.tag}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base sm:text-lg font-bold tracking-tight text-[#0F172A] dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Compact highlight strip mentioning built-in extras */}
        <div className="mt-6 rounded-2xl bg-[#F2F5F9] dark:bg-[#0B1120] border border-slate-200 dark:border-[#263244] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
          <div className="flex items-center gap-2.5">
            <Timer className="w-4.5 h-4.5 text-[#E11D48] dark:text-[#F43F5E] shrink-0" />
            <span>
              Kèm sẵn <strong className="text-[#0F172A] dark:text-white">đồng hồ tập trung</strong>,{" "}
              <strong className="text-[#0F172A] dark:text-white">hướng dẫn sử dụng trực tiếp trong app</strong> và{" "}
              <strong className="text-[#0F172A] dark:text-white">giao diện Sáng / Tối</strong>.
            </span>
          </div>
          <span className="text-xs font-semibold text-[#065F46] dark:text-[#6EE7B7] shrink-0">
            Cập nhật liên tục miễn phí
          </span>
        </div>
      </div>
    </section>
  );
}
