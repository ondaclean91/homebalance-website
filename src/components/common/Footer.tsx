import React, { useState } from "react";
import { Phone, Shield, ArrowUp, X } from "lucide-react";
import { SITE_CONFIG, PHONE_NUMBER, PHONE_TEL_LINK } from "../../config/siteConfig";
import { PageId } from "../../types";

interface FooterProps {
  onNavigate: (page: PageId, subId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <footer id="main-footer" className="bg-[#0e2c52] text-blue-100 pt-10 pb-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Main Footer Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-14 border-b border-white/10">
            {/* Col 1 & 2: Brand Identity & Contact with Quick Links to the right */}
            <div className="lg:col-span-3 flex flex-col sm:flex-row sm:items-start justify-start gap-8 sm:gap-12 text-left max-w-xl">
              <div className="flex flex-col items-start space-y-4 shrink-0">
                <div className="flex items-start">
                  <img
                    src="/hblogo.webp"
                    alt="홈밸런스 로고"
                    className="h-10 w-auto object-contain brightness-0 invert drop-shadow-xs block -ml-[3px]"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="space-y-2 pt-1 w-full max-w-[220px] text-left">
                  <div className="text-2xl font-bold font-mono tracking-tight text-white text-left">
                    {PHONE_NUMBER}
                  </div>
                  <div className="pt-1">
                    <a
                      href={PHONE_TEL_LINK}
                      className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-3 rounded-sm bg-white text-[#1b589f] font-bold text-xs hover:bg-blue-50 transition-colors shadow-sm"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#1b589f]" />
                      <span>대표전화 연결하기</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Quick Links moved to the left closer to brand */}
              <div className="pt-1 sm:pl-2">
                <ul className="space-y-2.5 text-sm text-blue-200">
                  <li>
                    <button
                      onClick={() => onNavigate("brand")}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      브랜드 소개
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => onNavigate("reviews")}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      고객 후기
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => onNavigate("faq")}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      자주 묻는 질문
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => setShowPrivacyModal(true)}
                      className="hover:text-white transition-colors cursor-pointer text-left"
                    >
                      개인정보처리방침
                    </button>
                  </li>
                </ul>
              </div>
            </div>

            {/* Social Links (Blog, Instagram, YouTube, KakaoTalk) */}
            <div className="lg:col-span-1 flex flex-col items-start lg:items-end justify-start">
              <div className="flex items-center gap-2.5">
                {/* Blog */}
                <a
                  href="https://blog.naver.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="홈밸런스 네이버 블로그"
                  title="네이버 블로그"
                  className="w-10 h-10 rounded-sm bg-[#133b6b] border border-[#1b589f]/40 hover:bg-[#1a4e8c] hover:border-blue-400 text-blue-200 hover:text-white flex items-center justify-center transition-all shadow-xs"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                    <path d="M16.273 12.845L7.376 0H0v24h7.727V11.155L16.624 24H24V0h-7.727v12.845z" />
                  </svg>
                </a>
                {/* Instagram */}
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="홈밸런스 인스타그램"
                  title="인스타그램"
                  className="w-10 h-10 rounded-sm bg-[#133b6b] border border-[#1b589f]/40 hover:bg-[#1a4e8c] hover:border-blue-400 text-blue-200 hover:text-white flex items-center justify-center transition-all shadow-xs"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4.5 h-4.5">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>
                {/* YouTube */}
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="홈밸런스 유튜브"
                  title="유튜브"
                  className="w-10 h-10 rounded-sm bg-[#133b6b] border border-[#1b589f]/40 hover:bg-[#1a4e8c] hover:border-blue-400 text-blue-200 hover:text-white flex items-center justify-center transition-all shadow-xs"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4.5 h-4.5">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
                {/* KakaoTalk */}
                <a
                  href="https://pf.kakao.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="홈밸런스 카카오톡 채널"
                  title="카카오톡"
                  className="w-10 h-10 rounded-sm bg-[#133b6b] border border-[#1b589f]/40 hover:bg-[#1a4e8c] hover:border-blue-400 text-blue-200 hover:text-white flex items-center justify-center transition-all shadow-xs"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4.5 h-4.5">
                    <path d="M12 3c-4.97 0-9 3.185-9 7.115 0 2.557 1.706 4.8 4.27 6.052l-1.085 3.985c-.095.348.293.633.585.438l4.733-3.136c.164.015.33.023.497.023 4.97 0 9-3.185 9-7.115S16.97 3 12 3z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Company Info & Copyright */}
          <div className="pt-6 flex justify-end">
            {/* Back to Top */}
            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-sm border border-white/20 text-blue-200 hover:text-white hover:border-white/40 transition-colors shrink-0 cursor-pointer flex items-center gap-1.5 bg-white/5"
              aria-label="페이지 상단으로 이동"
            >
              <ArrowUp className="w-4 h-4" />
              <span className="text-xs font-mono">TOP</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Privacy Policy Modal */}
      {showPrivacyModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#14447c] text-white border border-white/20 w-full max-w-2xl max-h-[85vh] rounded-sm shadow-2xl flex flex-col overflow-hidden">
            <div className="flex items-center justify-between p-5 border-b border-white/15">
              <h3 className="font-semibold text-base text-white">
                개인정보처리방침
              </h3>
              <button
                onClick={() => setShowPrivacyModal(false)}
                className="p-1 text-blue-200 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto space-y-4 text-xs text-blue-100 leading-relaxed">
              <p className="font-medium text-white">
                (주)홈밸런스코퍼레이션(이하 "회사")은 고객의 개인정보를 소중하게 생각하며, 관련 법령을 준수합니다.
              </p>
              <div>
                <h4 className="font-semibold text-white mb-1">
                  1. 수집하는 개인정보 항목
                </h4>
                <p>
                  유선 전화 상담 및 고객 문의 과정에서 이름, 연락처, 시공 희망 주소지(지역) 등의 정보가 서비스 제공 및 배정을 위해 수집될 수 있습니다.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-white mb-1">
                  2. 개인정보의 수집 및 이용목적
                </h4>
                <p>
                  - 홈서비스(청소, 줄눈, 탄성코트 등) 상담, 일정 조율 및 현장 시공 제공<br />
                  - 대면 검수 및 작업 완료 후 사후 A/S 관리 보증
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-white mb-1">
                  3. 개인정보의 보유 및 이용기간
                </h4>
                <p>
                  원칙적으로 서비스 이용 목적이 달성된 후(시공 완료 및 법정 A/S 보증 기간 종료 시) 지체 없이 파기합니다. 단, 관계 법령에 따라 보존이 필요한 경우 정해진 기간 동안 안전하게 보관합니다.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-white mb-1">
                  4. 개인정보 보호책임자
                </h4>
                <p>
                  책임자: {SITE_CONFIG.company.privacyOfficer} | 문의: {PHONE_NUMBER} ({SITE_CONFIG.company.email})
                </p>
              </div>
            </div>
            <div className="p-4 border-t border-white/15 bg-[#0e2c52] flex justify-end">
              <button
                onClick={() => setShowPrivacyModal(false)}
                className="px-4 py-2 bg-white text-[#1b589f] font-bold rounded-sm text-xs hover:bg-blue-50 cursor-pointer"
              >
                닫기
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
