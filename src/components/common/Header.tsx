import React, { useState, useEffect } from "react";
import { Menu, X, Phone, ShieldCheck } from "lucide-react";
import { SITE_CONFIG, PHONE_NUMBER, PHONE_TEL_LINK } from "../../config/siteConfig";
import { PageId } from "../../types";

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId, subId?: string) => void;
  activeSubId?: string;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  activeSubId,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHeaderHovered, setIsHeaderHovered] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (page: PageId, subId?: string) => {
    onNavigate(page, subId);
    setIsMobileMenuOpen(false);
  };

  const isLightMode = isScrolled || isHeaderHovered;

  return (
    <>
      <header
        id="main-header"
        onMouseEnter={() => setIsHeaderHovered(true)}
        onMouseLeave={() => setIsHeaderHovered(false)}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isLightMode
            ? "bg-white/95 backdrop-blur-md shadow-md py-3.5 text-slate-800"
            : "bg-[#1b589f] py-5 text-white"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo */}
            <button
              id="header-brand-logo"
              onClick={() => handleNavClick("home")}
              className="group text-left cursor-pointer flex items-center gap-2.5 focus:outline-none"
              aria-label="홈밸런스 홈으로 이동"
            >
              <img
                src="/hblogo.webp"
                alt="홈밸런스 로고"
                className={`h-10 w-auto object-contain transition-all duration-300 group-hover:scale-105 ${
                  isLightMode ? "drop-shadow-xs" : "brightness-0 invert drop-shadow-[0_1px_4px_rgba(0,0,0,0.3)]"
                }`}
                referrerPolicy="no-referrer"
              />
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1 xl:space-x-1.5" aria-label="메인 메뉴">
              {/* HOME */}
              <button
                id="nav-home"
                onClick={() => handleNavClick("home")}
                className={`px-3 xl:px-4 py-2 text-[15px] xl:text-base font-semibold tracking-tight transition-colors rounded-sm cursor-pointer ${
                  currentPage === "home"
                    ? isLightMode
                      ? "bg-slate-100 text-[#1b589f] font-extrabold"
                      : "bg-white/15 text-white font-extrabold"
                    : isLightMode
                      ? "text-slate-800 hover:text-[#1b589f] hover:bg-slate-100"
                      : "text-blue-50 hover:text-white hover:bg-white/10"
                }`}
              >
                HOME
              </button>

              {/* 브랜드 소개 */}
              <button
                id="nav-brand"
                onClick={() => handleNavClick("brand")}
                className={`px-3 xl:px-4 py-2 text-[15px] xl:text-base font-semibold tracking-tight transition-colors rounded-sm cursor-pointer ${
                  currentPage === "brand"
                    ? isLightMode
                      ? "bg-slate-100 text-[#1b589f] font-extrabold"
                      : "bg-white/15 text-white font-extrabold"
                    : isLightMode
                      ? "text-slate-800 hover:text-[#1b589f] hover:bg-slate-100"
                      : "text-blue-50 hover:text-white hover:bg-white/10"
                }`}
              >
                브랜드 소개
              </button>

              {/* 청소[입주·이사·거주] 통합 단일 메뉴 */}
              <button
                id="nav-cleaning"
                onClick={() => handleNavClick("cleaning")}
                className={`px-3 xl:px-4 py-2 text-[15px] xl:text-base font-semibold tracking-tight transition-colors rounded-sm cursor-pointer ${
                  currentPage === "cleaning"
                    ? isLightMode
                      ? "bg-slate-100 text-[#1b589f] font-extrabold"
                      : "bg-white/15 text-white font-extrabold"
                    : isLightMode
                      ? "text-slate-800 hover:text-[#1b589f] hover:bg-slate-100"
                      : "text-blue-50 hover:text-white hover:bg-white/10"
                }`}
              >
                청소[입주·이사·거주]
              </button>

              {/* 줄눈시공 */}
              <button
                id="nav-grout"
                onClick={() => handleNavClick("grout")}
                className={`px-3 xl:px-4 py-2 text-[15px] xl:text-base font-semibold tracking-tight transition-colors rounded-sm cursor-pointer ${
                  currentPage === "grout"
                    ? isLightMode
                      ? "bg-slate-100 text-[#1b589f] font-extrabold"
                      : "bg-white/15 text-white font-extrabold"
                    : isLightMode
                      ? "text-slate-800 hover:text-[#1b589f] hover:bg-slate-100"
                      : "text-blue-50 hover:text-white hover:bg-white/10"
                }`}
              >
                줄눈시공
              </button>

              {/* 탄성코트 */}
              <button
                id="nav-elastic-coat"
                onClick={() => handleNavClick("elastic-coat")}
                className={`px-3 xl:px-4 py-2 text-[15px] xl:text-base font-semibold tracking-tight transition-colors rounded-sm cursor-pointer ${
                  currentPage === "elastic-coat"
                    ? isLightMode
                      ? "bg-slate-100 text-[#1b589f] font-extrabold"
                      : "bg-white/15 text-white font-extrabold"
                    : isLightMode
                      ? "text-slate-800 hover:text-[#1b589f] hover:bg-slate-100"
                      : "text-blue-50 hover:text-white hover:bg-white/10"
                }`}
              >
                탄성코트
              </button>

              {/* 고객 후기 */}
              <button
                id="nav-reviews"
                onClick={() => handleNavClick("reviews")}
                className={`px-3 xl:px-4 py-2 text-[15px] xl:text-base font-semibold tracking-tight transition-colors rounded-sm cursor-pointer ${
                  currentPage === "reviews"
                    ? isLightMode
                      ? "bg-slate-100 text-[#1b589f] font-extrabold"
                      : "bg-white/15 text-white font-extrabold"
                    : isLightMode
                      ? "text-slate-800 hover:text-[#1b589f] hover:bg-slate-100"
                      : "text-blue-50 hover:text-white hover:bg-white/10"
                }`}
              >
                고객 후기
              </button>

              {/* 자주 묻는 질문 */}
              <button
                id="nav-faq"
                onClick={() => handleNavClick("faq")}
                className={`px-3 xl:px-4 py-2 text-[15px] xl:text-base font-semibold tracking-tight transition-colors rounded-sm cursor-pointer ${
                  currentPage === "faq"
                    ? isLightMode
                      ? "bg-slate-100 text-[#1b589f] font-extrabold"
                      : "bg-white/15 text-white font-extrabold"
                    : isLightMode
                      ? "text-slate-800 hover:text-[#1b589f] hover:bg-slate-100"
                      : "text-blue-50 hover:text-white hover:bg-white/10"
                }`}
              >
                자주 묻는 질문
              </button>
            </nav>

            {/* Header Right Actions */}
            <div className="hidden sm:flex items-center gap-3">
              {/* Phone CTA Button (Header) */}
              <a
                id="header-phone-cta"
                href={PHONE_TEL_LINK}
                className={`inline-flex items-center gap-2 px-4 py-2 text-xs md:text-sm font-bold rounded-sm transition-all shadow-md cursor-pointer group ${
                  isLightMode
                    ? "bg-[#1b589f] text-white hover:bg-[#154782]"
                    : "bg-white text-[#1b589f] hover:bg-blue-50"
                }`}
                aria-label={`전화 상담 연결 ${PHONE_NUMBER}`}
                title={`전화 연결: ${PHONE_NUMBER}`}
              >
                <Phone className={`w-3.5 h-3.5 group-hover:scale-110 transition-transform ${isLightMode ? "text-white" : "text-[#1b589f]"}`} />
                <span>전화 상담</span>
              </a>

              {/* Admin Portal Gateway */}
              <button
                id="header-admin-btn"
                onClick={() => handleNavClick("admin")}
                className={`text-xs px-2.5 py-1.5 rounded border transition-colors cursor-pointer flex items-center gap-1 ${
                  currentPage === "admin"
                    ? isLightMode
                      ? "border-[#1b589f] bg-[#1b589f] text-white font-bold"
                      : "border-white bg-white text-[#1b589f] font-bold"
                    : isLightMode
                      ? "border-slate-300 text-slate-700 hover:bg-slate-100 bg-slate-50"
                      : "border-white/30 text-white hover:bg-white/15 bg-white/10"
                }`}
                title="관리자 페이지로 이동 (/admin)"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span className="font-medium">관리자</span>
              </button>
            </div>

            {/* Mobile Menu Trigger */}
            <div className="flex sm:hidden items-center gap-2">
              <a
                href={PHONE_TEL_LINK}
                className={`p-2 rounded ${isLightMode ? "bg-[#1b589f] text-white" : "bg-white text-[#1b589f]"}`}
                aria-label="전화 연결"
                title={PHONE_NUMBER}
              >
                <Phone className="w-4 h-4" />
              </a>
              <button
                id="mobile-menu-toggle"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`p-2 rounded-sm focus:outline-none cursor-pointer ${
                  isLightMode ? "text-slate-800 hover:text-[#1b589f]" : "text-white hover:text-blue-200"
                }`}
                aria-label="메뉴 열기/닫기"
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs lg:hidden animate-fadeIn">
          <div className="fixed inset-y-0 right-0 w-full max-w-xs bg-[#14447c] border-l border-white/20 text-white shadow-2xl flex flex-col justify-between p-6 z-50 overflow-y-auto">
            <div>
              {/* Drawer Top */}
              <div className="flex items-center justify-between pb-5 border-b border-white/15">
                <div className="flex items-center gap-2">
                  <img
                    src="/hblogo.webp"
                    alt="홈밸런스 로고"
                    className="h-7 w-auto object-contain"
                    referrerPolicy="no-referrer"
                  />
                  <span className="font-semibold text-base text-white">
                    홈밸런스
                  </span>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-1.5 text-blue-200 hover:text-white"
                  aria-label="메뉴 닫기"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Nav Links */}
              <nav className="mt-6 flex flex-col space-y-1">
                <button
                  onClick={() => handleNavClick("home")}
                  className={`w-full text-left px-3 py-2.5 rounded-sm text-sm font-medium ${
                    currentPage === "home"
                      ? "bg-white text-[#1b589f] font-bold"
                      : "text-blue-100 hover:bg-white/10"
                  }`}
                >
                  HOME
                </button>
                <button
                  onClick={() => handleNavClick("brand")}
                  className={`w-full text-left px-3 py-2.5 rounded-sm text-sm font-medium ${
                    currentPage === "brand"
                      ? "bg-white text-[#1b589f] font-bold"
                      : "text-blue-100 hover:bg-white/10"
                  }`}
                >
                  브랜드 소개
                </button>

                {/* 청소[입주·이사·거주] 단일 메뉴 */}
                <button
                  onClick={() => handleNavClick("cleaning")}
                  className={`w-full text-left px-3 py-2.5 rounded-sm text-sm font-medium ${
                    currentPage === "cleaning"
                      ? "bg-white text-[#1b589f] font-bold"
                      : "text-blue-100 hover:bg-white/10"
                  }`}
                >
                  청소[입주·이사·거주]
                </button>

                <button
                  onClick={() => handleNavClick("grout")}
                  className={`w-full text-left px-3 py-2.5 rounded-sm text-sm font-medium ${
                    currentPage === "grout"
                      ? "bg-white text-[#1b589f] font-bold"
                      : "text-blue-100 hover:bg-white/10"
                  }`}
                >
                  줄눈시공
                </button>
                <button
                  onClick={() => handleNavClick("elastic-coat")}
                  className={`w-full text-left px-3 py-2.5 rounded-sm text-sm font-medium ${
                    currentPage === "elastic-coat"
                      ? "bg-white text-[#1b589f] font-bold"
                      : "text-blue-100 hover:bg-white/10"
                  }`}
                >
                  탄성코트
                </button>
                <button
                  onClick={() => handleNavClick("reviews")}
                  className={`w-full text-left px-3 py-2.5 rounded-sm text-sm font-medium ${
                    currentPage === "reviews"
                      ? "bg-white text-[#1b589f] font-bold"
                      : "text-blue-100 hover:bg-white/10"
                  }`}
                >
                  고객 후기
                </button>
                <button
                  onClick={() => handleNavClick("faq")}
                  className={`w-full text-left px-3 py-2.5 rounded-sm text-sm font-medium ${
                    currentPage === "faq"
                      ? "bg-white text-[#1b589f] font-bold"
                      : "text-blue-100 hover:bg-white/10"
                  }`}
                >
                  자주 묻는 질문
                </button>
                <div className="pt-2">
                  <button
                    onClick={() => handleNavClick("admin")}
                    className={`w-full text-left px-3 py-2 rounded-sm text-xs font-mono flex items-center gap-1.5 ${
                      currentPage === "admin"
                        ? "bg-white text-[#1b589f] font-bold"
                        : "text-blue-200 hover:bg-white/10"
                    }`}
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>관리자 콘솔 (/admin)</span>
                  </button>
                </div>
              </nav>
            </div>

            {/* Mobile Drawer Bottom Call Action */}
            <div className="pt-6 border-t border-white/15">
              <a
                href={PHONE_TEL_LINK}
                className="w-full py-3.5 bg-white text-[#1b589f] rounded-sm font-bold flex items-center justify-center gap-2 shadow-sm text-sm active:bg-blue-50"
              >
                <Phone className="w-4 h-4 text-[#1b589f]" />
                <span>전화 상담하기</span>
              </a>
              <p className="mt-2 text-[11px] text-center text-blue-200">
                평일 08:30~19:30 유선 상담 가능
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
