import React, { useState, useEffect } from "react";
import { Routes, Route, useNavigate, useLocation } from "react-router-dom";
import { PageId, ReviewItem, InquiryItem } from "./types";
import { INITIAL_REVIEWS } from "./data/reviews";
import { Header } from "./components/common/Header";
import { Footer } from "./components/common/Footer";
import { MobileFloatingCall } from "./components/common/MobileFloatingCall";
import { FloatingQuoteButton } from "./components/common/FloatingQuoteButton";
import { CustomBanner } from "./components/home/CustomBanner";

// Pages
import { HomePage } from "./pages/HomePage";
import { BrandPage } from "./pages/BrandPage";
import { CleaningPage } from "./pages/CleaningPage";
import { GroutPage } from "./pages/GroutPage";
import { ElasticCoatPage } from "./pages/ElasticCoatPage";
import { ReviewsPage } from "./pages/ReviewsPage";
import { FaqPage } from "./pages/FaqPage";


declare global {
  interface Window {
    gtag: (type: string, id: string, config?: any) => void;
  }
}

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (window.gtag) {
      window.gtag('config', 'G-CHDW4DBMK5', {
        page_path: location.pathname
      });
    }
  }, [location]);

  const currentPage = (location.pathname.substring(1) || "home") as PageId;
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
    if (page === "cleaning" && subId) {
      setCleaningSubId(subId);
      navigate(`/cleaning?sub=${subId}`);
    } else {
      setCleaningSubId(undefined);
      navigate(`/${page}`);
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const handleSelectReview = (review: ReviewItem | null) => {
    setSelectedReview(review);
    if (review && currentPage !== "reviews") {
      navigate("/reviews");
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-[#1b589f] selection:text-white font-sans antialiased">
      {/* Persistent Global Header */}
      <Header currentPage={currentPage} onNavigate={handleNavigate} />

      {/* Main Page Routing Switch */}
      <div className="flex-1 w-full">
        <Routes>
          <Route path="/" element={<HomePage onNavigate={handleNavigate} onSelectReview={handleSelectReview} />} />
          <Route path="/home" element={<HomePage onNavigate={handleNavigate} onSelectReview={handleSelectReview} />} />
          <Route path="/brand" element={<BrandPage onNavigate={handleNavigate} />} />
          <Route path="/cleaning" element={<CleaningPage initialSubId={cleaningSubId} onNavigate={handleNavigate} onSelectReview={handleSelectReview} onAddInquiry={handleAddInquiry} />} />
          <Route path="/grout" element={<GroutPage onNavigate={handleNavigate} onSelectReview={handleSelectReview} />} />
          <Route path="/elastic-coat" element={<ElasticCoatPage onNavigate={handleNavigate} onSelectReview={handleSelectReview} />} />
          <Route path="/reviews" element={<ReviewsPage reviews={reviews} selectedReview={selectedReview} onSelectReview={setSelectedReview} />} />
          <Route path="/faq" element={<FaqPage />} />
        </Routes>
      </div>

      {/* Persistent Global Floating Custom Banner */}
      <CustomBanner onNavigate={handleNavigate} />

      {/* Persistent Corporate Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Scroll-triggered Floating Quote Button */}
      <FloatingQuoteButton />

      {/* Mobile Sticky Floating Call Bar (Always visible on mobile/tablet) */}
      <MobileFloatingCall />
    </div>
  );
}
