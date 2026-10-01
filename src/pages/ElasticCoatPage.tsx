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
  const [caseIndex, setCaseIndex] = useState<number>(0);

  const cases = [
    {
      label: "베란다",
      title: "베란다 결로 곰팡이 박멸 및 에어로겔 도포",
      desc: "들뜬 기존 페인트를 스크래핑하고 항균 퍼티로 기초를 잡은 후 균일 분사하여 쾌적한 공간을 조성했습니다.",
      beforeImg: "elastic-balcony-before.jpg",
      afterImg: "elastic-balcony-after.jpg"
    },
    {
      label: "다용도실",
      title: "다용도실 오염 방지 및 단열 강화",
      desc: "결로가 심한 다용도실 벽면에 고기능성 세라믹 도료를 시공하여 단열 성능을 높이고 곰팡이 발생을 원천 차단했습니다.",
      beforeImg: "elastic-utility-before.jpg",
      afterImg: "elastic-utility-after.jpg"
    },
    {
      label: "실외기실",
      title: "실외기실 결로 저감 및 습도 조절",
      desc: "공기 순환이 어려운 실외기실의 습기를 조절하는 다공성 도료를 시공하여 장기적인 결로 피해를 예방했습니다.",
      beforeImg: "elastic-ac-before.jpg",
      afterImg: "elastic-ac-after.jpg"
    }
  ];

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

      {/* 03 탄성코트가 필요한 이유 */}
      <section className="py-24 bg-[#f0f6fc] text-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mb-14 text-center"
          >
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 text-center leading-relaxed">
              탄성코트가 왜 필요할까요?
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative"
          >
            {/* Subtle connecting line behind cards for desktop view */}
            <div className="hidden lg:block absolute top-[28%] left-10 right-10 h-0.5 bg-sky-200/70 -z-0" />

            {ELASTIC_COAT_SERVICE.whyNeeded.map((reason, idx) => (
              <div
                key={idx}
                className="relative z-10 bg-[#f8fbfe] p-6 border border-sky-200/70 rounded-sm space-y-3 text-slate-900 shadow-xs hover:border-sky-300 transition-colors"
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
          </motion.div>
        </div>
      </section>

      {/* 04 시공 가능 공간 */}
      <section className="py-24 bg-[#f0f6fc] text-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mb-14 text-center"
          >
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 text-center leading-relaxed">
              어느 공간에 하나요?
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {ELASTIC_COAT_SERVICE.spaces.map((space) => (
              <div
                key={space.name}
                className="bg-white border border-sky-200/70 rounded-sm p-6 space-y-3 text-center shadow-xs"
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
          </motion.div>
        </div>
      </section>

      {/* 05 시공 과정 */}
      <section className="py-24 bg-[#f0f6fc] text-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mb-14 text-center"
          >
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 text-center leading-relaxed">
              간단히 보는 탄성코트 프로세스
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="flex flex-row gap-6 justify-center"
          >
            {ELASTIC_COAT_SERVICE.processSteps.map((step, idx) => (
              <React.Fragment key={step.step}>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.15 + 0.3 }}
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
                    transition={{ duration: 0.5, delay: idx * 0.15 + 0.4 }}
                    className="flex items-center justify-center pt-2"
                  >
                    <ArrowRight className="w-4 h-4 text-[#1b589f] stroke-[2.5]" />
                  </motion.div>
                )}
              </React.Fragment>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 06 Before / After */}
      <section className="py-24 bg-[#f0f6fc] text-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mb-14 text-center"
          >
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 text-center leading-relaxed">
              어떤 차이가 있을까요?
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="max-w-5xl mx-auto"
          >
            {/* Top Case Tab Buttons */}
            <div className="flex justify-center items-center gap-3 sm:gap-4 mb-10">
              {cases.map((c, idx) => (
                <button
                  key={c.label}
                  onClick={() => setCaseIndex(idx)}
                  className={`px-6 sm:px-10 py-3 rounded-none text-sm sm:text-base font-bold cursor-pointer transition-all ${
                    caseIndex === idx
                      ? "bg-[#e8f2fc] text-[#1b589f] border-2 border-[#1b589f] shadow-xs"
                      : "bg-white text-slate-700 border-2 border-slate-300 hover:border-slate-400 hover:bg-slate-50"
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
              {/* Before Image */}
              <div className="relative rounded-none overflow-hidden shadow-lg border border-slate-300/80 bg-slate-900 aspect-square">
                <img
                  src={cases[caseIndex].beforeImg.startsWith('/') ? cases[caseIndex].beforeImg : `/${cases[caseIndex].beforeImg}`}
                  alt={`${cases[caseIndex].label} 시공 전`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4 z-20">
                  <span className="px-4 py-1.5 bg-neutral-900/90 text-white font-mono font-extrabold text-xs sm:text-sm tracking-wider uppercase shadow-md border border-neutral-700">
                    BEFORE
                  </span>
                </div>
              </div>

              {/* After Image */}
              <div className="relative rounded-none overflow-hidden shadow-lg border border-sky-300/80 bg-slate-900 aspect-square">
                <img
                  src={cases[caseIndex].afterImg.startsWith('/') ? cases[caseIndex].afterImg : `/${cases[caseIndex].afterImg}`}
                  alt={`${cases[caseIndex].label} 시공 후`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 right-4 z-20">
                  <span className="px-4 py-1.5 bg-[#1b589f] text-white font-mono font-extrabold text-xs sm:text-sm tracking-wider uppercase shadow-md border border-blue-400">
                    AFTER
                  </span>
                </div>
              </div>
            </div>


          </motion.div>
        </div>
      </section>

      {/* 08 관련 후기 & 09 FAQ */}
      <section className="py-24 bg-[#f0f6fc] text-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
                탄성코트 핵심 질문
              </h2>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            >
              {elasticFaqs.map((faq) => {
                const isOpen = faqOpenId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="border border-sky-200/70 rounded-sm overflow-hidden mb-3 shadow-xs bg-white"
                  >
                    <button
                      onClick={() => setFaqOpenId(isOpen ? null : faq.id)}
                      className="w-full text-left p-5 flex items-center justify-between gap-4 bg-white hover:bg-sky-50 transition-colors cursor-pointer text-slate-900"
                    >
                      <span className="text-sm sm:text-base font-semibold text-slate-900 flex items-center gap-2.5">
                        <span className="text-[#1b589f] font-extrabold font-mono">Q.</span>
                        <span>{faq.question}</span>
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
                          isOpen ? "rotate-180 text-[#1b589f]" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="p-5 pt-3 bg-[#f8fbfe] border-t border-sky-100 text-xs sm:text-sm text-slate-700 font-medium leading-relaxed animate-fadeIn">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </section>

      {/* 10 전화 상담 CTA */}
      <section className="py-20 bg-[#f0f6fc] text-slate-900 text-center">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6"
        >
          <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            탄성코트 맞춤 상담하세요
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
        </motion.div>
      </section>
    </main>
  );
};
