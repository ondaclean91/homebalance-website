import React, { useState } from "react";
import { Phone, Sparkles, X } from "lucide-react";
import { PHONE_NUMBER, PHONE_TEL_LINK } from "../../config/siteConfig";
import { CleaningQuoteFormSection } from "../cleaning/CleaningQuoteFormSection";

interface CustomBannerProps {
  onNavigate: (page: string, subId?: string) => void;
}

export const CustomBanner: React.FC<CustomBannerProps> = ({ onNavigate }) => {
  const [showQuoteModal, setShowQuoteModal] = useState(false);

  return (
    <>
      <section className="fixed bottom-0 left-0 right-0 z-40 p-4 pointer-events-none hidden md:flex justify-center">
        <div className="w-full max-w-7xl bg-gradient-to-r from-blue-50/95 via-sky-50/95 to-blue-50/95 backdrop-blur-md border border-sky-200 rounded-full shadow-2xl py-3 px-6 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-4 pointer-events-auto">
          
          {/* Left: Logo and Phone Inquiry Title */}
          <div className="flex items-center gap-4 sm:gap-6 flex-wrap justify-center md:justify-start">
            <div className="flex items-center gap-2">
              <img
                src="/hblogo.webp"
                alt="홈밸런스 로고"
                className="h-8 w-auto object-contain block"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex items-center gap-2 text-slate-900 font-bold text-base sm:text-lg flex-wrap justify-center md:justify-start">
              <span className="flex items-center gap-1.5 text-slate-800">
                <Phone className="w-5 h-5 text-[#1b589f] fill-[#1b589f]" />
                전화 문의:
              </span>
              <a
                href={PHONE_TEL_LINK}
                className="text-[#1b589f] hover:underline font-extrabold tracking-tight text-lg sm:text-xl"
              >
                {PHONE_NUMBER}
              </a>
              <span className="text-slate-300 font-light mx-1 hidden sm:inline">|</span>
              <span className="text-sm sm:text-base font-bold text-slate-800">
                입주·이사·거주청소
              </span>
            </div>
          </div>

          {/* Right: Action Buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowQuoteModal(true)}
              className="px-5 py-2.5 rounded-full border border-sky-300 bg-white hover:bg-sky-50 text-[#1b589f] font-bold text-xs sm:text-sm flex items-center gap-1.5 shadow-xs transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-[#1b589f]" />
              견적문의
            </button>
            <a
              href={PHONE_TEL_LINK}
              className="px-5 py-2.5 rounded-full bg-[#2563eb] hover:bg-blue-700 text-white font-bold text-xs sm:text-sm flex items-center gap-1.5 shadow-md hover:shadow-lg transition-all cursor-pointer"
            >
              <Phone className="w-4 h-4 fill-white" />
              전화상담
            </a>
          </div>

        </div>
      </section>

      {/* Quote Form Modal */}
      {showQuoteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-sm border border-sky-200 text-slate-900 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative animate-scaleUp">
            <div className="flex items-center justify-between p-5 border-b border-slate-200 sticky top-0 bg-white z-20">
              <h3 className="text-lg font-bold text-slate-900">
                온라인 무료 견적 신청
              </h3>
              <button
                type="button"
                onClick={() => setShowQuoteModal(false)}
                className="p-1 rounded-sm text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 sm:p-6">
              <CleaningQuoteFormSection isModal={true} />
            </div>
          </div>
        </div>
      )}
    </>
  );
};
