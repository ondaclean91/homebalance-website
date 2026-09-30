import React from "react";
import { motion } from "motion/react";
import { Phone, Calendar, Wrench, CheckCircle, ShieldCheck, ArrowRight } from "lucide-react";
import { PHONE_NUMBER } from "../../config/siteConfig";

export const ProcessSection: React.FC = () => {
  const steps = [
    {
      num: "01",
      title: "유선 상담 및 견적 안내",
      shortTitle: "상담",
      icon: Phone,
      desc: "평수, 주거 형태(신축/구축), 시공 희망 범위 맞춤형 투명 유선 안내",
      detail: `대표전화(${PHONE_NUMBER})로 전문 상담원이 친절히 상담합니다.`,
    },
    {
      num: "02",
      title: "일정 확정 및 사전 안내",
      shortTitle: "일정 확인",
      icon: Calendar,
      desc: "입주일 및 이사 스케줄에 맞춘 최적 작업 일자 배정 및 유의사항 전달",
      detail: "작업 전날 배정된 마스터 팀장이 유선으로 사전 도착 시간 재확인",
    },
    {
      num: "03",
      title: "현장 도착 및 정밀 작업",
      shortTitle: "현장 작업",
      icon: Wrench,
      desc: "전담 마스터 팀 투입, 수납장 탈거 및 전용 장비와 친환경 약품 시공",
      detail: "사전 점검 -> 탈거 -> 건/습식 세척 -> 고온 스팀 살균 순차 진행",
    },
    {
      num: "04",
      title: "고객 동행 대면 검수",
      shortTitle: "검수",
      icon: CheckCircle,
      desc: "작업 완료 30분 전 고객 연락, 현장에서 모든 구역 직접 확인 후 인도",
      detail: "체크리스트 기반 검수 진행, 미흡 부분 발견 시 현장 즉시 재작업",
    },
    {
      num: "05",
      title: "안심 보증 및 사후 관리",
      shortTitle: "사후 관리",
      icon: ShieldCheck,
      desc: "시공 후 7일 이내 무상 A/S 접수 지원 및 정기 공간 케어 가이드 제공",
      detail: "줄눈 및 탄성코트 1년 품질보증서 발급 및 사후 불만족 제로화",
    },
  ];

  return (
    <section
      id="home-process-section"
      className="py-16 bg-white text-slate-900 border-b border-sky-100 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <div>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
              서비스 진행 프로세스
            </h2>
          </div>
        </div>

        {/* Desktop Horizontal Process (hidden on small/medium screens) */}
        <div className="hidden lg:grid grid-cols-5 gap-4 relative">
          {/* Subtle connecting line behind cards */}
          <div className="absolute top-1/4 left-8 right-8 h-0.5 bg-sky-200 -z-0" />

          {steps.map((s, index) => {
            const IconComponent = s.icon;
            return (
              <motion.div
                key={s.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 bg-[#f8fbfe] border border-sky-200/70 rounded-sm p-5 hover:border-sky-300 hover:shadow-md transition-all duration-200 flex flex-col justify-between hover-card-lift"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xl font-mono font-bold text-[#1b589f]">
                      {s.num}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 mb-2">
                    {s.title}
                  </h3>

                  <p className="text-xs text-slate-700 font-medium leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile & Tablet Vertical Timeline */}
        <div className="lg:hidden relative border-l-2 border-sky-200 ml-4 pl-6 space-y-8">
          {steps.map((s, index) => {
            const IconComponent = s.icon;
            return (
              <motion.div
                key={s.num}
                initial={{ opacity: 0, x: -20, y: 20 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="relative group"
              >
                {/* Timeline node */}
                <div className="absolute -left-[35px] top-0 w-8 h-8 rounded-full bg-[#1b589f] text-white flex items-center justify-center font-mono text-xs font-bold shadow-md">
                  {s.num}
                </div>

                <div className="bg-[#f8fbfe] border border-sky-200/70 rounded-sm p-5">
                  <div className="mb-2">
                    <h3 className="text-base font-bold text-slate-900">
                      {s.title}
                    </h3>
                  </div>

                  <p className="text-xs text-slate-700 font-medium leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
