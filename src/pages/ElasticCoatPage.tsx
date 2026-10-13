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
      beforeImg: "ac-1.webp",
      afterImg: "ac-2.webp"
    },
    {
      label: "다용도실",
      title: "다용도실 오염 방지 및 단열 강화",
      desc: "결로가 심한 다용도실 벽면에 고기능성 세라믹 도료를 시공하여 단열 성능을 높이고 곰팡이 발생을 원천 차단했습니다.",
      beforeImg: "ac-3.webp",
      afterImg: "ac-4.webp"
    },
    {
      label: "실외기실",
      title: "실외기실 결로 저감 및 습도 조절",
      desc: "공기 순환이 어려운 실외기실의 습기를 조절하는 다공성 도료를 시공하여 장기적인 결로 피해를 예방했습니다.",
      beforeImg: "ac-5.webp",
      afterImg: "ac-6.webp"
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
        <div className="w-full px-4 sm:px-10 lg:px-16">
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
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
            }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative"
          >
            {/* Subtle connecting line behind cards for desktop view */}
            <div className="hidden lg:block absolute top-[28%] left-10 right-10 h-0.5 bg-sky-200/70 -z-0" />

            {ELASTIC_COAT_SERVICE.whyNeeded.map((reason, idx) => (
              <motion.div
                key={idx}
                variants={{
                  hidden: { opacity: 0, y: 35 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
                }}
                className="relative z-10 bg-[#f8fbfe] p-6 border border-sky-200/70 rounded-sm space-y-3 text-slate-900 shadow-xs hover:border-sky-300 transition-colors"
              >
                <h3 className="text-lg font-bold text-slate-900">
                  {reason.title}
                </h3>
                <p className="text-sm text-slate-700 font-medium leading-relaxed">
                  {reason.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 04 시공 가능 공간 */}
      <section className="py-24 bg-[#f0f6fc] text-slate-900">
        <div className="w-full px-4 sm:px-10 lg:px-16">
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
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
            }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {ELASTIC_COAT_SERVICE.spaces.map((space, idx) => (
              <motion.div
                key={space.name}
                variants={{
                  hidden: { opacity: 0, y: 35 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
                }}
                className="bg-white border border-sky-200/70 rounded-sm overflow-hidden text-center shadow-xs group"
              >
                <div className="w-full aspect-[4/3] overflow-hidden">
                  <img
                    src={`/ts-${idx + 1}.webp`}
                    alt={`${space.name} 시공 사례`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-slate-900">
                    {space.name}
                  </h3>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 05 시공 과정 */}
      <section className="py-24 bg-[#f0f6fc] text-slate-900">
        <div className="w-full px-4 sm:px-10 lg:px-16">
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
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 relative"
          >
            {ELASTIC_COAT_SERVICE.processSteps.map((step, idx) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 + 0.3 }}
                className="relative flex flex-col justify-between"
              >
                <div className="p-3 bg-[#f0f6fc] flex flex-col justify-start h-full">
                  <div className="w-full aspect-square sm:aspect-square overflow-hidden mb-3 bg-[#f0f6fc] flex items-center justify-center p-1">
                    <img
                      src={`/tsc-${idx + 1}.webp`}
                      alt={`탄성코트 시공 단계 ${step.step} - ${step.title}`}
                      className="w-72 sm:w-full h-72 sm:h-full object-contain"
                      loading="lazy"
                    />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 leading-snug text-center">{step.title}</h3>
                </div>

                {/* Arrow between cards */}
                {idx < ELASTIC_COAT_SERVICE.processSteps.length - 1 && (
                  <>
                    {/* Desktop XL (5 cols in 1 row) */}
                    <div className="hidden xl:flex absolute -right-2.5 top-1/2 -translate-y-1/2 translate-x-1/2 z-10 text-[#1b589f] pointer-events-none">
                      <ArrowRight className="w-5 h-5 stroke-[2.5]" />
                    </div>
                    {/* Desktop LG (3 cols in 2 rows) */}
                    {idx % 3 !== 2 && (
                      <div className="hidden lg:flex xl:hidden absolute -right-2.5 top-1/2 -translate-y-1/2 translate-x-1/2 z-10 text-[#1b589f] pointer-events-none">
                        <ArrowRight className="w-5 h-5 stroke-[2.5]" />
                      </div>
                    )}
                    {/* Tablet SM (2 cols in 3 rows) */}
                    {idx % 2 === 0 && (
                      <div className="hidden sm:flex lg:hidden absolute -right-2.5 top-1/2 -translate-y-1/2 translate-x-1/2 z-10 text-[#1b589f] pointer-events-none">
                        <ArrowRight className="w-5 h-5 stroke-[2.5]" />
                      </div>
                    )}
                    {/* Mobile 1 col (down arrow) */}
                    <div className="flex sm:hidden justify-center py-2 text-[#1b589f]">
                      <ChevronDown className="w-5 h-5" />
                    </div>
                  </>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 06 Before / After */}
      <section className="py-24 bg-[#f0f6fc] text-slate-900">
        <div className="w-full px-4 sm:px-10 lg:px-16">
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

      {/* 06-2 도급업자배상책임보험 안심 보증 */}
      <section className="py-16 sm:py-20 bg-[#f0f6fc] text-slate-900 relative overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="w-full px-4 sm:px-10 lg:px-16"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-14 items-center">
            {/* Left: Insurance Certificate Plaque Image */}
            <div className="md:col-span-5 flex justify-center items-center">
              <div className="relative group max-w-[320px] sm:max-w-[360px] w-full">
                <div className="absolute -inset-2 bg-linear-to-r from-amber-400/20 via-sky-400/20 to-blue-500/20 rounded-2xl blur-xl opacity-75 group-hover:opacity-100 transition duration-500 pointer-events-none" />
                <img
                  src="/mb-1.webp"
                  alt="홈밸런스 메리츠화재 도급업자 배상책임보험 가입 인증서"
                  className="relative z-10 w-full h-auto object-contain drop-shadow-2xl hover:scale-[1.02] transition-transform duration-300 mx-auto"
                />
              </div>
            </div>

            {/* Right: User's Requested Brand Statement */}
            <div className="md:col-span-7 text-center md:text-left">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 leading-snug sm:leading-snug lg:leading-tight tracking-tight">
                <span className="block text-slate-800">공간의 가치를 높이는 일,</span>
                <span className="block text-[#1b589f] mt-1.5">더 깊은 책임감과 정직함으로 시작하겠습니다.</span>
              </h2>
              <p className="mt-3 sm:mt-4 text-sm sm:text-base text-slate-600 font-medium">
                영업배상책임보험으로 안심하고 맡기실 수 있습니다.
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 08 관련 후기 & 09 FAQ */}
      <section className="py-24 bg-[#f0f6fc] text-slate-900">
        <div className="w-full px-4 sm:px-10 lg:px-16">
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
      </section>

      {/* 10 전화 상담 CTA */}
      <section className="py-20 bg-[#f0f6fc] text-slate-900 text-center">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="w-full px-4 sm:px-10 lg:px-16 space-y-6"
        >
          <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            탄성코트 맞춤 상담하세요
          </h2>
          <p className="text-sm text-slate-700 font-medium">
            신축 입주 및 기존 구축 베란다 보수 등 최적의 도료 선택을 도와드립니다.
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
