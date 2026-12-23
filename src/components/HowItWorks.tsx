"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { BellRing, Camera, Sparkles } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

const STEPS = [
  {
    number: "01",
    icon: Camera,
    title: "Chụp ảnh hoặc dán bài học",
    description:
      "Thả ảnh chụp trang sách, slide Kanji hoặc dán danh sách từ vựng hàng ngày từ lớp học vào MăngJP.",
  },
  {
    number: "02",
    icon: Sparkles,
    title: "AI tự tách thẻ & giữ mẹo nhớ",
    description:
      "Trợ lý AI miễn phí tự phân loại từ vựng, ngữ pháp, Kanji đơn, câu ví dụ và giữ trọn bộ thủ kèm mẹo ghi nhớ.",
  },
  {
    number: "03",
    icon: BellRing,
    title: "Luyện tập & nhận nhắc ôn",
    description:
      "Chơi Flashcard, Trắc nghiệm, Ghép thẻ rồi để MăngJP tự nhắc bạn ôn đúng lúc trước khi quên.",
  },
];

export function HowItWorks() {
  const [active, setActive] = useState(0);

  return (
    <section id="lo-trinh" className="py-20 lg:py-28 bg-[#FAFAFA] dark:bg-[#0B1120]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, ease: EASE }}
          className="max-w-2xl mb-12 lg:mb-16"
        >
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E11D48] dark:text-[#F43F5E] mb-3">
            Quy trình 3 bước
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] dark:text-white">
            Bắt đầu buổi học tiếng Nhật chỉ trong 30 giây
          </h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: "some" }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } },
          }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
        >
          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            const isActive = active === idx;
            return (
              <motion.button
                key={step.number}
                type="button"
                onClick={() => setActive(idx)}
                onMouseEnter={() => setActive(idx)}
                whileTap={{ scale: 0.99 }}
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.5, ease: EASE },
                  },
                }}
                className={`relative text-left rounded-3xl bg-white dark:bg-[#131C2E] border p-7 transition-colors cursor-pointer ${
                  isActive
                    ? "border-[#E11D48] dark:border-[#F43F5E]"
                    : "border-slate-200 dark:border-[#263244] hover:border-slate-300 dark:hover:border-slate-600"
                }`}
              >
                <div className="flex items-center justify-between mb-6">
                  <div
                    className={`w-11 h-11 rounded-2xl flex items-center justify-center transition-colors ${
                      isActive
                        ? "bg-[#E11D48] dark:bg-[#F43F5E] text-white"
                        : "bg-[#FFF1F2] dark:bg-[#4C0519] text-[#E11D48] dark:text-[#FDA4AF]"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span
                    className={`text-4xl font-extrabold tracking-tighter select-none transition-colors ${
                      isActive
                        ? "text-[#FECDD3] dark:text-[#9F1239]"
                        : "text-slate-200 dark:text-slate-700"
                    }`}
                  >
                    {step.number}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#0F172A] dark:text-white mb-2.5">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {step.description}
                </p>
              </motion.button>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
