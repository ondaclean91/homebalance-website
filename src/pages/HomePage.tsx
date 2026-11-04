import React from "react";
import { HeroSection } from "../components/home/HeroSection";
import { CustomBanner } from "../components/home/CustomBanner";
import { VideoShowcaseSection } from "../components/home/VideoShowcaseSection";
import { OurServicesSection } from "../components/home/OurServicesSection";
import { StatsSection } from "../components/home/StatsSection";
import { ProcessSection } from "../components/home/ProcessSection";
import { HomeReviewSection } from "../components/home/HomeReviewSection";
import { BrandMessageSection } from "../components/home/BrandMessageSection";
import { FinalCtaSection } from "../components/home/FinalCtaSection";
import { PageId, ReviewItem } from "../types";

interface HomePageProps {
  onNavigate: (page: PageId, subId?: string) => void;
  onSelectReview: (review: ReviewItem) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onSelectReview,
}) => {
  return (
    <main id="home-page-content" className="w-full">
      <HeroSection />
      <CustomBanner onNavigate={onNavigate} />
      <OurServicesSection onNavigate={onNavigate} />
      <VideoShowcaseSection />
      <StatsSection />
      <ProcessSection />
      <HomeReviewSection onNavigate={onNavigate} onSelectReview={onSelectReview} />
      <BrandMessageSection />
      <FinalCtaSection />
    </main>
  );
};
