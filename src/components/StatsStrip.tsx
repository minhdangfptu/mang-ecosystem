"use client";

import { motion } from "framer-motion";

const STATS = [
  {
    value: "5 chế độ",
    label: "Học tập đa dạng & sinh động",
    sub: "Flashcard, Trắc nghiệm, Điền từ, Học kết hợp, Ghép thẻ",
  },
  {
    value: "1 → 14+ ngày",
    label: "Lịch nhắc ôn thông minh",
    sub: "Tự động phân loại từ quên & từ sắp quên",
  },
  {
    value: "2 nền tảng",
    label: "Windows & Android",
    sub: "Giao diện hiện đại, hỗ trợ Sáng / Tối",
  },
  {
    value: "0₫",
    label: "Tích hợp AI miễn phí",
    sub: "Kèm chế độ nhập nhanh không cần mạng",
  },
];

export function StatsStrip() {
  return (
    <section className="border-y border-slate-200/80 dark:border-[#263244] bg-white dark:bg-[#111A2B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: "some" }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } },
          }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6"
        >
          {STATS.map((item) => (
            <motion.div
              key={item.label}
              variants={{
                hidden: { opacity: 0, y: 16 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                },
              }}
              className="flex flex-col gap-1 lg:border-r lg:last:border-r-0 border-slate-200/80 dark:border-[#263244] lg:pr-6"
            >
              <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A] dark:text-white">
                {item.value}
              </span>
              <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                {item.label}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                {item.sub}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
