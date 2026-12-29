import { AboutSection } from "@/components/AboutSection";
import { CrossPlatformSection } from "@/components/CrossPlatformSection";
import { DownloadBanner } from "@/components/DownloadBanner";
import { FeaturesBento } from "@/components/FeaturesBento";
import { FeatureShowcase } from "@/components/FeatureShowcase";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { HeroVideoBanner } from "@/components/HeroVideoBanner";
import { HowItWorks } from "@/components/HowItWorks";
import { InstallGuide } from "@/components/InstallGuide";
import { InteractivePreview } from "@/components/InteractivePreview";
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
        <FeaturesBento />
        <FeatureShowcase />
        <InteractivePreview />
        <HowItWorks />
        <CrossPlatformSection />
        <AboutSection />
        <DownloadBanner />
        <InstallGuide />
      </main>
      <Footer />
    </div>
  );
}
