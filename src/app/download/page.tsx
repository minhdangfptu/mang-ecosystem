import type { Metadata } from "next";
import { CrossPlatformSection } from "@/components/CrossPlatformSection";
import { DownloadBanner } from "@/components/DownloadBanner";
import { Footer } from "@/components/Footer";
import { InstallGuide } from "@/components/InstallGuide";
import { Navbar } from "@/components/Navbar";
import { PageHeader } from "@/components/PageHeader";
import { RELEASE_VERSION } from "@/data/releases";

export const metadata: Metadata = {
  title: `Tải xuống ${RELEASE_VERSION} — MăngJP`,
  description:
    "Tải xuống MăngJP phiên bản mới nhất cho máy tính Windows, xem thông tin bản Android sắp ra mắt và hướng dẫn cài đặt chi tiết.",
};

export default function DownloadPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] dark:bg-[#0B1120] text-[#0F172A] dark:text-[#F8FAFC]">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          badge={`Phiên bản mới nhất · ${RELEASE_VERSION}`}
          title="Tải xuống & cài đặt MăngJP"
          description="Miễn phí, gọn nhẹ và không quảng cáo. Chọn nền tảng của bạn bên dưới hoặc xem nhanh hướng dẫn mở ứng dụng khi Windows SmartScreen hỏi xác nhận."
        />
        <CrossPlatformSection />
        <DownloadBanner />
        <InstallGuide />
      </main>
      <Footer />
    </div>
  );
}
