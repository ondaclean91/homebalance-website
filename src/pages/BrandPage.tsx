import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ImagePlaceholder } from "../components/common/ImagePlaceholder";
import { PhoneCtaButton } from "../components/common/PhoneCtaButton";
import { ShieldCheck, Award, HeartHandshake, Sparkles, CheckCircle2, ChevronRight, Play } from "lucide-react";
import { PageId } from "../types";
import { QuoteFormModal } from "../components/common/QuoteFormModal";

interface BrandPageProps {
  onNavigate: (page: PageId) => void;
}

export const BrandPage: React.FC<BrandPageProps> = ({ onNavigate }) => {
  const [section2Visible, setSection2Visible] = useState(false);
  const [section3Visible, setSection3Visible] = useState(false);
  const [section4Visible, setSection4Visible] = useState(false);
  const [section5Visible, setSection5Visible] = useState(false);
  const [section6Visible, setSection6Visible] = useState(false);
  const [showInquiryForm, setShowInquiryForm] = useState(false);

  const section2Ref = useRef<HTMLElement>(null);
  const section3Ref = useRef<HTMLElement>(null);
  const section4Ref = useRef<HTMLElement>(null);
  const section5Ref = useRef<HTMLElement>(null);
  const section6Ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target === section2Ref.current) setSection2Visible(true);
            if (entry.target === section3Ref.current) setSection3Visible(true);
            if (entry.target === section4Ref.current) setSection4Visible(true);
            if (entry.target === section5Ref.current) setSection5Visible(true);
            if (entry.target === section6Ref.current) setSection6Visible(true);
          }
        });
      },
      { threshold: 0.12 }
    );

    const refs = [section2Ref, section3Ref, section4Ref, section5Ref, section6Ref];
    refs.forEach((ref) => {
      if (ref.current) observer.observe(ref.current);
    });

    return () => observer.disconnect();
  }, []);
  return (
    <main id="brand-page-content" className="w-full bg-white text-slate-900">
      {/* 01 Brand Hero - Seamless with #1b589f header */}
      <section className="pt-32 pb-24 bg-[#1b589f] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-5">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.18]">
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              >
                공간이 달라지면
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
                className="text-blue-100 mt-2 ml-10"
              >
                일상도 달라집니다
              </motion.div>
            </h1>
          </div>
        </div>
      </section>

      {/* 02 Home+Balance 소개 */}
      <section ref={section2Ref} className="py-24 bg-[#f0f6fc] text-slate-900 overflow-hidden">
        <div className="w-full px-4 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div
              className={`lg:col-span-6 space-y-6 text-center transition-all duration-1000 ease-out transform ${
                section2Visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-12"
              }`}
            >
              <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
                시작은 기본에서부터
              </h2>
              <p className="text-lg sm:text-xl text-slate-700 font-medium leading-relaxed whitespace-pre-line">
                고객이 원하는 것은 단순한 청소만이 아니었습니다.
                <br />
                약속을 지키고, 끝까지 책임지는 서비스를 원했습니다.
                <br />
                홈밸런스는 그 기본을 가장 중요하게 생각합니다.
              </p>
            </div>

            <div
              className={`lg:col-span-6 transition-all duration-1000 delay-200 ease-out transform ${
                section2Visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-12"
              }`}
            >
              <div className="bg-white rounded-xs shadow-md">
                <video
                  src="/1012.mp4"
                  className="w-full aspect-4/3 object-cover min-h-[320px]"
                  autoPlay
                  loop
                  muted
                  playsInline
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03 좋은 서비스는 결과로 말합니다 */}
      <section ref={section3Ref} className="py-24 bg-[#f0f6fc] text-slate-900 overflow-hidden">
        <div className="w-full px-4 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div
              className={`lg:col-span-6 order-2 lg:order-1 transition-all duration-1000 delay-150 ease-out transform ${
                section3Visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-12"
              }`}
            >
              <div className="bg-white rounded-xs shadow-md">
                <video
                  src="/1012(1).mp4"
                  className="w-full aspect-4/3 object-cover min-h-[320px]"
                  autoPlay
                  loop
                  muted
                  playsInline
                />
              </div>
            </div>

            <div
              className={`lg:col-span-6 space-y-6 text-center order-1 lg:order-2 transition-all duration-1000 ease-out transform ${
                section3Visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-12"
              }`}
            >
              <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
                좋은 서비스는 결과로 말합니다
              </h2>
              <p className="text-lg sm:text-xl text-slate-700 font-normal leading-relaxed whitespace-pre-line">
                화려한 말보다 중요한 것은 현장에서 보여주는 결과입니다.
                <br />
                보이지 않는 곳까지 살피고 작은 부분도 놓치지 않습니다.
                <br />
                기본에 충실한 서비스가 결국 차이를 만듭니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 04 공간마다 필요한 방법은 다릅니다 */}
      <section ref={section4Ref} className="relative py-24 text-slate-900 overflow-hidden">
        {/* Background Image with Repeating Effect, Right-to-Left Sliding Animation & Enhanced Darkening Overlay */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div className="absolute inset-0 bg-black/60 z-10 pointer-events-none" />
          <div
            className="absolute inset-0 w-[200%] h-full"
            style={{
              backgroundImage: 'url(/ppp-1.webp)',
              backgroundRepeat: 'repeat-x',
              backgroundSize: 'auto 100%',
              animation: 'bgSlide 45s linear infinite',
              willChange: 'transform',
            }}
          />
        </div>
        <div className="relative z-20 w-full px-4 sm:px-10 lg:px-16 text-white">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div
              className={`lg:col-span-8 space-y-6 text-center lg:text-left transition-all duration-1000 ease-out transform ${
                section4Visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-12"
              }`}
            >
              <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight drop-shadow-md">
                공간마다 필요한 방법은 다릅니다
              </h2>
              <p className="text-lg sm:text-xl text-slate-100 font-normal leading-relaxed whitespace-pre-line drop-shadow-sm">
                홈밸런스는 정해진 방식보다 공간에 맞는 방법을 먼저 고민합니다.
                <br />
                더 깨끗하고 오래 쾌적한 공간을 만드는 것이 우리의 기준입니다.
              </p>
            </div>
            <div className="lg:col-span-4"></div>
          </div>
        </div>
      </section>

      {/* 05 사람과 공간 사이의 균형 */}
      <section ref={section5Ref} className="py-24 bg-[#f0f6fc] text-slate-900 overflow-hidden">
        <div className="w-full px-4 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div
              className={`lg:col-span-6 space-y-6 text-center order-2 lg:order-1 transition-all duration-1000 ease-out transform ${
                section5Visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-12"
              }`}
            >
              <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
                사람과 공간 사이의 균형
              </h2>
              <p className="text-lg sm:text-xl text-slate-700 font-normal leading-relaxed whitespace-pre-line">
                좋은 공간은 사람에게 편안함과 여유를 만들어줍니다.
                <br />
                우리는 청소를 넘어 더 나은 일상을 만드는 일을 하고 있습니다.
                <br />
                공간의 균형이 삶의 균형으로 이어집니다.
              </p>
            </div>

            <div
              className={`lg:col-span-6 order-1 lg:order-2 transition-all duration-1000 delay-150 ease-out transform ${
                section5Visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-12"
              }`}
            >
              <div className="bg-white rounded-xs shadow-md overflow-hidden">
                <img
                  src="/fa-1.webp"
                  alt="사람과 공간의 균형"
                  className="w-full aspect-4/3 object-cover min-h-[320px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 06 삶의 균형을 맞추다 */}
      <section ref={section6Ref} className="py-24 bg-[#f0f6fc] text-slate-900 overflow-hidden">
        <div
          className={`w-full px-4 sm:px-10 lg:px-16 text-center space-y-6 transition-all duration-1000 ease-out transform ${
            section6Visible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-12"
          }`}
        >
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            삶의 균형을 맞추다
          </h2>
          <p className="text-lg sm:text-xl text-slate-700 font-normal leading-relaxed whitespace-pre-line">
            서비스의 범위가 넓어져도 우리의 기준은 변하지 않습니다.
            <br />
            다시 찾고 싶고, 다시 맡기고 싶은 경험을 만들겠습니다.
          </p>
        </div>
      </section>

      {/* 홈밸런스 핵심 서비스 바로가기 섹션 */}
      <section className="py-0 bg-[#f0f6fc]">
        <div className="w-full px-0">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
            {/* 패널 1: 청소 */}
            <div 
              onClick={() => onNavigate("cleaning")}
              className="group relative h-[520px] sm:h-[620px] rounded-none overflow-hidden cursor-pointer shadow-none flex flex-col items-center justify-center text-center p-6 bg-slate-900 border-r border-white/10 last:border-r-0"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center group-hover:scale-105 group-hover:opacity-100 group-hover:brightness-110 transition-all duration-700 opacity-80"
                style={{ backgroundImage: `url('/j-1.webp')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/25 group-hover:from-black/65 group-hover:via-black/30 group-hover:to-black/10 transition-all duration-700" />
              <div className="relative z-10 space-y-3">
                <h3 className="text-2xl sm:text-4xl font-black text-white tracking-wide leading-tight">
                  청소 <span className="text-base sm:text-2xl font-normal block sm:inline text-white mt-1 sm:mt-0 tracking-normal">[입주·이사·거주]</span>
                </h3>
                <p className="text-sm uppercase tracking-widest text-blue-200 font-semibold pt-2">
                  Home Cleaning
                </p>
              </div>
            </div>

            {/* 패널 2: 줄눈시공 */}
            <div 
              onClick={() => onNavigate("grout")}
              className="group relative h-[520px] sm:h-[620px] rounded-none overflow-hidden cursor-pointer shadow-none flex flex-col items-center justify-center text-center p-6 bg-slate-900 border-r border-white/10 last:border-r-0"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center group-hover:scale-105 group-hover:opacity-100 group-hover:brightness-110 transition-all duration-700 opacity-80"
                style={{ backgroundImage: `url('/j-2.webp')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/25 group-hover:from-black/65 group-hover:via-black/30 group-hover:to-black/10 transition-all duration-700" />
              <div className="relative z-10 space-y-3">
                <h3 className="text-2xl sm:text-4xl font-black text-white tracking-wide leading-tight">
                  줄눈시공
                </h3>
                <p className="text-sm uppercase tracking-widest text-blue-200 font-semibold pt-2">
                  Tile Grouting
                </p>
              </div>
            </div>

            {/* 패널 3: 탄성코트 */}
            <div 
              onClick={() => onNavigate("elastic-coat")}
              className="group relative h-[520px] sm:h-[620px] rounded-none overflow-hidden cursor-pointer shadow-none flex flex-col items-center justify-center text-center p-6 bg-slate-900"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center group-hover:scale-105 group-hover:opacity-100 group-hover:brightness-110 transition-all duration-700 opacity-80"
                style={{ backgroundImage: `url('/j-3.webp')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/25 group-hover:from-black/65 group-hover:via-black/30 group-hover:to-black/10 transition-all duration-700" />
              <div className="relative z-10 space-y-3">
                <h3 className="text-2xl sm:text-4xl font-black text-white tracking-wide leading-tight">
                  탄성코트
                </h3>
                <p className="text-sm uppercase tracking-widest text-blue-200 font-semibold pt-2">
                  Elastic Coating
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 07 전화 상담 CTA */}
      <section className="pt-0 pb-0 mt-0 bg-[#f0f6fc] text-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                홈밸런스와 지금 상담해 보세요
              </h2>
              <p className="text-lg sm:text-xl text-slate-700 font-normal leading-relaxed">
                견적 문의부터 소소한 청소 고민까지, 언제든 편안하게 말씀해 주세요.
              </p>
              <div className="pt-2 flex justify-center lg:justify-start">
                <PhoneCtaButton
                  label="무료 견적 문의"
                  size="lg"
                  variant="primary"
                  showIcon={false}
                  onClick={() => setShowInquiryForm(true)}
                />
              </div>
            </div>
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <img
                src="/hblogo11.webp"
                alt="홈밸런스 로고"
                className="w-[360px] h-[360px] max-w-full object-contain lg:-ml-16"
              />
            </div>
          </div>
        </div>
      </section>
      
      {showInquiryForm && <QuoteFormModal onClose={() => setShowInquiryForm(false)} />}
    </main>
  );
};
