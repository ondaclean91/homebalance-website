import React, { useState } from "react";
import { FAQ_DATA } from "../../data/faq";
import { ChevronDown, ArrowRight, HelpCircle } from "lucide-react";
import { PageId } from "../../types";

interface HomeFaqSectionProps {
  onNavigate: (page: PageId) => void;
}

export const HomeFaqSection: React.FC<HomeFaqSectionProps> = ({ onNavigate }) => {
  // Show the top 6 core questions requested
  const featuredFaqs = FAQ_DATA.slice(0, 6);
  const [openId, setOpenId] = useState<string | null>(featuredFaqs[0]?.id || null);

  const toggleAccordion = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="home-faq-section"
      className="py-24 bg-white text-slate-900 border-b border-sky-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Title & Support Notice (4 cols) */}
          <div className="lg:col-span-4 space-y-5">
            <div>
              <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
                자주 묻는 질문
              </h2>
            </div>

            <p className="text-sm text-slate-700 font-medium leading-relaxed">
              시공 전 고객님들께서 가장 많이 문의하시는 핵심 사항을 정리했습니다. 추가 문의는 언제든 전화로 상담 가능합니다.
            </p>

            <div className="pt-2">
              <button
                id="home-more-faq-btn"
                onClick={() => onNavigate("faq")}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#1b589f] hover:text-[#15467e] transition-colors uppercase tracking-wider cursor-pointer group hover-btn-lift"
              >
                <span>FAQ 전체 목록 보기</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Right Accordion List (8 cols) */}
          <div className="lg:col-span-8 space-y-3">
            {featuredFaqs.map((faq, index) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  id={`home-faq-item-${index}`}
                  className="border border-sky-200/70 rounded-sm overflow-hidden transition-colors shadow-xs"
                >
                  <button
                    onClick={() => toggleAccordion(faq.id)}
                    className="w-full text-left p-5 flex items-center justify-between gap-4 bg-[#f8fbfe] hover:bg-sky-50 transition-colors cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono font-bold text-[#1b589f]">
                        Q0{index + 1}
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded-xs bg-sky-100 text-[#1b589f] font-semibold">
                        {faq.categoryLabel}
                      </span>
                      <h3 className="text-sm sm:text-base font-semibold text-slate-900">
                        {faq.question}
                      </h3>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#1b589f]" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="p-5 pt-3 bg-white border-t border-sky-100 text-xs sm:text-sm text-slate-700 font-medium leading-relaxed animate-fadeIn">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
