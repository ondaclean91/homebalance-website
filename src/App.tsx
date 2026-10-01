import React, { useState, useEffect } from "react";
import { PageId, ReviewItem, InquiryItem } from "./types";
import { INITIAL_REVIEWS } from "./data/reviews";
import { Header } from "./components/common/Header";
import { Footer } from "./components/common/Footer";
import { MobileFloatingCall } from "./components/common/MobileFloatingCall";

// Pages
import { HomePage } from "./pages/HomePage";
import { BrandPage } from "./pages/BrandPage";
import { CleaningPage } from "./pages/CleaningPage";
import { GroutPage } from "./pages/GroutPage";
import { ElasticCoatPage } from "./pages/ElasticCoatPage";
import { ReviewsPage } from "./pages/ReviewsPage";
import { FaqPage } from "./pages/FaqPage";

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>("home");
  const [cleaningSubId, setCleaningSubId] = useState<string | undefined>(undefined);
  
  const [reviews, setReviews] = useState<ReviewItem[]>(() => {
    try {
      const saved = localStorage.getItem("homebalance_reviews");
      return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
    } catch (_) {
      return INITIAL_REVIEWS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("homebalance_reviews", JSON.stringify(reviews));
    } catch (_) {}
  }, [reviews]);

  const handleAddInquiry = (newInquiry: InquiryItem) => {
    // Form data is not stored or transmitted anywhere per user request
  };

  // Selected review for modal inspection across any page
  const [selectedReview, setSelectedReview] = useState<ReviewItem | null>(null);

  const handleNavigate = (page: PageId, subId?: string) => {
    setCurrentPage(page);
    if (page === "cleaning" && subId) {
      setCleaningSubId(subId);
    } else {
      setCleaningSubId(undefined);
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const handleSelectReview = (review: ReviewItem | null) => {
    setSelectedReview(review);
    if (review && currentPage !== "reviews") {
      setCurrentPage("reviews");
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-[#1b589f] selection:text-white font-sans antialiased">
      {/* Persistent Global Header */}
      <Header currentPage={currentPage} onNavigate={handleNavigate} />

      {/* Main Page Routing Switch */}
      <div className="flex-1 w-full">
        {currentPage === "home" && (
          <HomePage
            onNavigate={handleNavigate}
            onSelectReview={handleSelectReview}
          />
        )}
        {currentPage === "brand" && <BrandPage onNavigate={handleNavigate} />}
        {currentPage === "cleaning" && (
          <CleaningPage
            initialSubId={cleaningSubId}
            onNavigate={handleNavigate}
            onSelectReview={handleSelectReview}
            onAddInquiry={handleAddInquiry}
          />
        )}
        {currentPage === "grout" && (
          <GroutPage
            onNavigate={handleNavigate}
            onSelectReview={handleSelectReview}
          />
        )}
        {currentPage === "elastic-coat" && (
          <ElasticCoatPage
            onNavigate={handleNavigate}
            onSelectReview={handleSelectReview}
          />
        )}
        {currentPage === "reviews" && (
          <ReviewsPage
            reviews={reviews}
            selectedReview={selectedReview}
            onSelectReview={setSelectedReview}
          />
        )}
        {currentPage === "faq" && <FaqPage />}
      </div>

      {/* Persistent Corporate Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Mobile Sticky Floating Call Bar (Always visible on mobile/tablet) */}
      <MobileFloatingCall />
    </div>
  );
}
