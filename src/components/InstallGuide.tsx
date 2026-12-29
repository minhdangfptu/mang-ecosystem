"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  ExternalLink,
  FolderDown,
  Info,
  MousePointerClick,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { RELEASE_PAGE_URL, WINDOWS_FILE_NAME } from "@/data/releases";

const EASE = [0.22, 1, 0.36, 1] as const;

const STEPS = [
  {
    id: 0,
    number: "01",
    icon: FolderDown,
    title: `Mở file ${WINDOWS_FILE_NAME}`,
    description:
      "Sau khi tải xong, mở thư mục Downloads và nhấn đúp vào file cài đặt. Nếu Windows hiện bảng xanh cảnh báo, đây là điều bình thường vì ứng dụng đang trong quá trình pre-release, chưa phát hành chính thức.",
  },
  {
    id: 1,
    number: "02",
    icon: Info,
    title: 'Nhấn vào dòng chữ "More info"',
    description:
      'Trên màn hình "Windows protected your PC", tìm và nhấn vào dòng chữ nhỏ "More info" (hoặc "Thông tin thêm") nằm ngay dưới đoạn giới thiệu.',
  },
  {
    id: 2,
    number: "03",
    icon: MousePointerClick,
    title: 'Chọn nút "Run anyway" để cài',
    description:
      'Nút "Run anyway" (hoặc "Vẫn chạy") sẽ hiện ra ở góc dưới. Nhấn vào đó để bắt đầu cài đặt MăngJP như bình thường — chỉ cần làm đúng 1 lần duy nhất.',
  },
];

export function InstallGuide() {
  const [activeStep, setActiveStep] = useState(1);

  return (
    <section
      id="huong-dan-cai-dat"
      className="py-16 sm:py-20 lg:py-24 bg-[#FAFAFA] dark:bg-[#0B1120] border-t border-slate-200/80 dark:border-[#263244]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, ease: EASE }}
          className="max-w-2xl mb-10 sm:mb-12"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-amber-50 dark:bg-[#451A03]/70 border border-amber-200 dark:border-amber-800 px-3.5 py-1.5 text-xs font-semibold text-amber-800 dark:text-amber-300 mb-4">
            <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
            <span>Hướng dẫn cài đặt trên Windows</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] dark:text-white leading-tight">
            Windows hiện cảnh báo xanh? Cài đặt an toàn trong 10 giây.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Vì <strong className="font-semibold text-[#0F172A] dark:text-white">MăngJP</strong>{" "}
            đang trong quá trình{" "}
            <strong className="font-semibold text-[#0F172A] dark:text-white">
              pre-release, chưa phát hành chính thức
            </strong>
            , Windows SmartScreen có thể hỏi xác nhận ở lần mở đầu tiên. Bạn chỉ cần thao
            tác theo 3 bước dưới đây:
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Interactive 3-step list */}
          <div className="lg:col-span-6 flex flex-col gap-3">
            {STEPS.map((step) => {
              const Icon = step.icon;
              const isActive = activeStep === step.id;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveStep(step.id)}
                  onMouseEnter={() => setActiveStep(step.id)}
                  className={`w-full text-left rounded-2xl sm:rounded-3xl border p-5 sm:p-6 transition-colors cursor-pointer flex items-start gap-4 ${
                    isActive
                      ? "bg-white dark:bg-[#131C2E] border-[#E11D48] dark:border-[#F43F5E]"
                      : "bg-white/75 dark:bg-[#131C2E]/60 border-slate-200 dark:border-[#263244] hover:border-slate-300 dark:hover:border-slate-600"
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                      isActive
                        ? "bg-[#E11D48] dark:bg-[#F43F5E] text-white"
                        : "bg-[#FFF1F2] dark:bg-[#4C0519] text-[#E11D48] dark:text-[#FDA4AF]"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm sm:text-base font-bold text-[#0F172A] dark:text-white">
                        {step.title}
                      </h3>
                      <span
                        className={`text-xs font-extrabold tabular-nums ${
                          isActive
                            ? "text-[#E11D48] dark:text-[#FDA4AF]"
                            : "text-slate-400"
                        }`}
                      >
                        {step.number}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Interactive Flat Windows SmartScreen Visual Mockup */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="rounded-3xl border border-[#1E3A8A]/40 bg-[#0078D7] text-white p-6 sm:p-8 min-h-[290px] flex flex-col justify-between overflow-hidden">
              <div>
                <div className="flex items-center justify-between gap-2 text-[11px] text-white/75 mb-4">
                  <span>Microsoft Defender SmartScreen</span>
                  <span className="px-2 py-0.5 rounded-full bg-white/15 font-semibold">
                    Minh họa Bước {STEPS[activeStep].number}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-[1.7rem] font-semibold tracking-tight leading-snug">
                  Windows protected your PC
                </h3>

                <p className="mt-3 text-xs sm:text-sm text-white/90 leading-relaxed">
                  Microsoft Defender SmartScreen prevented an unrecognized app from
                  starting. Running this app might put your PC at risk.
                </p>

                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => setActiveStep(2)}
                    className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold underline underline-offset-4 transition-all cursor-pointer rounded-lg px-2 py-1 -ml-2 ${
                      activeStep === 1
                        ? "bg-white/20 ring-2 ring-white text-white"
                        : "text-white/90 hover:text-white"
                    }`}
                  >
                    <span>More info</span>
                    {activeStep === 1 && (
                      <span className="no-underline text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-white text-[#0078D7]">
                        Bấm vào đây
                      </span>
                    )}
                  </button>
                </div>

                <AnimatePresence mode="wait">
                  {activeStep === 2 && (
                    <motion.div
                      key="app-info"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2, ease: EASE }}
                      className="mt-4 rounded-xl bg-white/12 border border-white/20 px-4 py-3 text-xs leading-relaxed"
                    >
                      <div>
                        <span className="text-white/75">App: </span>
                        <span className="font-semibold">{WINDOWS_FILE_NAME}</span>
                      </div>
                      <div>
                        <span className="text-white/75">Publisher: </span>
                        <span className="font-semibold">Unknown publisher</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2.5 mt-7">
                {activeStep === 2 && (
                  <motion.button
                    type="button"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    onClick={() => setActiveStep(0)}
                    className="px-4 py-2 text-xs sm:text-sm font-semibold bg-white/20 hover:bg-white/30 border border-white ring-2 ring-white/80 text-white rounded-sm cursor-pointer"
                  >
                    Run anyway
                  </motion.button>
                )}
                <button
                  type="button"
                  onClick={() => setActiveStep(activeStep === 0 ? 1 : activeStep)}
                  className="px-4 py-2 text-xs sm:text-sm font-semibold bg-transparent hover:bg-white/10 border border-white/70 text-white rounded-sm cursor-pointer"
                >
                  Don&apos;t run
                </button>
              </div>
            </div>

            {/* Trust / verification strip */}
            <div className="rounded-2xl bg-white dark:bg-[#131C2E] border border-slate-200 dark:border-[#263244] px-4 sm:px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                <ShieldCheck className="w-4.5 h-4.5 text-[#10B981] shrink-0 mt-0.5" />
                <span>
                  Luôn tải trực tiếp từ trang GitHub Release chính thức của MăngJP.
                </span>
              </div>
              <a
                href={RELEASE_PAGE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 shrink-0 text-xs font-bold text-[#E11D48] dark:text-[#FDA4AF] hover:underline"
              >
                <span>Kiểm tra trên GitHub</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 px-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
              <span>Chỉ cần bấm xác nhận 1 lần đầu tiên khi cài đặt.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
