import React, { useState } from "react";
import { QuoteFormModal } from "../common/QuoteFormModal";

export const FinalCtaSection: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section
      id="home-final-cta-section"
      className="py-24 bg-[#f0f6fc] text-slate-900 relative overflow-visible"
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
              id="original-quote-btn"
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
      {isModalOpen && <QuoteFormModal onClose={() => setIsModalOpen(false)} />}
    </section>
  );
};
