import React, { useState } from "react";
import { X } from "lucide-react";
import { CleaningQuoteFormSection } from "../cleaning/CleaningQuoteFormSection";

export const FinalCtaSection: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section
      id="home-final-cta-section"
      className="py-24 bg-[#f0f6fc] text-slate-900 relative overflow-hidden"
    >
      <div className="w-full px-4 sm:px-10 lg:px-16 relative z-10">
        <div className="text-center space-y-6">
          <div className="space-y-2">
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-snug sm:leading-snug">
              어디서 시작하셔도 좋습니다.
            </h2>
            <p className="text-lg sm:text-xl md:text-2xl font-medium text-[#1b589f] mt-4">
              충분히 비교해 보시고, 가족에게 따뜻한 공간을 선사하세요.
            </p>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => {
                setIsModalOpen(true);
              }}
              className="w-full sm:w-auto px-8 py-4 bg-[#1b589f] text-white font-bold rounded-none hover:bg-[#154782] transition-colors shadow-md flex items-center justify-center gap-2 cursor-pointer hover-btn-lift text-base"
            >
              <span>무료 견적 문의</span>
            </button>
          </div>
        </div>
      </div>

      {/* Online Quote Form Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4">
          <div className="bg-[#f0f6fc] text-slate-900 w-full max-w-2xl max-h-[95vh] overflow-y-auto rounded-none shadow-2xl flex flex-col relative animate-in fade-in zoom-in duration-200">
            {/* Close Button */}
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-3 right-3 z-50 p-1.5 text-slate-400 hover:text-slate-700 bg-white/90 rounded-full cursor-pointer shadow-sm"
              aria-label="닫기"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex-1">
              <div className="pt-6 px-4 text-center">
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  무료 견적 신청
                </h3>
              </div>
              {/* Reuse the existing CleaningQuoteFormSection */}
              <div className="-mt-2">
                <CleaningQuoteFormSection 
                  isModal={true}
                  onInquirySubmitted={() => {
                    // You could potentially close the modal here or let the form show its success state
                  }} 
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

