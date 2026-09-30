import React, { useState } from "react";
import { ImagePlaceholder } from "../common/ImagePlaceholder";
import { ShieldCheck, Sparkles, Cpu, Clock, CheckCircle } from "lucide-react";

export const WhySection: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);

  const pillars = [
    {
      id: "process",
      num: "01",
      title: "체계적인 표준 작업 프로세스",
      subtitle: "Standard Operational Procedure",
      description:
        "작업자의 개인적 숙련도에만 의존하지 않고, 7단계 공정 매뉴얼과 사전 진단 체크리스트를 기반으로 표준화된 시공 품질을 일정하게 산출합니다.",
      details: [
        "사전 현장 마감재 컨디션 진단 및 고객 소통",
        "서랍·걸레받이·배수구 100% 탈거 분해 청소 원칙",
        "자재별 산/염기 중화 세척으로 표면 손상 원천 방지",
      ],
      placeholderLabel: "체계적인 프로세스 현장 이미지",
      className: "why-process-image",
    },
    {
      id: "management",
      num: "02",
      title: "직영 마스터 전담 현장 책임제",
      subtitle: "Direct Master Management",
      description:
        "외주 하도급이나 무자격 일용직 인력 파견을 전면 배제합니다. 본사 기술 아카데미를 수료한 정직원 마스터 팀장이 현장을 책임지고 이끕니다.",
      details: [
        "본사 기술 인증 및 배상책임보험 100% 가입",
        "팀장-팀원 간 밀착 분담을 통한 사각지대 제로화",
        "유니폼 착용 및 금연·정숙 현장 작업 수칙 준수",
      ],
      placeholderLabel: "직영 마스터 현장 관리 이미지",
      className: "why-management-image",
    },
    {
      id: "inspection",
      num: "03",
      title: "고객 동행 100% 대면 검수제",
      subtitle: "Face-to-Face Quality Inspection",
      description:
        "작업 종료 최소 30분 전 고객님께 연락을 드려 현장에서 직접 모든 공간을 함께 점검합니다. 미흡한 구간이 발견되면 현장에서 즉시 수정합니다.",
      details: [
        "구역별 24개 핵심 점검 항목 대면 확인",
        "탈거되었던 서랍장 안쪽 및 창틀 레일 상태 확인",
        "고객 최종 서명 후 작업 완료 및 결제 진행",
      ],
      placeholderLabel: "고객 동행 대면 검수 이미지",
      className: "why-inspection-image",
    },
    {
      id: "equipment",
      num: "04",
      title: "친환경 케미컬 & 산업용 전문 장비",
      subtitle: "Eco-Chemicals & Industrial Tech",
      description:
        "가정용 장비로는 해결할 수 없는 미세 분진과 찌든 때를 위해 독일 명품 카처 고온스팀기, HEPA 집진기, 친환경 인증 중성 약품만을 투입합니다.",
      details: [
        "자극적인 화학 락스 냄새 없는 안전한 중성 케미컬",
        "120℃ 고온 미세 스팀으로 살균 및 기름때 박리",
        "초미세먼지 포집 HEPA 필터 산업용 집진기 운용",
      ],
      placeholderLabel: "전문 장비 및 친환경 약품 이미지",
      className: "why-equipment-image",
    },
    {
      id: "aftercare",
      num: "05",
      title: "안심 사후관리 및 신속 A/S 보증",
      subtitle: "Customer-Centric Warranty",
      description:
        "시공 당일로 관계가 끝나지 않습니다. 작업 후 7일 이내 불편 사항 접수 시 신속하게 현장을 재방문하여 무상 A/S를 제공하는 책임 보증제를 운영합니다.",
      details: [
        "시공 완료 후 7일 이내 무상 A/S 접수 지원",
        "줄눈 및 탄성코트 1년 품질 보증서 발급",
        "전담 고객센터를 통한 원활하고 빠른 피드백",
      ],
      placeholderLabel: "사후관리 보증 시스템 이미지",
      className: "why-aftercare-image",
    },
  ];

  return (
    <section
      id="home-why-section"
      className="py-24 bg-[#f0f6fc] text-slate-900 border-b border-sky-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div><h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
              왜 홈밸런스를 선택하는가
            </h2>
          </div>
          <p className="mt-3 md:mt-0 text-sm text-slate-700 font-medium max-w-md">
            단순 저가 경쟁을 지양하고, 고객이 신뢰할 수 있는 투명하고 과학적인 시공 품질 기준을 고집합니다.
          </p>
        </div>

        {/* Asymmetrical Interactive Pillars Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Pillar List with Big Numbering (7 cols) */}
          <div className="lg:col-span-7 space-y-3">
            {pillars.map((item, index) => {
              const isActive = activeTab === index;
              return (
                <div
                  key={item.id}
                  onClick={() => setActiveTab(index)}
                  className={`p-6 rounded-sm border transition-all duration-200 cursor-pointer hover-card-lift ${
                    isActive
                      ? "bg-white border-[#1b589f] shadow-md"
                      : "bg-white/80 border-sky-100 hover:bg-white hover:border-sky-300"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <span
                        className={`text-xl font-mono font-bold transition-colors ${
                          isActive ? "text-[#1b589f]" : "text-slate-400"
                        }`}
                      >
                        {item.num}
                      </span>
                      <div>
                        <h3 className="text-lg font-bold text-slate-900 tracking-tight">
                          {item.title}
                        </h3>
                        <p className="text-xs font-mono text-slate-500 uppercase tracking-wider mt-0.5">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`text-xs font-mono px-2 py-0.5 rounded border transition-colors ${
                        isActive
                          ? "border-[#1b589f] text-white bg-[#1b589f] font-bold"
                          : "border-sky-200 text-slate-500 bg-sky-50"
                      }`}
                    >
                      {isActive ? "VIEWING" : "SELECT"}
                    </span>
                  </div>

                  {/* Expanded Content when active */}
                  {isActive && (
                    <div className="mt-4 pt-4 border-t border-sky-100 space-y-3 animate-fadeIn">
                      <p className="text-sm text-slate-700 font-medium leading-relaxed">
                        {item.description}
                      </p>
                      <div className="space-y-1.5 pt-1">
                        {item.details.map((d, i) => (
                          <div
                            key={i}
                            className="flex items-center gap-2 text-xs text-slate-700"
                          >
                            <CheckCircle className="w-3.5 h-3.5 text-[#1b589f] shrink-0" />
                            <span>{d}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right: Sticky Preview Card with Selected Pillar Details & Placeholder (5 cols) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="p-4 border border-sky-200/80 bg-white rounded-sm shadow-md space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-sky-100 text-xs font-mono text-slate-500">
                <span>SYSTEM DETAIL · {pillars[activeTab].num}</span>
                <span className="text-[#1b589f] font-semibold">HOME+BALANCE QUALITY ASSURANCE</span>
              </div>

              <div className="hover-image-zoom">
                <ImagePlaceholder
                  label={pillars[activeTab].placeholderLabel}
                  subLabel={`why-standard-0${activeTab + 1}.jpg (1200x800)`}
                  className={pillars[activeTab].className}
                  aspectRatio="aspect-16/10"
                  minHeight="min-h-[220px]"
                  dark={false}
                />
              </div>

              <div className="space-y-2 pt-2">
                <h4 className="text-base font-bold text-slate-900">
                  {pillars[activeTab].title}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  {pillars[activeTab].description}
                </p>
              </div>

              <div className="p-3 bg-sky-50 border border-sky-200/70 rounded text-xs text-[#1b589f] flex items-center gap-2 font-medium">
                <ShieldCheck className="w-4 h-4 text-[#1b589f] shrink-0" />
                <span>체크리스트 기반 100% 현장 검증 시스템</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
