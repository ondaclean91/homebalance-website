import React from "react";
import { ImagePlaceholder } from "../common/ImagePlaceholder";
import { INITIAL_REVIEWS } from "../../data/reviews";
import { ReviewItem, PageId } from "../../types";
import { ArrowRight, Star } from "lucide-react";

interface HomeReviewSectionProps {
  onNavigate: (page: PageId) => void;
  onSelectReview?: (review: ReviewItem) => void;
}

export const HomeReviewSection: React.FC<HomeReviewSectionProps> = ({
  onNavigate,
  onSelectReview,
}) => {
  const tenReviews = INITIAL_REVIEWS.filter((r) => r.isVisible).slice(0, 10);
  const marqueeItems = [...tenReviews, ...tenReviews]; // Duplicated for seamless infinite loop

  return (
    <section
      id="home-reviews-section"
      className="py-12 sm:py-14 text-slate-900 overflow-hidden relative"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src="/p-1.webp"
          alt="홈밸런스 고객 후기 배경 이미지"
          className="w-full h-full object-cover object-center brightness-90 contrast-110 saturate-105"
        />
        {/* Balanced overlay to maintain image clarity and crispness while preserving text contrast */}
        <div className="absolute inset-0 bg-slate-950/15 backdrop-brightness-[0.96]" />
        <div className="absolute inset-0 bg-linear-to-b from-white/40 via-white/20 to-white/40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-7 text-center relative">
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            실제 고객이 경험한 홈밸런스
          </h2>

          <div className="mt-4 sm:mt-0 sm:absolute sm:right-0 sm:top-1/2 sm:-translate-y-1/2 flex items-center justify-center">
            <button
              id="home-all-reviews-btn"
              onClick={() => onNavigate("reviews")}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-sm bg-[#1b589f] text-white hover:bg-[#15467e] text-xs font-semibold transition-colors cursor-pointer shadow-sm hover-btn-lift"
            >
              <span>고객 후기 전체보기</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Infinite Marquee Track (Right to Left) */}
      <div className="relative z-10 w-full overflow-hidden py-3">
        <div className="animate-marquee flex gap-5 px-3">
          {marqueeItems.map((review, idx) => (
            <article
              key={`${review.id}-${idx}`}
              id={`review-card-${review.id}-${idx}`}
              className="w-[260px] sm:w-[300px] shrink-0 bg-white/95 backdrop-blur-xs border border-white/90 rounded-sm p-3.5 sm:p-4 flex flex-col justify-between hover:border-[#1b589f]/60 hover:shadow-md transition-all duration-200 group text-slate-900 shadow-sm hover-card-lift"
            >
              <div>
                {/* Image Placeholder / Real Image */}
                <div className="mb-2.5 bg-slate-100 rounded-none overflow-hidden hover-image-zoom">
                  {review.serviceType === "입주청소" ? (
                    (() => {
                      const moveInReviews = INITIAL_REVIEWS.filter(r => r.serviceType === "입주청소" && r.isVisible);
                      const baseId = review.id.includes('-') && review.id.split('-').length > 3 ? review.id.split('-').slice(0, 3).join('-') : review.id;
                      const idx = moveInReviews.findIndex(r => r.id === baseId || r.id === review.id);
                      const imgNum = idx >= 0 && idx < 10 ? idx + 1 : 1;
                      return (
                        <img
                          src={`/ij-${imgNum}.webp`}
                          alt={review.title}
                          className="w-full h-[150px] object-cover rounded-none"
                        />
                      );
                    })()
                  ) : review.serviceType === "거주청소" ? (
                    (() => {
                      const livingReviews = INITIAL_REVIEWS.filter(r => r.serviceType === "거주청소" && r.isVisible);
                      const baseId = review.id.includes('-') && review.id.split('-').length > 3 ? review.id.split('-').slice(0, 3).join('-') : review.id;
                      const idx = livingReviews.findIndex(r => r.id === baseId || r.id === review.id);
                      const imgNum = idx >= 0 && idx < 6 ? idx + 1 : 1;
                      return (
                        <img
                          src={`/gj-${imgNum}.webp`}
                          alt={review.title}
                          className="w-full h-[150px] object-cover rounded-none"
                        />
                      );
                    })()
                  ) : (
                    <ImagePlaceholder
                      label="후기 대표 이미지"
                      subLabel={`review-${review.id}-thumbnail.jpg`}
                      className="review-image"
                      aspectRatio="aspect-16/10"
                      minHeight="min-h-[150px]"
                      dark={false}
                    />
                  )}
                </div>

                {/* Tags: Region & Service Type */}
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-xs bg-sky-100 text-[#1b589f]">
                    {review.serviceType}
                  </span>
                  <span className="text-xs text-slate-500 font-medium">
                    {review.region}
                  </span>
                </div>

                {/* Review Title */}
                <h3 className="text-base font-bold text-slate-900 leading-snug mb-2.5 line-clamp-2">
                  "{review.title}"
                </h3>

                {/* Review Excerpt */}
                <p className="text-xs text-slate-700 font-medium leading-relaxed line-clamp-3 mb-4">
                  {review.content}
                </p>
              </div>

              {/* Card Footer: Date & Details Button */}
              <div className="pt-4 border-t border-sky-100 flex items-center justify-between text-xs">
                <span className="text-slate-500 font-mono">
                  {review.createdAt}
                </span>
                <button
                  onClick={() => {
                    if (onSelectReview) {
                      onSelectReview(review);
                    } else {
                      onNavigate("reviews");
                    }
                  }}
                  className="font-semibold text-[#1b589f] hover:text-[#15467e] hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>자세히 보기</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
