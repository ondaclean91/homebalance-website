import React, { useState } from "react";
import { motion } from "framer-motion";
import { FAQ_DATA } from "../data/faq";
import { ChevronDown, Search, HelpCircle, PhoneCall } from "lucide-react";
import { PhoneCtaButton } from "../components/common/PhoneCtaButton";
import { FaqCategory } from "../types";

export const FaqPage: React.FC = () => {
  const [selectedCat, setSelectedCat] = useState<FaqCategory | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [openIds, setOpenIds] = useState<string[]>([FAQ_DATA[0].id]);

  const categories: { id: FaqCategory | "all"; label: string }[] = [
    { id: "all", label: "전체" },
    { id: "cleaning", label: "청소" },
    { id: "grout", label: "줄눈" },
    { id: "elastic-coat", label: "탄성코트" },
    { id: "booking", label: "예약/결제" },
    { id: "policy", label: "서비스 기본 정책" },
  ];

  const filteredFaqs = FAQ_DATA.filter((item) => {
    const matchesCat = selectedCat === "all" || item.category === selectedCat;
    const matchesSearch =
      searchQuery.trim() === "" ||
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const toggleAccordion = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <main id="faq-page-content" className="w-full bg-white text-slate-900">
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
                자주 묻는 질문 (FAQ)
              </motion.div>
            </h1>
            <p className="text-sm sm:text-base text-blue-100 font-normal leading-relaxed">
              시공 전 궁금하신 점을 카테고리별로 모았습니다. 검색창을 통해 원하는 키워드를 빠르게 찾으실 수 있습니다.
            </p>
          </div>

          {/* Search Input */}
          <div className="mt-8 max-w-md relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="궁금한 내용을 검색해보세요 (예: 분진, A/S, 스팀, 케라폭시)"
              className="w-full bg-[#14447c] text-white placeholder-blue-200/70 text-xs sm:text-sm pl-10 pr-4 py-3 rounded-sm border border-white/20 focus:outline-none focus:border-white transition-colors"
            />
            <Search className="w-4 h-4 text-blue-200 absolute left-3.5 top-3.5" />
          </div>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="border-b border-sky-200/80 bg-white/95 sticky top-16 z-20 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedCat(c.id)}
                className={`px-4 py-2 rounded-sm text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  selectedCat === c.id
                    ? "bg-[#1b589f] text-white font-bold shadow-xs"
                    : "bg-sky-50/70 border border-sky-200/70 text-slate-700 hover:bg-sky-100"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion List */}
      <section className="py-16 bg-[#f4f8fc]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8 pb-3 border-b border-sky-200/70 text-xs font-mono text-slate-500">
            <span>총 {filteredFaqs.length}개의 질문</span>
            {searchQuery && <span>검색어: "{searchQuery}"</span>}
          </div>

          <div className="space-y-3">
            {filteredFaqs.map((faq) => {
              const isOpen = openIds.includes(faq.id);
              return (
                <div
                  key={faq.id}
                  className="border border-sky-200/70 rounded-sm overflow-hidden shadow-xs"
                >
                  <button
                    onClick={() => toggleAccordion(faq.id)}
                    className="w-full text-left p-5 flex items-center justify-between gap-4 bg-[#f8fbfe] hover:bg-sky-50 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-xs bg-sky-100 text-[#1b589f]">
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
                    <div className="p-5 pt-3 bg-white border-t border-sky-100 text-xs sm:text-sm text-slate-700 font-medium leading-relaxed whitespace-pre-line animate-fadeIn">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {filteredFaqs.length === 0 && (
            <div className="py-16 text-center text-slate-500 text-sm">
              검색 조건에 해당하는 질문이 없습니다. 다른 키워드로 검색해보시거나 전화 상담을 이용해주세요.
            </div>
          )}

          {/* Need More Assistance Box */}
          <div className="mt-16 p-8 bg-sky-100/80 border border-sky-200 text-slate-900 rounded-sm flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xs">
            <div className="space-y-1 text-center sm:text-left">
              <h4 className="text-base font-bold text-slate-900">찾으시는 질문이 없으신가요?</h4>
              <p className="text-xs text-slate-700 font-medium">
                전문 상담원이 전화로 세부 궁금증을 즉시 해결해 드립니다.
              </p>
            </div>
            <PhoneCtaButton
              label="전화로 바로 문의하기"
              size="md"
              variant="primary"
            />
          </div>
        </div>
      </section>
    </main>
  );
};
