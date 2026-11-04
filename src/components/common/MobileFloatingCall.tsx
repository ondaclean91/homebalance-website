import React, { useState } from "react";
import { Phone, FileText } from "lucide-react";
import { QuoteFormModal } from "./QuoteFormModal";
import { PHONE_NUMBER, PHONE_TEL_LINK } from "../../config/siteConfig";

export const MobileFloatingCall: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <aside
        aria-label="모바일 빠른 상담 메뉴"
        className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-[#14447c]/95 backdrop-blur-md border-t border-white/20 p-3 shadow-2xl"
      >
        <div className="max-w-md mx-auto grid grid-cols-2 gap-2">
          <a
            id="mobile-sticky-call-btn"
            href={PHONE_TEL_LINK}
            className="flex items-center justify-center gap-1.5 bg-white text-[#1b589f] active:bg-blue-50 py-3 rounded-sm font-bold text-xs shadow-md"
            aria-label={`전화 상담 연결 ${PHONE_NUMBER}`}
          >
            <Phone className="w-3.5 h-3.5 text-[#1b589f] animate-pulse" />
            <span>전화 상담 1666-4639</span>
          </a>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center justify-center gap-1.5 bg-[#1b589f] text-white active:bg-[#154782] py-3 rounded-sm font-bold text-xs shadow-md cursor-pointer"
            aria-label="무료 견적 문의"
          >
            <FileText className="w-3.5 h-3.5 text-white" />
            <span>견적 문의</span>
          </button>
        </div>
      </aside>

      {isModalOpen && <QuoteFormModal onClose={() => setIsModalOpen(false)} />}
    </>
  );
};
