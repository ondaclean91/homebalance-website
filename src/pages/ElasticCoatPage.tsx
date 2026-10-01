import React, { useState } from "react";
import { motion } from "framer-motion";
import { ImagePlaceholder } from "../components/common/ImagePlaceholder";
import { PhoneCtaButton } from "../components/common/PhoneCtaButton";
import { ELASTIC_COAT_SERVICE } from "../data/services";
import { INITIAL_REVIEWS } from "../data/reviews";
import { FAQ_DATA } from "../data/faq";
import { PageId, ReviewItem } from "../types";
import { ChevronDown, Shield, Wind, Sparkles, ArrowRight } from "lucide-react";

interface ElasticCoatPageProps {
  onNavigate: (page: PageId) => void;
  onSelectReview: (review: ReviewItem) => void;
}

export const ElasticCoatPage: React.FC<ElasticCoatPageProps> = ({
  onNavigate,
  onSelectReview,
}) => {
  const elasticFaqs = FAQ_DATA.filter((f) => f.category === "elastic-coat");
  const elasticReviews = INITIAL_REVIEWS.filter((r) => r.serviceType === "탄성코트");
  const [faqOpenId, setFaqOpenId] = useState<string | null>(elasticFaqs[0]?.id || null);

  return (
    <main id="elastic-coat-page-content" className="w-full bg-white text-slate-900">
      {/* 01 Hero - Seamless with #1b589f header */}
      <section className="pt-32 pb-20 bg-[#1b589f] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-4">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.18]">
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              >
                결로와 곰팡이 없는 공간
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
                className="text-blue-100 mt-2"
              >
                프리미엄 탄성코트
              </motion.div>
            </h1>
            
          </div>
        </div>
      </section>

      {/* 02 탄성코트 소개 & 원리 */}
      <section className="py-24 bg-[#f0f6fc] text-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6"><h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
                건축 벽체가 숨을 쉴 수 있도록
                <br />
                통기성과 단열 성능을 부여합니다
              </h2>
              <p className="text-sm sm:text-base text-slate-700 font-medium leading-relaxed">
                탄성코트는 일반 수성페인트와 달리 미세 세라믹 중공체가 배합되어 있어 실내외 온도차에 따른 표면 온도 강하를 완화하고 수분을 머금었다가 자연 환기 시 배출하는 호흡 작용을 합니다.
              </p>
              <p className="text-sm sm:text-base text-slate-700 font-medium leading-relaxed">
                홈밸런스는 중금속 검출 시험을 통과한 친환경 인증 도료만을 채택하여 시공 중 유해 취기 발생을 최소화하고 시공 후 자연스러운 대리석 텍스처를 완성합니다.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="p-2 border border-sky-200/70 bg-white rounded-xs shadow-md">
                <ImagePlaceholder
                  label="탄성코트 도료 및 분사 장비 이미지"
                  subLabel="elastic-coat-tech.jpg (1200x800)"
                  className="elastic-tech-image"
                  aspectRatio="aspect-16/10"
                  minHeight="min-h-[280px]"
                  dark={false}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03 탄성코트가 필요한 이유 */}
      <section className="py-24 bg-[#f0f6fc] text-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-14 text-center"><h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 text-center">
              탄성코트 시공이 필요한 4가지 이유
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ELASTIC_COAT_SERVICE.whyNeeded.map((reason, idx) => (
              <div
                key={idx}
                className="bg-[#f8fbfe] p-6 border border-sky-200/70 rounded-sm space-y-3 text-slate-900 shadow-xs"
              >
                <span className="text-xs font-mono font-bold text-[#1b589f]">
                  POINT 0{idx + 1}
                </span>
                <h3 className="text-base font-bold text-slate-900">
                  {reason.title}
                </h3>
                <p className="text-xs text-slate-700 font-medium leading-relaxed">
                  {reason.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 04 시공 가능 공간 */}
      <section className="py-24 bg-[#f0f6fc] text-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-14 text-center">
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
                주요 시공 공간
              </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ELASTIC_COAT_SERVICE.spaces.map((space) => (
              <div
                key={space.name}
                className="bg-white border border-sky-200/70 rounded-sm p-6 space-y-3 text-slate-900 shadow-xs"
              >
                <div className="mb-2 p-1 bg-[#f8fbfe] border border-sky-200/70 rounded-xs">
                  <ImagePlaceholder
                    label={space.placeholderLabel}
                    subLabel={`${space.className}.jpg`}
                    className={space.className}
                    aspectRatio="aspect-16/10"
                    minHeight="min-h-[160px]"
                    dark={false}
                  />
                </div>
                <h3 className="text-lg font-bold text-slate-900">
                  {space.name}
                </h3>
                <p className="text-xs text-slate-700 font-medium leading-relaxed">
                  {space.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05 시공 과정 */}
      <section className="py-24 bg-[#f0f6fc] text-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-14 text-center"><h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 text-center">
              탄성코트 정밀 공정 프로세스
            </h2>
          </div>

          <div className="flex flex-row gap-6 justify-center">
            {ELASTIC_COAT_SERVICE.processSteps.map((step, idx) => (
              <React.Fragment key={step.step}>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  className="flex-1 space-y-2 text-center max-w-[150px]"
                >
                  <div className="w-full">
                    <img
                      src={`/tsc-${idx + 1}.webp`}
                      alt={step.title}
                      className="w-full h-auto object-cover"
                    />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">{step.title}</h3>
                </motion.div>
                {idx < ELASTIC_COAT_SERVICE.processSteps.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.15 + 0.1 }}
                    className="flex items-center justify-center pt-2"
                  >
                    <ArrowRight className="w-4 h-4 text-[#1b589f] stroke-[2.5]" />
                  </motion.div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* 06 Before / After */}
      <section className="py-24 bg-[#f0f6fc] text-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-14 text-center"><h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 text-center">
              발코니 곰팡이 개선 전후 비교
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8">
            <div className="p-6 bg-white border border-sky-200/70 rounded-sm space-y-4 text-slate-900 shadow-xs max-w-xl mx-auto">
              <h3 className="text-base font-bold text-slate-900">
                CASE 01 : 북향 세탁실 결로 곰팡이 박멸 및 에어로겔 도포
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <ImagePlaceholder
                  label="세탁실 곰팡이 Before 이미지"
                  subLabel="elastic-laundry-before.jpg"
                  className="elastic-before-image"
                  aspectRatio="aspect-4/3"
                  minHeight="min-h-[140px]"
                  dark={false}
                />
                <ImagePlaceholder
                  label="세탁실 곰팡이 After 이미지"
                  subLabel="elastic-laundry-after.jpg"
                  className="elastic-after-image"
                  aspectRatio="aspect-4/3"
                  minHeight="min-h-[140px]"
                  dark={false}
                />
              </div>
              <p className="text-xs text-slate-700 font-medium">
                들뜬 기존 페인트를 스크래핑하고 항균 퍼티로 기초를 잡은 후 균일 분사하여 쾌적한 세탁실을 조성했습니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 08 관련 후기 & 09 FAQ */}
      <section className="py-24 bg-[#f0f6fc] text-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-1 gap-12">
            <div><h3 className="text-2xl font-bold text-slate-900 mb-6">
                탄성코트 핵심 질문
              </h3>
              {elasticFaqs.map((faq) => (
                <div
                  key={faq.id}
                  className="border border-sky-200/70 rounded-sm overflow-hidden mb-3 shadow-xs"
                >
                  <button
                    onClick={() => setFaqOpenId(faqOpenId === faq.id ? null : faq.id)}
                    className="w-full text-left p-4 bg-white hover:bg-sky-50 flex items-center justify-between gap-3 text-xs sm:text-sm font-semibold text-slate-900 cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown className="w-4 h-4 shrink-0 text-slate-400" />
                  </button>
                  {faqOpenId === faq.id && (
                    <div className="p-4 bg-[#f8fbfe] border-t border-sky-100 text-xs text-slate-600 leading-relaxed font-normal">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10 전화 상담 CTA */}
      <section className="py-20 bg-[#f0f6fc] text-slate-900 text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6"><h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            발코니 면적과 벽체 컨디션, 전화로 맞춤 상담하세요
          </h2>
          <p className="text-sm text-slate-700 font-medium">
            신축 입주 및 기존 구축 발코니 보수 등 최적의 도료 선택을 도와드립니다.
          </p>
          <div className="pt-2">
            <PhoneCtaButton
              label="탄성코트 상담 전화하기"
              size="lg"
              variant="primary"
            />
          </div>
        </div>
      </section>
    </main>
  );
};
