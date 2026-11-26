import React from "react";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { Header } from "./components/common/Header";
import { Footer } from "./components/common/Footer";
import { MobileFloatingCall } from "./components/common/MobileFloatingCall";
import { FloatingQuoteButton } from "./components/common/FloatingQuoteButton";
import { HeroSection } from "./components/home/HeroSection";
import { CustomBanner } from "./components/home/CustomBanner";
import { OurServicesSection } from "./components/home/OurServicesSection";
import { VideoShowcaseSection } from "./components/home/VideoShowcaseSection";
import { StatsSection } from "./components/home/StatsSection";
import { ProcessSection } from "./components/home/ProcessSection";
import { HomeReviewSection } from "./components/home/HomeReviewSection";
import { BrandMessageSection } from "./components/home/BrandMessageSection";
import { FinalCtaSection } from "./components/home/FinalCtaSection";
import { BrandIntroSection } from "./components/home/BrandIntroSection";
import { WhySection } from "./components/home/WhySection";
import { HomeFaqSection } from "./components/home/HomeFaqSection";

// Static Prerender Shell Component for Naver & Search Engine Bots
export const PrerenderShell: React.FC = () => {
  const dummyNavigate = () => {};
  const dummySelectReview = () => {};

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 font-sans antialiased">
      <Header currentPage="home" onNavigate={dummyNavigate} />
      
      <main id="home-page-content" className="w-full">
        <HeroSection />
        <CustomBanner onNavigate={dummyNavigate} />
        <OurServicesSection onNavigate={dummyNavigate} />
        <BrandIntroSection onNavigate={dummyNavigate} />
        <WhySection />
        <VideoShowcaseSection title="홈밸런스 대표의 서비스 기준" />
        <StatsSection />
        <ProcessSection />
        <HomeReviewSection onNavigate={dummyNavigate} onSelectReview={dummySelectReview} />
        <HomeFaqSection onNavigate={dummyNavigate} />
        <BrandMessageSection />
        <FinalCtaSection />
      </main>

      <Footer onNavigate={dummyNavigate} />
      <FloatingQuoteButton />
      <MobileFloatingCall />
    </div>
  );
};
