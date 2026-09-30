import React, { useState } from "react";
import { motion } from "framer-motion";
import { ImagePlaceholder } from "../components/common/ImagePlaceholder";
import { ReviewItem } from "../types";
import { Star, X, Calendar, MapPin, Home, CheckCircle2, ChevronRight, Phone } from "lucide-react";
import { PhoneCtaButton } from "../components/common/PhoneCtaButton";

interface ReviewsPageProps {
  reviews: ReviewItem[];
  selectedReview: ReviewItem | null;
  onSelectReview: (review: ReviewItem | null) => void;
}

export const ReviewsPage: React.FC<ReviewsPageProps> = ({
  reviews,
  selectedReview,
  onSelectReview,
}) => {
  const [filterCategory, setFilterCategory] = useState<string>("all");

  const categories = [
    { id: "all", label: "전체" },
    { id: "입주청소", label: "입주청소" },
    { id: "이사청소", label: "이사청소" },
    { id: "거주청소", label: "거주청소" },
    { id: "줄눈시공", label: "줄눈" },
    { id: "탄성코트", label: "탄성코트" },
  ];

  const filteredReviews = reviews
    .filter((r) => r.isVisible)
    .filter((r) => {
      if (filterCategory === "all") return true;
      return r.serviceType === filterCategory;
    });

  return (
    <main id="reviews-page-content" className="w-full bg-white text-slate-900">
      {/* Top Header - Seamless with #1b589f header */}
      <section className="pt-32 pb-16 bg-[#1b589f] text-white border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-4">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.18]">
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              >
                실제 고객이 경험한 홈밸런스
              </motion.div>
            </h1>
            <p className="text-sm sm:text-base text-blue-100 font-normal leading-relaxed">
              시공을 직접 경험하신 입주민들의 진솔한 평가와 실제 시공 사례를 확인해 보세요.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="border-b border-sky-200/80 bg-white/95 sticky top-16 z-20 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {categories.map((c) => {
              const count =
                c.id === "all"
                  ? reviews.filter((r) => r.isVisible).length
                  : reviews.filter((r) => r.isVisible && r.serviceType === c.id).length;
              return (
                <button
                  key={c.id}
                  onClick={() => setFilterCategory(c.id)}
                  className={`px-4 py-2 rounded-sm text-xs font-medium whitespace-nowrap transition-colors cursor-pointer flex items-center gap-1.5 ${
                    filterCategory === c.id
                      ? "bg-[#1b589f] text-white font-bold shadow-xs"
                      : "bg-sky-50/70 border border-sky-200/70 text-slate-700 hover:bg-sky-100"
                  }`}
                >
                  <span>{c.label}</span>
                  <span
                    className={`text-[11px] font-mono px-1.5 py-0.2 rounded-full ${
                      filterCategory === c.id
                        ? "bg-white/20 text-white"
                        : "bg-sky-200/60 text-slate-600"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Review Card List */}
      <section className="py-16 bg-[#f4f8fc]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8 pb-3 border-b border-sky-200/70 text-xs font-mono text-slate-500">
            <span>총 {filteredReviews.length}건의 실제 시공 후기</span>
            <span>SORT: LATEST REGISTERED</span>
          </div>

          <div className="space-y-4">
            {filteredReviews.map((review) => (
              <article
                key={review.id}
                onClick={() => onSelectReview(review)}
                className="bg-white border border-slate-200/80 rounded-xl p-5 hover:border-sky-300 hover:shadow-md transition-all duration-200 cursor-pointer flex flex-col sm:flex-row items-start sm:items-center gap-5 group text-slate-900 shadow-xs"
              >
                {/* Thumbnail Image Placeholder */}
                <div className="w-full sm:w-32 h-28 shrink-0 bg-slate-100 rounded-lg overflow-hidden border border-slate-200">
                  <ImagePlaceholder
                    label="후기 사진"
                    subLabel={`review-${review.id}.jpg`}
                    className="w-full h-full object-cover"
                    aspectRatio="aspect-square"
                    minHeight="h-full"
                    dark={false}
                  />
                </div>

                {/* Right Content */}
                <div className="flex-1 min-w-0 w-full">
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-snug mb-1.5 group-hover:text-[#1b589f] transition-colors">
                    {review.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 font-normal leading-relaxed line-clamp-2 mb-3">
                    {review.content}
                  </p>
                  <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
                    <span className="text-slate-500 font-medium">
                      {review.serviceType}
                    </span>
                    <span className="font-mono text-slate-400">
                      {review.createdAt}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredReviews.length === 0 && (
            <div className="py-20 text-center text-slate-500 text-sm">
              해당 분류에 등록된 후기가 없습니다.
            </div>
          )}
        </div>
      </section>

      {/* Review Detail Modal */}
      {selectedReview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
          onClick={() => onSelectReview(null)}
        >
          <div
            className="bg-white rounded-sm border border-sky-200 text-slate-900 max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl space-y-6 animate-fadeIn"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between pb-4 border-b border-sky-200/70">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-xs bg-sky-100 text-[#1b589f]">
                    {selectedReview.serviceType}
                  </span>
                  <span className="text-xs font-mono text-slate-500">
                    {selectedReview.region}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  {selectedReview.title}
                </h3>
              </div>
              <button
                onClick={() => onSelectReview(null)}
                className="p-1 rounded hover:bg-slate-100 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Spec metadata grid: 작성일 & 지역 */}
            <div className="grid grid-cols-2 gap-3 p-3 bg-sky-50 border border-sky-200/70 rounded-sm text-xs">
              <div>
                <span className="text-slate-500 block font-mono text-[11px]">작성일</span>
                <span className="font-semibold text-slate-900">{selectedReview.createdAt}</span>
              </div>
              <div>
                <span className="text-slate-500 block font-mono text-[11px]">지역</span>
                <span className="font-semibold text-slate-900">{selectedReview.region}</span>
              </div>
            </div>

            {/* Work Images Placeholder (1 photo) */}
            <div className="space-y-2">
              <span className="text-xs font-semibold text-[#1b589f] block">
                현장 시공 사진
              </span>
              <div>
                <ImagePlaceholder
                  label="시공 현장 대표 사진"
                  subLabel="review-site-photo.jpg"
                  className="review-detail-photo"
                  aspectRatio="aspect-16/9"
                  minHeight="min-h-[180px]"
                  dark={false}
                />
              </div>
            </div>

            {/* Review Content */}
            <div className="space-y-2 pt-2 border-t border-sky-100">
              <span className="text-xs font-bold text-slate-900">
                고객 후기 본문
              </span>
              <p className="text-sm text-slate-700 leading-relaxed font-normal whitespace-pre-line bg-[#f8fbfe] p-4 rounded border border-sky-200/70">
                {selectedReview.content}
              </p>
            </div>

            {/* Modal Bottom CTA */}
            <div className="pt-4 border-t border-sky-100 flex items-center justify-center">
              <PhoneCtaButton
                label="전화로 견적 문의하기"
                size="md"
                variant="primary"
              />
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
