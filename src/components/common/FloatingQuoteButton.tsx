import React, { useState, useEffect } from "react";
import { QuoteFormModal } from "./QuoteFormModal";

export const FloatingQuoteButton: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // 링크에 ?quote=1 이 있으면 견적 문의 창을 바로 열기 (인스타 프로필 링크 등)
  useEffect(() => {
    try {
      if (new URLSearchParams(window.location.search).get("quote") === "1") setIsModalOpen(true);
    } catch {}
  }, []);

  useEffect(() => {
    const target = document.getElementById("original-quote-btn");
    if (!target) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // If the button is NOT intersecting and its top is less than 0,
        // it means it's above the viewport.
        setIsVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      },
      { threshold: 0 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div
        className={`fixed left-1/2 -translate-x-1/2 z-50 transition-all duration-200 ease-in-out ${
          isVisible
            ? "bottom-6 opacity-100 translate-y-0 pointer-events-auto"
            : "bottom-0 opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-8 py-4 bg-[#1b589f] hover:bg-[#154782] text-white font-bold rounded-none shadow-md flex items-center justify-center gap-2 cursor-pointer transition-all text-base whitespace-nowrap hover-btn-lift"
          aria-label="무료 견적 문의"
        >
          <span>무료 견적 문의</span>
        </button>
      </div>

      {isModalOpen && <QuoteFormModal onClose={() => setIsModalOpen(false)} />}
    </>
  );
};
