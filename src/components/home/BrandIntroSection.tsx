import React from "react";
import { ImagePlaceholder } from "../common/ImagePlaceholder";
import { PageId } from "../../types";
import { ArrowRight, Check } from "lucide-react";

interface BrandIntroSectionProps {
  onNavigate: (page: PageId) => void;
}

export const BrandIntroSection: React.FC<BrandIntroSectionProps> = ({
  onNavigate,
}) => {
  return (
    <section
      id="home-brand-intro-section"
      className="py-24 bg-[#f4f8fc] text-slate-900 border-b border-sky-100 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
              단순한 청소를 넘어,
              <br />
              <span className="text-[#1b589f]">
                공간의 건강한 균형을 완성합니다.
              </span>
            </h2>
          </div>
          <p className="mt-4 md:mt-0 text-sm text-slate-700 font-medium max-w-sm leading-relaxed">
            깨끗함은 기본입니다. 홈밸런스는 거주자의 일상과 건강까지 고려한 체계적인 공간 관리 솔루션을 지향합니다.
          </p>
        </div>

        {/* 2-Column Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Image Placeholder */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="p-2 border border-sky-200/80 bg-white rounded-xs shadow-sm hover-image-zoom">
              <ImagePlaceholder
                label="브랜드 소개 이미지"
                subLabel="brand-intro-overview.jpg (권장: 1200x800)"
                className="brand-intro-image"
                aspectRatio="aspect-16/10"
                minHeight="min-h-[300px]"
                dark={false}
              />
            </div>
          </div>

          {/* Right Column: Deep Explanation & Service Categories */}
          <div className="lg:col-span-6 space-y-6 order-1 lg:order-2">
            <div className="space-y-3">
              <h3 className="text-2xl font-bold text-slate-900 tracking-tight">
                주거 라이프사이클에 맞춘 4대 전문 솔루션
              </h3>
              <p className="text-sm text-slate-700 font-medium leading-relaxed">
                홈밸런스는 일회성 인력 파견 업체가 아닙니다. 엄격한 기술 교육을 이수한 전문 마스터 팀이 자재의 특성에 맞는 과학적인 클리닝과 정밀 시공으로 집의 수명과 거주자의 쾌적함을 함께 지킵니다.
              </p>
            </div>

            {/* 4 Pillars Grid */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 bg-white border border-sky-100 rounded-sm hover:border-sky-300 hover:shadow-sm transition-all shadow-xs hover-card-lift">
                <span className="text-xs font-mono text-[#1b589f] font-bold block mb-1">01</span>
                <h4 className="text-sm font-bold text-slate-900 mb-1">전문 청소 케어</h4>
                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  신축 분진 흡진부터 묵은 기름때 박리까지 완벽한 딥클리닝
                </p>
              </div>

              <div className="p-4 bg-white border border-sky-100 rounded-sm hover:border-sky-300 hover:shadow-sm transition-all shadow-xs hover-card-lift">
                <span className="text-xs font-mono text-[#1b589f] font-bold block mb-1">02</span>
                <h4 className="text-sm font-bold text-slate-900 mb-1">정밀 줄눈시공</h4>
                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  곰팡이 원천 차단과 인테리어 완성도를 높이는 특수 안료 충진
                </p>
              </div>

              <div className="p-4 bg-white border border-sky-100 rounded-sm hover:border-sky-300 hover:shadow-sm transition-all shadow-xs hover-card-lift">
                <span className="text-xs font-mono text-[#1b589f] font-bold block mb-1">03</span>
                <h4 className="text-sm font-bold text-slate-900 mb-1">고단열 탄성코트</h4>
                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  결로 저감 및 벽체 항균 기능을 갖춘 친환경 다공성 세라믹 도포
                </p>
              </div>

              <div className="p-4 bg-white border border-sky-100 rounded-sm hover:border-sky-300 hover:shadow-sm transition-all shadow-xs hover-card-lift">
                <span className="text-xs font-mono text-[#1b589f] font-bold block mb-1">04</span>
                <h4 className="text-sm font-bold text-slate-900 mb-1">사후 안심 보증</h4>
                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  시공 후 품질 점검 및 정직원 마스터의 책임 A/S 지원
                </p>
              </div>
            </div>

            <div className="pt-2">
              <button
                id="brand-intro-more-btn"
                onClick={() => onNavigate("brand")}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#1b589f] hover:text-[#15467e] transition-colors uppercase tracking-wider cursor-pointer group hover-btn-lift"
              >
                <span>홈밸런스 브랜드 철학 자세히 보기</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
