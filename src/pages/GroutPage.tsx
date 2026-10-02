import React, { useState } from "react";
import { motion } from "framer-motion";
import { ImagePlaceholder } from "../components/common/ImagePlaceholder";
import { PhoneCtaButton } from "../components/common/PhoneCtaButton";
import { GROUT_SERVICE } from "../data/services";
import { FaqItem, PageId, ReviewItem } from "../types";
import { Check, ChevronDown, Sparkles, Shield, ArrowRight } from "lucide-react";

interface GroutPageProps {
  onNavigate: (page: PageId) => void;
  onSelectReview: (review: ReviewItem) => void;
}

const GROUT_PAGE_FAQS: FaqItem[] = [
  {
    id: "grout-faq-1",
    category: "grout",
    categoryLabel: "줄눈시공",
    question: "줄눈시공은 입주 전 언제 진행하는 것이 가장 좋은가요?",
    answer:
      "줄눈시공은 입주청소 '이전'에 진행하시는 것이 가장 이상적입니다. 기존 백시멘트를 정밀하게 파내는 V커팅 과정에서 미세한 분진이 발생하므로, 줄눈 시공 후 최소 24시간 동안 완전히 경화시킨 다음 입주청소를 진행하시면 가장 깔끔하고 완벽한 상태로 입주하실 수 있습니다.",
  },
  {
    id: "grout-faq-2",
    category: "grout",
    categoryLabel: "줄눈시공",
    question: "시공 후 물 사용 및 출입은 언제부터 가능한가요?",
    answer:
      "시공 완료 후 약 6~8시간이 지나면 표면 경화가 이루어져 가벼운 보행은 가능합니다. 다만, 줄눈제가 타일 틈새 깊숙이 100% 완전 경화되기 위해서는 최소 24시간 동안 물 사용을 피해주셔야 합니다. (겨울철이나 습한 환경의 경우 약 36시간 건조 권장)",
  },
  {
    id: "grout-faq-3",
    category: "grout",
    categoryLabel: "줄눈시공",
    question: "현재 거주 중인 집이나 오래된 구축 아파트도 시공이 가능한가요?",
    answer:
      "네, 거주 중인 세대나 10년 이상 된 구축 아파트도 모두 시공 가능합니다. 백시멘트가 단단하게 굳어있거나 오염이 심한 경우 전용 전동 툴을 사용하여 정밀 V커팅 및 틈새 유분/수분 제거 작업을 꼼꼼히 거친 후 시공하므로 신축과 동일한 수준의 고품질 마감을 완성해 드립니다.",
  },
  {
    id: "grout-faq-4",
    category: "grout",
    categoryLabel: "줄눈시공",
    question: "줄눈 색상은 현장에서 직접 보고 선택할 수 있나요?",
    answer:
      "네, 시공 당일 전문 마스터가 최고급 친환경 안료 샘플북(스노우 화이트, 실버, 다크 그레이, 누드 베이지, 골드 등)을 직접 지참하여 방문합니다. 고객님의 욕실 및 현관 타일 색상, 조명 톤에 맞춰 직접 타일에 대어보신 후 가장 마음에 드는 최적의 컬러를 현장에서 결정하실 수 있습니다.",
  },
  {
    id: "grout-faq-5",
    category: "grout",
    categoryLabel: "줄눈시공",
    question: "줄눈 시공 후 일상적인 청소 및 유지 관리는 어떻게 하나요?",
    answer:
      "홈밸런스의 프리미엄 폴리아스파틱/에폭시 줄눈제는 표면에 오염 방지 유리막 코팅층이 형성되어 곰팡이와 물때가 침투하지 못합니다. 락스나 철수세미 같은 강한 약품이나 거친 도구를 쓰실 필요 없이, 부드러운 스펀지와 중성세제 물청소만으로도 항상 새것 같은 깨끗함을 유지하실 수 있습니다.",
  },
  {
    id: "grout-faq-6",
    category: "grout",
    categoryLabel: "줄눈시공",
    question: "시공 후 A/S 기간과 보증 범위는 어떻게 되나요?",
    answer:
      "홈밸런스는 최고급 정품 원료와 전문 직영 시공팀의 정밀 작업을 바탕으로 시공일로부터 1년간 무상 품질보증(A/S)을 제공합니다. 시공 후 들뜸, 갈라짐, 탈락 등 제품 및 시공상 하자가 발생할 경우 본사 고객센터를 통해 신속하게 무상 보수 및 재시공을 처리해 드립니다.",
  },
];

export const GroutPage: React.FC<GroutPageProps> = ({
  onNavigate,
  onSelectReview,
}) => {
  const [faqOpenId, setFaqOpenId] = useState<string | null>(GROUT_PAGE_FAQS[0]?.id || null);
  const [groutCaseIndex, setGroutCaseIndex] = useState<number>(0);

  return (
    <main id="grout-page-content" className="w-full bg-white text-slate-900">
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
                타일의 품격을 완성하는
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
                className="text-blue-100 mt-2"
              >
                프리미엄 줄눈시공
              </motion.div>
            </h1>
            
          </div>
        </div>
      </section>

      {/* 01-2 왜 줄눈시공이 필요할까요? */}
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
              왜 줄눈시공이 필요할까요?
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
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              { title: "오염과 변색 방지", desc: "타일 사이에 때, 물때, 곰팡이가 스며드는 것을 줄여 깔끔한 상태를 오래 유지할 수 있습니다." },
              { title: "청소 및 관리가 편리", desc: "일반 백시멘트보다 오염이 덜 달라붙어 욕실, 주방, 베란다 등의 청소가 훨씬 쉬워집니다." },
              { title: "곰팡이·세균 번식 감소", desc: "수분이 쉽게 스며들지 않아 습한 공간에서 발생하기 쉬운 곰팡이와 세균 번식을 줄이는 데 도움이 됩니다." },
              { title: "공간의 완성도 향상", desc: "줄눈 색상과 마감에 따라 타일이 더욱 선명하고 고급스럽게 보여 인테리어 효과를 높일 수 있습니다." },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                variants={{
                  hidden: { opacity: 0, y: 35 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
                }}
                className="bg-[#f8fbfe] p-6 border border-sky-200/70 rounded-sm space-y-3 text-slate-900 shadow-xs hover:border-sky-300 transition-colors"
              >
                <h3 className="text-lg font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-700 font-medium leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 03 주요 시공 공간 */}
      <section className="py-24 bg-[#f0f6fc] text-slate-900">
        <div className="w-full px-4 sm:px-10 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-center mb-14"
          >
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 text-center">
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
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {GROUT_SERVICE.spaces.map((space, idx) => (
              <motion.div
                key={space.name}
                variants={{
                  hidden: { opacity: 0, y: 35 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
                }}
                className="bg-[#f8fbfe] border border-sky-200/70 rounded-none text-slate-900 shadow-xs flex flex-col group overflow-hidden"
              >
                <div className="overflow-hidden aspect-4/3 relative bg-slate-100 border-b border-sky-100">
                  <img
                    src={`/jk-${idx + 1}.webp`}
                    alt={`${space.name} 줄눈 시공 대표 사진`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-5 text-center">
                  <h3 className="text-base font-bold text-slate-900">
                    {space.name}
                  </h3>
                </div>
                </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 02 시공 과정 */}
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
              간단히 보는 줄눈 시공 프로세스
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-5 relative"
          >
            {GROUT_SERVICE.processSteps.map((step, idx) => (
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
                      src={`/jn-${idx + 1}.webp`}
                      alt={`줄눈 시공 단계 ${step.step} - ${step.title}`}
                      className="w-72 sm:w-full h-72 sm:h-full object-contain"
                      loading="lazy"
                    />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 leading-snug text-center">{step.title}</h3>
                </div>

                {/* Arrow between cards */}
                {idx < GROUT_SERVICE.processSteps.length - 1 && (
                  <>
                    {/* Desktop XL (6 cols in 1 row) */}
                    <div className="hidden xl:flex absolute -right-2.5 top-1/2 -translate-y-1/2 translate-x-1/2 z-10 text-[#1b589f] pointer-events-none">
                      <ArrowRight className="w-5 h-5 stroke-[2.5]" />
                    </div>
                    {/* Desktop LG (3 cols in 2 rows, for col 1 & 2) */}
                    {idx % 3 !== 2 && (
                      <div className="hidden lg:flex xl:hidden absolute -right-2.5 top-1/2 -translate-y-1/2 translate-x-1/2 z-10 text-[#1b589f] pointer-events-none">
                        <ArrowRight className="w-5 h-5 stroke-[2.5]" />
                      </div>
                    )}
                    {/* Tablet SM (2 cols in 3 rows, for col 1) */}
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
            className="mb-12 text-center"
          >
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
              어떤 차이가 있을까요?
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >

          {/* Top Case Tab Buttons */}
          <div className="flex justify-center items-center gap-3 sm:gap-4 mb-10">
            {[
              { label: "바닥", idx: 0 },
              { label: "벽면", idx: 1 },
              { label: "현관", idx: 2 },
            ].map((tab) => {
              const isActive = groutCaseIndex === tab.idx;
              return (
                <button
                  key={tab.idx}
                  onClick={() => setGroutCaseIndex(tab.idx)}
                  className={`px-6 sm:px-10 py-3 rounded-none text-sm sm:text-base font-bold cursor-pointer ${
                    isActive
                      ? "bg-[#e8f2fc] text-[#1b589f] border-2 border-[#1b589f] shadow-xs"
                      : "bg-white text-slate-700 border-2 border-slate-300 hover:border-slate-400 hover:bg-slate-50"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Side-by-Side Comparison Container matching the uploaded image */}
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-0">
            {/* Before Image */}
            <div className="relative rounded-none overflow-hidden shadow-lg border border-slate-300/80 bg-slate-900 aspect-square">
              {groutCaseIndex === 0 ? (
                <img
                  src="/i-1.webp"
                  alt="줄눈 시공 전 바닥 Before"
                  className="w-full h-full object-cover"
                />
              ) : groutCaseIndex === 1 ? (
                <img
                  src="/i-3.webp"
                  alt="줄눈 시공 전 벽면 Before"
                  className="w-full h-full object-cover"
                />
              ) : (
                <img
                  src="/i-5.webp"
                  alt="줄눈 시공 전 현관 Before"
                  className="w-full h-full object-cover"
                />
              )}
              <div className="absolute bottom-4 left-4 z-20">
                <span className="px-4 py-1.5 bg-neutral-900/90 text-white font-mono font-extrabold text-xs sm:text-sm tracking-wider uppercase shadow-md border border-neutral-700">
                  BEFORE
                </span>
              </div>
            </div>

            {/* After Image */}
            <div className="relative rounded-none overflow-hidden shadow-lg border border-sky-300/80 bg-slate-900 aspect-square">
              {groutCaseIndex === 0 ? (
                <img
                  src="/i-2.webp"
                  alt="줄눈 시공 후 바닥 After"
                  className="w-full h-full object-cover"
                />
              ) : groutCaseIndex === 1 ? (
                <img
                  src="/i-4.webp"
                  alt="줄눈 시공 후 벽면 After"
                  className="w-full h-full object-cover"
                />
              ) : (
                <img
                  src="/i-6.webp"
                  alt="줄눈 시공 후 현관 After"
                  className="w-full h-full object-cover"
                />
              )}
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

      {/* 05 줄눈 컬러 샘플 */}
      <section className="py-24 bg-[#f0f6fc] text-slate-900">
        <div className="w-full px-4 sm:px-10 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-center mb-14"
          >
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
              줄눈 색상은 어떤게 좋을까요?
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 sm:gap-6">
              {[ 
                { name: "스노우 화이트", hex: "#FFFAFA", bg: "bg-[#FFFAFA]", darkText: true },
                { name: "화이트 실버", hex: "#E8ECEC", bg: "bg-[#E8ECEC]", darkText: true },
                { name: "아이보리", hex: "#FFFFF0", bg: "bg-[#FFFFF0]", darkText: true },
                { name: "다크 그레이", hex: "#A9A9A9", bg: "bg-[#A9A9A9]", darkText: false },
                { name: "빈티지 실버", hex: "#C3B9AC", bg: "bg-[#C3B9AC]", darkText: false },
              ].map((color) => (
                <div key={color.name} className="relative aspect-[4/5] w-full shadow-md overflow-hidden border border-slate-100 group">
                  <div className={`absolute inset-0 ${color.bg} transition-transform duration-500 group-hover:scale-110`} />
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center z-10">
                    <span className={`block text-base sm:text-lg font-bold leading-tight ${color.darkText ? 'text-slate-900' : 'text-white'}`}>
                      {color.name}
                    </span>
                    <span className={`block text-[10px] sm:text-xs font-mono mt-1.5 uppercase tracking-wider opacity-80 ${color.darkText ? 'text-slate-600' : 'text-white/90'}`}>
                      {color.hex}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 text-center">
              <p className="text-sm sm:text-base text-slate-500 font-medium">
                · 샘플 외 여러 색상이 있으니 상담을 통해 결정하세요.
              </p>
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



      {/* 09 FAQ - 줄눈시공 핵심 질문 */}
      <section className="py-24 bg-[#f0f6fc] text-slate-900">
        <div className="w-full px-4 sm:px-10 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 text-center">
              줄눈시공 핵심 질문
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="space-y-3"
          >
            {GROUT_PAGE_FAQS.map((faq) => {
              const isOpen = faqOpenId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="border border-sky-200/70 rounded-sm overflow-hidden shadow-xs bg-white"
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
            줄눈 시공 상담 안내
          </h2>
          <p className="text-sm text-slate-700 font-medium">
            시공 구역(욕실, 현관, 베란다)에 따른 정확한 견적을 안내해 드립니다.
          </p>
          <div className="pt-2">
            <PhoneCtaButton
              label="줄눈시공 상담 전화하기"
              size="lg"
              variant="primary"
            />
          </div>
        </motion.div>
      </section>
    </main>
  );
};
