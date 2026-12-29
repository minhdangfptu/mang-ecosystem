import type { Metadata } from "next";
import { DownloadBanner } from "@/components/DownloadBanner";
import { Footer } from "@/components/Footer";
import { HowItWorks } from "@/components/HowItWorks";
import { InteractivePreview } from "@/components/InteractivePreview";
import { Navbar } from "@/components/Navbar";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Học thử tương tác — MăngJP",
  description:
    "Trải nghiệm trực tiếp 6 chế độ học thử của MăngJP ngay trên trình duyệt: Flashcard, Ghép thẻ, Tập viết chữ, AI chép bài học, AI tự tạo bộ thẻ và Trắc nghiệm.",
};

export default function TryItPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] dark:bg-[#0B1120] text-[#0F172A] dark:text-[#F8FAFC]">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          badge="Phòng học thử · 6 tính năng tương tác"
          title="Trải nghiệm MăngJP ngay trước khi tải về"
          description="Lật thẻ Kanji, ghép thẻ tốc độ, tập viết trực tiếp trên ô vuông, thử AI chép bài học, tự tạo bộ thẻ từ ghi chú thô và làm trắc nghiệm."
        />
        <InteractivePreview />
        <HowItWorks />
        <DownloadBanner />
      </main>
      <Footer />
    </div>
  );
}
