import type { Metadata } from "next";
import { Milestone } from "lucide-react";
import { AboutSection } from "@/components/AboutSection";
import { DownloadBanner } from "@/components/DownloadBanner";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PageHeader } from "@/components/PageHeader";
import { RELEASE_VERSION } from "@/data/releases";

export const metadata: Metadata = {
  title: "Về chúng tôi — MăngJP",
  description:
    "Tìm hiểu câu chuyện hình thành MăngJP thuộc Măng Định Ecosystems, giá trị cốt lõi và hành trình phát triển.",
};

const MILESTONES = [
  {
    step: "Khởi nguồn",
    title: "Ý tưởng từ việc ghi chép từ vựng mỗi tối",
    detail:
      "Muốn rút ngắn thời gian chép tay slide Kanji vào bảng tính để dành thời gian cho việc luyện nhớ và phát âm.",
  },
  {
    step: "Mở rộng",
    title: "Tích hợp AI miễn phí & 5 chế độ học",
    detail:
      "Kết hợp quét ảnh tách từ vựng kèm bộ thủ, mẹo nhớ với Flashcard, Trắc nghiệm, Điền từ, Học kết hợp và Ghép thẻ.",
  },
  {
    step: `Hiện tại · ${RELEASE_VERSION}`,
    title: "Giai đoạn pre-release trên Windows",
    detail:
      "Bổ sung luyện viết Kana/Kanji, phân tích Hán tự, giải bài tập, từ điển, lịch học và liên tục hoàn thiện bản di động Android.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] dark:bg-[#0B1120] text-[#0F172A] dark:text-[#F8FAFC]">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          badge="Về chúng tôi · About Us"
          title="Nhỏ gọn, thực tế và làm ra vì người học tiếng Nhật tại Việt Nam"
          description="MăngJP thuộc hệ sinh thái Măng Định Ecosystems — được xây dựng từ chính nhu cầu tự học tiếng Nhật hàng ngày, với tinh thần đơn giản hóa mọi bước ôn tập."
        />

        <AboutSection />

        {/* Milestones */}
        <section className="py-16 sm:py-20 bg-white dark:bg-[#111A2B] border-t border-slate-200/80 dark:border-[#263244]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-4">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#E11D48] dark:text-[#F43F5E] mb-3">
                  <Milestone className="w-4 h-4" />
                  <span>Hành trình</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A] dark:text-white">
                  Từ một ý tưởng nhỏ đến công cụ học tập mỗi ngày
                </h2>
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  MăngJP vẫn đang được nâng cấp đều đặn qua từng bản pre-release dựa
                  trên phản hồi thực tế.
                </p>
              </div>

              <div className="lg:col-span-8 flex flex-col gap-4">
                {MILESTONES.map((m) => (
                  <div
                    key={m.step}
                    className="rounded-2xl sm:rounded-3xl bg-[#FAFAFA] dark:bg-[#0B1120] border border-slate-200 dark:border-[#263244] p-5 sm:p-6"
                  >
                    <span className="inline-flex text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#FFF1F2] dark:bg-[#4C0519] text-[#BE123C] dark:text-[#FDA4AF] mb-2.5">
                      {m.step}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-[#0F172A] dark:text-white">
                      {m.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {m.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <DownloadBanner />
      </main>
      <Footer />
    </div>
  );
}
