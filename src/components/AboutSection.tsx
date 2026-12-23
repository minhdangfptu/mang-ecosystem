"use client";

import { motion } from "framer-motion";
import { HeartHandshake, ShieldCheck, Sparkles, Users } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

const VALUES = [
  {
    icon: Sparkles,
    title: "AI miễn phí cho mọi người",
    description:
      "Chúng tôi tin công cụ học tập thông minh không nên là rào cản chi phí với học sinh, sinh viên.",
  },
  {
    icon: ShieldCheck,
    title: "Sạch sẽ & không quảng cáo",
    description:
      "Không banner chen ngang, không giật tít. Toàn bộ không gian dành trọn cho việc tập trung ghi nhớ.",
  },
  {
    icon: HeartHandshake,
    title: "Tối ưu cho người Việt học tiếng Nhật",
    description:
      "Từ âm Hán Việt, bộ thủ, mẹo nhớ chữ đến giao diện tiếng Việt tự nhiên — tất cả đều thiết kế sát thực tế.",
  },
];

export function AboutSection() {
  return (
    <section
      id="ve-chung-toi"
      className="py-16 sm:py-20 lg:py-28 bg-[#FAFAFA] dark:bg-[#0B1120]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Brand story */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.5, ease: EASE }}
            className="lg:col-span-5 flex flex-col gap-5"
          >
            <div className="inline-flex items-center gap-2 self-start rounded-full bg-white dark:bg-[#131C2E] border border-slate-200/80 dark:border-[#263244] px-3.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
              <Users className="w-3.5 h-3.5 text-[#E11D48] dark:text-[#F43F5E]" />
              <span>Về chúng tôi</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] dark:text-white leading-tight">
              Được tạo ra bởi những người cũng từng chật vật học tiếng Nhật mỗi ngày.
            </h2>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              <strong className="font-semibold text-[#0F172A] dark:text-white">
                MăngJP
              </strong>{" "}
              thuộc hệ sinh thái{" "}
              <strong className="font-semibold text-[#0F172A] dark:text-white">
                Măng Định Ecosystems
              </strong>{" "}
              — khởi nguồn từ mong muốn giản dị: giúp việc ghi chép, phân loại và
              ôn tập từ vựng tiếng Nhật bớt nhàm chán hơn, để ai cũng có thể duy trì
              thói quen học bền bỉ mà không phải trả phí đắt đỏ.
            </p>

            <div className="flex items-center gap-3 pt-1">
              <img
                src="/brand/mangjp-symbol-color-tile.svg"
                alt="Ấn triện MăngJP"
                className="w-10 h-10 rounded-xl shrink-0"
              />
              <div className="leading-snug">
                <div className="text-sm font-bold text-[#0F172A] dark:text-white">
                  Măng Định Ecosystems
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Tinh thần búp măng vươn lên — nhỏ gọn, thực tế &amp; cải tiến liên tục
                </div>
              </div>
            </div>
          </motion.div>

          {/* 3 core values */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: "some" }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.08 } },
            }}
            className="lg:col-span-7 flex flex-col gap-4"
          >
            {VALUES.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  variants={{
                    hidden: { opacity: 0, y: 18 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.45, ease: EASE },
                    },
                  }}
                  className="rounded-2xl sm:rounded-3xl bg-white dark:bg-[#131C2E] border border-slate-200 dark:border-[#263244] p-5 sm:p-6 flex items-start gap-4 hover:border-[#FDA4AF] dark:hover:border-[#F43F5E]/60 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#FFF1F2] dark:bg-[#4C0519] text-[#E11D48] dark:text-[#FDA4AF] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base sm:text-lg font-bold text-[#0F172A] dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
