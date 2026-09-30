import React from "react";
import { Phone, Clock } from "lucide-react";
import { PHONE_NUMBER, PHONE_TEL_LINK, SITE_CONFIG } from "../../config/siteConfig";

export const MobileFloatingCall: React.FC = () => {
  return (
    <aside
      aria-label="모바일 빠른 전화 상담"
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-[#14447c]/95 backdrop-blur-md border-t border-white/20 p-3 shadow-2xl"
    >
      <div className="max-w-md mx-auto">
        <a
          id="mobile-sticky-call-btn"
          href={PHONE_TEL_LINK}
          className="w-full flex items-center justify-center gap-2 bg-white text-[#1b589f] active:bg-blue-50 py-3 rounded-sm font-bold text-sm shadow-md"
          aria-label={`전화 상담 연결 ${PHONE_NUMBER}`}
        >
          <Phone className="w-4 h-4 text-[#1b589f] animate-pulse" />
          <span className="font-bold">전화 상담 바로 연결 ({PHONE_NUMBER})</span>
        </a>
      </div>
    </aside>
  );
};
