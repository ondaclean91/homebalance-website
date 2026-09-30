import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ImagePlaceholder } from "../components/common/ImagePlaceholder";
import { PhoneCtaButton } from "../components/common/PhoneCtaButton";
import { ShieldCheck, Award, HeartHandshake, Sparkles, CheckCircle2, ChevronRight, Play } from "lucide-react";
import { PageId } from "../types";

interface BrandPageProps {
  onNavigate: (page: PageId) => void;
}

export const BrandPage: React.FC<BrandPageProps> = ({ onNavigate }) => {
  const [section2Visible, setSection2Visible] = useState(false);
  const [section3Visible, setSection3Visible] = useState(false);
  const [section4Visible, setSection4Visible] = useState(false);
  const [section5Visible, setSection5Visible] = useState(false);
  const [section6Visible, setSection6Visible] = useState(false);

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
      <section className="pt-32 pb-24 bg-[#1b589f] text-white border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* 헤드카피 */}
            <div className="lg:col-span-6 space-y-5">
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
                  className="text-blue-100 mt-2"
                >
                  일상도 달라집니다
                </motion.div>
              </h1>
            </div>

            {/* 영상 삽입 공간 (16:9 반응형 비디오 컨테이너) */}
            <div className="lg:col-span-6">
              <div className="relative w-full aspect-video rounded-sm overflow-hidden bg-slate-900 border border-white/20 shadow-2xl group flex items-center justify-center">
                {/* 비디오 태그 또는 유튜브 임베드가 들어갈 공간 (직접 src를 연결하여 사용 가능) */}
                <video
                  className="w-full h-full object-cover hidden"
                  controls
                  playsInline
                  poster="/images/brand-video-poster.jpg"
                >
                  <source src="/videos/brand-intro.mp4" type="video/mp4" />
                </video>

                {/* 영상 플레이스홀더 UI */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/60 to-slate-900/40 flex flex-col items-center justify-center p-6 text-center">
                  <div className="w-16 h-16 rounded-full bg-white/15 backdrop-blur-sm border border-white/30 flex items-center justify-center group-hover:scale-110 group-hover:bg-[#1b589f] transition-all duration-300 shadow-lg cursor-pointer mb-3">
                    <Play className="w-7 h-7 text-white fill-white ml-0.5" />
                  </div>
                  <p className="text-white font-semibold text-base sm:text-lg">
                    홈밸런스 브랜드 영상
                  </p>
                  <p className="text-blue-200 text-xs sm:text-sm mt-1">
                    영상 파일(MP4) 또는 유튜브 임베드를 여기에 바로 적용할 수 있습니다
                  </p>
                  <span className="inline-block mt-3 px-2.5 py-1 text-[11px] font-mono tracking-wider text-blue-100 bg-white/10 rounded-xs border border-white/15">
                    16:9 • HD VIDEO
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 Home+Balance 소개 */}
      <section ref={section2Ref} className="py-24 bg-[#f0f6fc] text-slate-900 border-b border-sky-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div
              className={`lg:col-span-6 space-y-6 transition-all duration-1000 ease-out transform ${
                section2Visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-12"
              }`}
            >
              <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
                시작은 기본에서부터
              </h2>
              <p className="text-base sm:text-lg text-slate-700 font-medium leading-relaxed whitespace-pre-line">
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
              <div className="p-2 border border-sky-200/70 bg-white rounded-xs shadow-md">
                <ImagePlaceholder
                  label="브랜드 소개 대표 이미지"
                  subLabel="brand-about-company.jpg (1600x1200)"
                  className="brand-intro-image"
                  aspectRatio="aspect-4/3"
                  minHeight="min-h-[320px]"
                  dark={false}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03 좋은 서비스는 결과로 말합니다 */}
      <section ref={section3Ref} className="py-24 bg-white text-slate-900 border-b border-sky-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div
              className={`lg:col-span-6 order-2 lg:order-1 transition-all duration-1000 delay-150 ease-out transform ${
                section3Visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-12"
              }`}
            >
              <div className="p-2 border border-sky-200/70 bg-white rounded-xs shadow-md">
                <ImagePlaceholder
                  label="좋은 서비스 실천 현장 이미지"
                  subLabel="brand-good-service.jpg (1200x800)"
                  className="brand-service-image"
                  aspectRatio="aspect-4/3"
                  minHeight="min-h-[280px]"
                  dark={false}
                />
              </div>
            </div>

            <div
              className={`lg:col-span-6 space-y-6 order-1 lg:order-2 transition-all duration-1000 ease-out transform ${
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
      <section ref={section4Ref} className="py-24 bg-[#f0f6fc] text-slate-900 border-b border-sky-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div
              className={`lg:col-span-6 space-y-6 transition-all duration-1000 ease-out transform ${
                section4Visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-12"
              }`}
            >
              <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
                공간마다 필요한 방법은 다릅니다
              </h2>
              <p className="text-lg sm:text-xl text-slate-700 font-normal leading-relaxed whitespace-pre-line">
                홈밸런스는 정해진 방식보다 공간에 맞는 방법을 먼저 고민합니다.
                <br />
                더 깨끗하고 오래 쾌적한 공간을 만드는 것이 우리의 기준입니다.
              </p>
            </div>

            <div
              className={`lg:col-span-6 transition-all duration-1000 delay-150 ease-out transform ${
                section4Visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-12"
              }`}
            >
              <div className="p-2 border border-sky-200/70 bg-white rounded-xs shadow-md">
                <ImagePlaceholder
                  label="맞춤 시공 솔루션 이미지"
                  subLabel="brand-custom-solution.jpg (1200x800)"
                  className="brand-solution-image"
                  aspectRatio="aspect-4/3"
                  minHeight="min-h-[280px]"
                  dark={false}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05 사람과 공간 사이의 균형 */}
      <section ref={section5Ref} className="py-24 bg-white text-slate-900 border-b border-sky-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div
              className={`lg:col-span-6 order-2 lg:order-1 transition-all duration-1000 delay-150 ease-out transform ${
                section5Visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-12"
              }`}
            >
              <div className="p-2 border border-sky-200/70 bg-white rounded-xs shadow-md">
                <ImagePlaceholder
                  label="사람과 공간의 균형 이미지"
                  subLabel="brand-human-space-balance.jpg (1200x800)"
                  className="brand-balance-image"
                  aspectRatio="aspect-4/3"
                  minHeight="min-h-[280px]"
                  dark={false}
                />
              </div>
            </div>

            <div
              className={`lg:col-span-6 space-y-6 order-1 lg:order-2 transition-all duration-1000 ease-out transform ${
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
          </div>
        </div>
      </section>

      {/* 06 삶의 균형을 맞추다 */}
      <section ref={section6Ref} className="py-24 bg-[#f0f6fc] text-slate-900 border-b border-sky-100 overflow-hidden">
        <div
          className={`max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 transition-all duration-1000 ease-out transform ${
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
      <section className="py-0 bg-white border-b border-sky-100">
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
      <section className="py-20 bg-[#eef5fc] border-t border-sky-200 text-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-left">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            홈밸런스와 지금 상담해 보세요
          </h2>
          <p className="text-lg sm:text-xl text-slate-700 font-normal leading-relaxed max-w-3xl">
            견적 문의부터 소소한 청소 고민까지, 언제든 편안하게 말씀해 주세요.
          </p>
          <div className="pt-2 flex justify-start">
            <PhoneCtaButton
              label="상담 전화하기"
              size="lg"
              variant="primary"
            />
          </div>
        </div>
      </section>
    </main>
  );
};
