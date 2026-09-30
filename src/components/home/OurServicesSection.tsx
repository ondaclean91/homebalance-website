import React from "react";
import { motion } from "motion/react";
import { ImagePlaceholder } from "../common/ImagePlaceholder";
import { PageId } from "../../types";
import { ArrowUpRight, Check } from "lucide-react";

interface OurServicesSectionProps {
  onNavigate: (page: PageId, subId?: string) => void;
}

export const OurServicesSection: React.FC<OurServicesSectionProps> = ({
  onNavigate,
}) => {
  const services = [
    {
      number: "01",
      code: "CLEANING",
      title: "입주 · 이사 · 거주청소",
      subtitle: "보이지 않는 구석까지 100% 분해 탈거하는 정밀 클리닝",
      description:
        "단순한 쓸고 닦기가 아닌, 서랍장·환풍기·배수구 전면 탈거와 고온 스팀 멸균을 거치는 독보적 시스템 클리닝입니다. 친환경 약품과 전용 장비로 새집증후군과 생활 오염을 근본적으로 정화합니다.",
      highlights: [
        "수납장·선반·걸레받이 100% 탈거 흡진",
        "독일제 친환경 중성 케미컬 마감",
        "120℃ 고온 스팀 살균 소독",
        "고객 동행 대면 체크리스트 검수",
      ],
      placeholderLabel: "청소 서비스 대표 이미지",
      subLabel: "cleaning-hero-card.jpg (권장: 1000x700)",
      className: "cleaning-service-image",
      pageTarget: "cleaning" as PageId,
    },
    {
      number: "02",
      code: "GROUT",
      title: "줄눈시공",
      subtitle: "타일 사이의 틈새까지 완성하는 프리미엄 인테리어 케어",
      description:
        "곰팡이와 물때에 취약한 기존 백시멘트를 균일한 V커팅으로 파내고, 무황변 최고급 폴리아스파틱 및 케라폭시 안료를 정밀 충진합니다. 청소의 편의성과 욕실의 고급스러움을 동시에 실현합니다.",
      highlights: [
        "기존 백시멘트 3~5mm 정밀 V커팅",
        "무황변 친환경 폴리아스파틱/케라폭시",
        "물때·곰팡이 번식 100% 차단",
        "타일 톤 맞춤형 프리미엄 컬러 조색",
      ],
      placeholderLabel: "줄눈시공 대표 이미지",
      subLabel: "grout-hero-card.jpg (권장: 1000x700)",
      className: "grout-image",
      pageTarget: "grout" as PageId,
    },
    {
      number: "03",
      code: "ELASTIC COAT",
      title: "탄성코트",
      subtitle: "건축물의 결로와 곰팡이를 예방하는 고기능성 단열 뿜칠",
      description:
        "발코니와 다용도실의 외벽 결로 및 곰팡이를 근본적으로 차단하는 친환경 다공성 세라믹 코팅입니다. 미세 크랙을 보강하고 자연스러운 대리석 질감으로 쾌적한 실내 공간을 완성합니다.",
      highlights: [
        "바이오세라믹 & 에어로겔 하이퍼 실리카",
        "외벽 결로 저감 및 조습 성능",
        "무기질 항균 메커니즘으로 곰팡이 방지",
        "완벽한 비닐 밀착 보양 및 균일 에어뿜칠",
      ],
      placeholderLabel: "탄성코트 대표 이미지",
      subLabel: "elastic-coat-hero-card.jpg (권장: 1000x700)",
      className: "elastic-coat-image",
      pageTarget: "elastic-coat" as PageId,
    },
  ];

  return (
    <section
      id="home-services-section"
      className="py-24 bg-white text-slate-900 border-b border-sky-100 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Top Title */}
        <div className="mb-12 text-center">
          <div>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
              홈밸런스 핵심 서비스
            </h2>
          </div>
        </div>

        {/* 3 Large Project-style Architectural Cards in a Single Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((srv, index) => {
            return (
              <motion.article
                key={srv.code}
                id={`service-card-${srv.code.toLowerCase()}`}
                initial={{ 
                  opacity: 0, 
                  y: 100
                }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ duration: 0.6, delay: index * 0.15, ease: "linear" }}
                className="group border border-sky-200/70 rounded-none p-6 hover:border-sky-300 hover:shadow-lg transition-all duration-300 bg-[#f8fbfe] flex flex-col justify-between hover-card-lift"
              >
                <div className="space-y-5">
                  {/* Image Column */}
                  <div className="-mx-6 -mt-6 overflow-hidden hover-image-zoom aspect-16/10">
                    <img
                      src={index === 0 ? "/a-1.webp" : index === 1 ? "/a-2.webp" : "/a-3.webp"}
                      alt={srv.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Text Column */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="text-xl font-mono font-bold text-[#1b589f]">
                        {srv.number}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold tracking-tight text-slate-900 mb-1.5 line-clamp-1">
                        {srv.title}
                      </h3>
                      <p className="text-xs font-semibold text-[#1b589f] line-clamp-2">
                        {srv.subtitle}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Detail Link Text */}
                <div className="pt-5 mt-5 border-t border-sky-100 flex items-center justify-between">
                  <button
                    id={`service-detail-btn-${srv.code.toLowerCase()}`}
                    onClick={() => onNavigate(srv.pageTarget)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1b589f] hover:text-[#15467e] transition-colors cursor-pointer group/link"
                  >
                    <span>서비스 상세보기</span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
