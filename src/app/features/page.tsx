import type { Metadata } from "next";
import { DownloadBanner } from "@/components/DownloadBanner";
import { FeaturesBento } from "@/components/FeaturesBento";
import { FeatureShowcase } from "@/components/FeatureShowcase";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Tính năng & Chức năng — MăngJP",
  description:
    "Khám phá các tính năng cốt lõi và công cụ học tiếng Nhật trên MăngJP: quét ảnh AI giữ mẹo nhớ, 5 chế độ luyện tập, nhắc ôn thông minh, luyện viết Kanji, từ điển & lịch học.",
};

export default function FeaturesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] dark:bg-[#0B1120] text-[#0F172A] dark:text-[#F8FAFC]">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          badge="Tính năng"
          title="Gọn gàng, đúng thứ bạn cần để học tiếng Nhật mỗi ngày"
          description="4 tính năng cốt lõi bên dưới kèm các công cụ hỗ trợ học tập đi kèm — không nhồi nhét, dễ tìm và dễ dùng."
        />
        <FeaturesBento />
        <FeatureShowcase />
        <DownloadBanner />
      </main>
      <Footer />
    </div>
  );
}
