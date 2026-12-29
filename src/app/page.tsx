import { DownloadBanner } from "@/components/DownloadBanner";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { HeroVideoBanner } from "@/components/HeroVideoBanner";
import { HomeOverviewCards } from "@/components/HomeOverviewCards";
import { Navbar } from "@/components/Navbar";
import { StatsStrip } from "@/components/StatsStrip";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] dark:bg-[#0B1120] text-[#0F172A] dark:text-[#F8FAFC]">
      <Navbar />
      <main className="flex-1">
        <HeroVideoBanner />
        <HeroSection />
        <StatsStrip />
        <HomeOverviewCards />
        <DownloadBanner />
      </main>
      <Footer />
    </div>
  );
}
