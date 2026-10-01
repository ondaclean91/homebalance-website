import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { ImagePlaceholder } from "../components/common/ImagePlaceholder";
import { PhoneCtaButton } from "../components/common/PhoneCtaButton";
import { VideoShowcaseSection } from "../components/home/VideoShowcaseSection";
import { CleaningQuoteFormSection } from "../components/cleaning/CleaningQuoteFormSection";
import { CLEANING_SERVICES } from "../data/services";
import { INITIAL_REVIEWS } from "../data/reviews";
import { FAQ_DATA } from "../data/faq";
import { PageId, ReviewItem, InquiryItem } from "../types";
import { Check, ChevronDown, Sparkles, ArrowRight, ShieldCheck, CheckCircle2, Leaf, BadgePercent, Users, Search, Flame, Clock, ChevronLeft, ChevronRight, Image as ImageIcon } from "lucide-react";

import kitchenZoneImg from "../assets/images/kitchen_zone_photo_1790563178091.jpg";
import livingZoneImg from "../assets/images/living_zone_photo_1790563193240.jpg";
import bedZoneImg from "../assets/images/bed_zone_photo_1790563205478.jpg";
import bathZoneImg from "../assets/images/bath_zone_photo_1790563219709.jpg";
import balconyZoneImg from "../assets/images/balcony_zone_photo_1790563240370.jpg";
import entranceZoneImg from "../assets/images/entrance_zone_photo_1790563254003.jpg";

interface SpaceTabItem {
  id: string;
  name: string;
  image: string;
  items: string[];
  // 3D plan position (percentage)
  pinX: number;
  pinY: number;
}

const SPACE_SCOPE_TABS: SpaceTabItem[] = [
  {
    id: "kitchen",
    name: "주방",
    image: "/c-1.webp",
    items: ["싱크대", "가스레인지", "레인지후드", "후드필터", "수납장 내부", "타일 벽면"],
    pinX: 23,
    pinY: 33,
  },
  {
    id: "entrance",
    name: "현관",
    image: "/c-2.webp",
    items: ["신발장", "현관(내/외부)", "수납장", "중문", "거울", "펜트리"],
    pinX: 48,
    pinY: 18,
  },
  {
    id: "balcony",
    name: "베란다",
    image: "/c-3.webp",
    items: ["유리창", "창틀", "바닥", "배수구", "샷시", "수납공간"],
    pinX: 52,
    pinY: 82,
  },
  {
    id: "bathroom",
    name: "화장실",
    image: "/c-4.webp",
    items: ["환풍기", "유리파티션", "세면대", "샤워부스", "욕조", "수납장", "배수구", "거울", "변기", "휴지걸이"],
    pinX: 38,
    pinY: 20,
  },
  {
    id: "bedroom",
    name: "방/침실",
    image: "/c-5.webp",
    items: ["붙박이장", "수납장", "아트월벽타일", "콘센트/스위치", "몰딩", "방문", "전등"],
    pinX: 74,
    pinY: 38,
  },
  {
    id: "living",
    name: "거실",
    image: "/c-6.webp",
    items: ["유리창", "창틀", "벽면", "천장", "몰딩", "바닥"],
    pinX: 43,
    pinY: 62,
  },
];

interface PromiseItem {
  num: string;
  title: string;
  desc: string;
  icon: typeof Leaf;
}

const PROMISE_ITEMS: PromiseItem[] = [
  {
    num: "01",
    title: "친환경세제",
    desc: "인체에 무해하고 자극이 적은 프리미엄 친환경 전용 약품만을 사용하여 가족의 건강과 자재 수명을 보호합니다.",
    icon: Leaf,
  },
  {
    num: "02",
    title: "불합리한 추가요금 없음",
    desc: "사전 고지된 견적 기준을 철저히 준수하며 현장에서 이유 없는 부당한 추가 비용을 일체 요구하지 않습니다.",
    icon: BadgePercent,
  },
  {
    num: "03",
    title: "직영 팀 방문",
    desc: "외주 하청이나 일용직이 아닌, 엄격한 자체 교육과 시공 매뉴얼을 이수한 본사 직영 전문 팀이 직접 책임 시공합니다.",
    icon: Users,
  },
  {
    num: "04",
    title: "눈에 보이지 않는 곳까지",
    desc: "서랍장 탈거, 배수구 트랩 분해, 걸레받이 하부, 전등 갓 내부 등 일상에서 닿지 않는 사각지대까지 정밀 케어합니다.",
    icon: Search,
  },
  {
    num: "05",
    title: "스팀으로 살균",
    desc: "고온·고압 전문 스팀 장비로 주방 싱크볼, 배수구, 욕실 수전 등의 유해 세균과 찌든 때를 99.9% 멸균 소독합니다.",
    icon: Flame,
  },
  {
    num: "06",
    title: "7일 이내 무상 A/S",
    desc: "시공 후 미흡한 점이 발견될 경우 접수일 기준 7일 이내 무상으로 신속하게 방문하여 재케어를 보장합니다.",
    icon: Clock,
  },
];

interface CleaningPageProps {
  initialSubId?: string; // 'movein' | 'relocation' | 'residence'
  onNavigate: (page: PageId) => void;
  onSelectReview: (review: ReviewItem) => void;
  onAddInquiry?: (inquiry: InquiryItem) => void;
}

const TEN_CLEANING_REVIEWS: ReviewItem[] = [
  {
    id: "rev-clean-01",
    title: "신축 아파트 입주 전 걱정했던 시멘트 분진까지 완벽하게 잡혔습니다.",
    serviceType: "입주청소",
    region: "서울 강남구 개포동",
    dwellingType: "신축 34평형 아파트",
    content: "사전점검 때 몰딩과 서랍장 안쪽에 하얗게 쌓여있던 공사 분진 때문에 아이 호흡기가 많이 걱정되었는데, 서랍과 환풍기, 배수구까지 전부 탈거해서 완벽하게 청소해주셨습니다. 대면 검수 시 설명도 체계적이고 대만족입니다.",
    satisfactionPoints: ["서랍장 100% 탈거 흡진", "친환경 중성 세제 마감", "대면 검수 체크리스트"],
    thumbnail: "review-thumb-gaepo-34",
    images: ["review-detail-01"],
    createdAt: "2026-03-12",
    isVisible: true,
    featured: true,
    rating: 5,
  },
  {
    id: "rev-clean-02",
    title: "구축 아파트 주방 기름때와 욕실 물때가 새집처럼 복원됐어요.",
    serviceType: "이사청소",
    region: "경기 성남시 분당구",
    dwellingType: "구축 28평형 아파트",
    content: "10년 넘은 아파트로 이사하게 되어 렌지후드와 욕실 타일 오염이 심각했는데, 고온 스팀과 친환경 세제로 기름때를 말끔히 제거해주셨습니다. 락스 냄새 없이 피톤치드 향이 은은해서 감동했습니다.",
    satisfactionPoints: ["120℃ 고온 스팀 살균", "후드 필터 기름때 완전 박리", "무독성 피톤치드 코팅"],
    thumbnail: "review-thumb-bundang-28",
    images: ["review-detail-04"],
    createdAt: "2026-03-08",
    isVisible: true,
    featured: true,
    rating: 5,
  },
  {
    id: "rev-clean-03",
    title: "이사 직전 거주청소 맡겼는데 벽지와 몰딩 먼지까지 완벽 제거!",
    serviceType: "이사청소",
    region: "서울 강서구 마곡동",
    dwellingType: "33평형 아파트",
    content: "구축 아파트라 묵은때가 걱정이었는데 구석구석 스팀 청소로 새집처럼 만들어주셨습니다. 붙박이장 안쪽과 샷시 틈새까지 손길이 안 닿은 곳이 없네요.",
    satisfactionPoints: ["고온 스팀 살균", "친환경 세제 사용"],
    thumbnail: "review-thumb-magok",
    images: ["review-detail-01"],
    createdAt: "2026-02-28",
    isVisible: true,
    featured: true,
    rating: 5,
  },
  {
    id: "rev-clean-04",
    title: "아이 키우는 집이라 거주청소 망설였는데 가구 보양부터 세심함이 달랐습니다.",
    serviceType: "거주청소",
    region: "서울 마포구 공덕동",
    dwellingType: "거주 32평형 아파트",
    content: "살면서 청소를 맡기는 거라 짐이 망가지지 않을까 걱정했는데 비닐 보양부터 철저히 해주셨습니다. 평소 손 닿지 않던 천장 몰딩과 에어컨 상단까지 꼼꼼히 청소해주셨습니다.",
    satisfactionPoints: ["가전/가구 정밀 보양", "보이지 않는 사각지대 케어", "자극 없는 친환경 세제"],
    thumbnail: "review-thumb-mapo-32",
    images: ["review-detail-10"],
    createdAt: "2026-02-14",
    isVisible: true,
    featured: false,
    rating: 5,
  },
  {
    id: "rev-clean-05",
    title: "입주청소부터 사후 A/S까지 모든 과정이 감동이었습니다.",
    serviceType: "입주청소",
    region: "서울 서초구 반포동",
    dwellingType: "40평형 아파트",
    content: "대기업 서비스보다 더 체계적이고 친절한 응대에 가족 모두 대만족했습니다. 시공 후 작은 부분까지 책임지고 확인해주시는 태도에 신뢰가 갑니다.",
    satisfactionPoints: ["체계적 대면 검수", "친절한 응대", "안심 A/S"],
    thumbnail: "review-thumb-banpo",
    images: ["review-detail-04"],
    createdAt: "2026-02-10",
    isVisible: true,
    featured: true,
    rating: 5,
  },
  {
    id: "rev-clean-06",
    title: "창틀 찌든 때와 방충망 먼지까지 새것처럼 깨끗하게 닦아주셨어요.",
    serviceType: "입주청소",
    region: "경기 수원시 영통구",
    dwellingType: "34평형 아파트",
    content: "외부 먼지로 새까맣게 변했던 창틀 하부 레일과 방충망 틈새를 전용 노즐로 깔끔하게 청소해주셨습니다. 창밖 시야가 훤하게 트여서 기분까지 상쾌해졌습니다.",
    satisfactionPoints: ["창틀 레일 정밀 세척", "고압 흡진", "방충망 케어"],
    thumbnail: "review-thumb-suwon-34",
    images: ["review-detail-05"],
    createdAt: "2026-02-05",
    isVisible: true,
    featured: true,
    rating: 5,
  },
  {
    id: "rev-clean-07",
    title: "욕실 배수구, 환풍기 탈거 청소와 피톤치드 코팅에 대만족합니다.",
    serviceType: "입주청소",
    region: "인천 연수구 송도동",
    dwellingType: "29평형 아파트",
    content: "욕실 수전의 하얀 물때와 배수구 깊숙한 곳의 오염까지 전부 분해 세척해주셨습니다. 청소 끝난 뒤 무료로 시공해주신 피톤치드 연무 덕분에 숲속 같은 향이 납니다.",
    satisfactionPoints: ["배수구/환풍기 완전 분해", "욕실 수전 스케일링", "피톤치드 연무"],
    thumbnail: "review-thumb-songdo-29",
    images: ["review-detail-08"],
    createdAt: "2026-01-28",
    isVisible: true,
    featured: true,
    rating: 5,
  },
  {
    id: "rev-clean-08",
    title: "주방 상하부장 안쪽 깊숙한 공사 분진까지 꼼꼼히 흡진해주셨네요.",
    serviceType: "입주청소",
    region: "경기 하남시 미사동",
    dwellingType: "신축 34평형 아파트",
    content: "새 아파트라 싱크대 하부 걸레받이를 열어보니 공사 자재와 분진이 가득했는데, 팀장님께서 산업용 헤파필터 청소기로 전부 흡진하고 닦아주셔서 정말 안심되었습니다.",
    satisfactionPoints: ["싱크대 걸레받이 탈거", "헤파필터 진공 흡진", "서랍장 내부 케어"],
    thumbnail: "review-thumb-hanam-34",
    images: ["review-detail-11"],
    createdAt: "2026-01-20",
    isVisible: true,
    featured: true,
    rating: 5,
  },
  {
    id: "rev-clean-09",
    title: "오래된 빌라 이사청소였는데 곰팡이 냄새 하나 없이 쾌적해졌습니다.",
    serviceType: "이사청소",
    region: "서울 은평구 불광동",
    dwellingType: "24평형 다세대 빌라",
    content: "연식이 있는 집이라 베란다와 창틀 실리콘 쪽에 곰팡이가 피어있어 막막했는데, 전용 약품과 스팀으로 싹 지워주셨습니다. 도배 장판 새로 한 것처럼 깨끗합니다.",
    satisfactionPoints: ["실리콘 곰팡이 박멸", "베란다 타일 고압 세척", "탈취 케어"],
    thumbnail: "review-thumb-bulgwang",
    images: ["review-detail-06"],
    createdAt: "2026-01-12",
    isVisible: true,
    featured: false,
    rating: 5,
  },
  {
    id: "rev-clean-10",
    title: "체계적인 대면 검수와 체크리스트 설명 덕분에 안심하고 입주했습니다.",
    serviceType: "입주청소",
    region: "경기 화성시 동탄동",
    dwellingType: "신축 38평형 아파트",
    content: "청소 완료 30분 전에 연락 주셔서 현장에서 구역별 체크리스트를 보며 함께 확인했습니다. 하자 체크까지 꼼꼼하게 도와주셔서 입주 준비에 큰 도움이 되었습니다.",
    satisfactionPoints: ["사전 도착 알림", "구역별 체크리스트 검수", "세대 하자 무상 체크"],
    thumbnail: "review-thumb-dongtan-38",
    images: ["review-detail-07"],
    createdAt: "2026-01-05",
    isVisible: true,
    featured: true,
    rating: 5,
  },
];

interface FadeUpOnScrollProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "span";
}

const FadeUpOnScroll: React.FC<FadeUpOnScrollProps> = ({
  children,
  className = "",
  delay = 0,
  as: Component = "div",
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = domRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Component
      ref={domRef as any}
      style={{
        transitionDelay: delay ? `${delay}ms` : undefined,
      }}
      className={`transition-all duration-700 ease-out transform ${
        isVisible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-10 motion-reduce:opacity-100 motion-reduce:translate-y-0"
      } ${className}`}
    >
      {children}
    </Component>
  );
};

export const CleaningPage: React.FC<CleaningPageProps> = ({
  initialSubId,
  onNavigate,
  onSelectReview,
  onAddInquiry,
}) => {
  const [selectedTypeIndex, setSelectedTypeIndex] = useState(
    initialSubId === "relocation" ? 1 : initialSubId === "residence" ? 2 : 0
  );

  useEffect(() => {
    if (initialSubId === "movein") setSelectedTypeIndex(0);
    else if (initialSubId === "relocation") setSelectedTypeIndex(1);
    else if (initialSubId === "residence") setSelectedTypeIndex(2);
  }, [initialSubId]);

  const currentComparison = CLEANING_SERVICES.comparisons[selectedTypeIndex];
  const cleaningFaqs = FAQ_DATA.filter((f) => f.category === "cleaning");
  const cleaningReviews = INITIAL_REVIEWS.filter(
    (r) =>
      r.serviceType === "입주청소" ||
      r.serviceType === "이사청소" ||
      r.serviceType === "거주청소"
  );

  const [faqOpenId, setFaqOpenId] = useState<string | null>(cleaningFaqs[0]?.id || null);
  const [activeSpaceTabId, setActiveSpaceTabId] = useState<string>("kitchen");
  const [activeBeforeAfterTab, setActiveBeforeAfterTab] = useState<string>("window");
  const promisesScrollRef = useRef<HTMLDivElement>(null);
  const isAdjustingScroll = useRef(false);
  const [isAutoScrollPaused, setIsAutoScrollPaused] = useState(false);

  // Initialize scroll position to middle set on mount
  useEffect(() => {
    const el = promisesScrollRef.current;
    if (el) {
      // Small delay to ensure children layout is calculated
      const timer = setTimeout(() => {
        if (el) {
          const singleSetWidth = el.scrollWidth / 3;
          el.scrollLeft = singleSetWidth;
        }
      }, 50);
      return () => clearTimeout(timer);
    }
  }, []);

  // Seamless infinite loop scroll handler
  const handlePromisesScroll = () => {
    const el = promisesScrollRef.current;
    if (!el || isAdjustingScroll.current) return;

    const singleSetWidth = el.scrollWidth / 3;
    if (singleSetWidth <= 0) return;

    // If scrolled near left boundary, jump right by singleSetWidth
    if (el.scrollLeft <= 10) {
      isAdjustingScroll.current = true;
      el.scrollLeft += singleSetWidth;
      setTimeout(() => {
        isAdjustingScroll.current = false;
      }, 50);
    }
    // If scrolled near right boundary, jump left by singleSetWidth
    else if (el.scrollLeft >= singleSetWidth * 2 - 10) {
      isAdjustingScroll.current = true;
      el.scrollLeft -= singleSetWidth;
      setTimeout(() => {
        isAdjustingScroll.current = false;
      }, 50);
    }
  };

  const scrollPromises = useCallback((direction: "left" | "right") => {
    const el = promisesScrollRef.current;
    if (!el) return;

    const singleSetWidth = el.scrollWidth / 3;
    const firstCard = el.firstElementChild as HTMLElement | null;
    const cardStep = firstCard ? firstCard.offsetWidth + 24 : 420;

    // Pre-check boundary before animating so it loops infinitely without hitting wall
    if (direction === "left" && el.scrollLeft <= cardStep) {
      el.scrollLeft += singleSetWidth;
    } else if (direction === "right" && el.scrollLeft >= singleSetWidth * 2 - cardStep) {
      el.scrollLeft -= singleSetWidth;
    }

    el.scrollBy({
      left: direction === "left" ? -cardStep : cardStep,
      behavior: "smooth",
    });
  }, []);

  // 3-second automatic sideways moving effect (pauses when hovered/touched)
  useEffect(() => {
    if (isAutoScrollPaused) return;

    const interval = setInterval(() => {
      scrollPromises("right");
    }, 3000);

    return () => clearInterval(interval);
  }, [isAutoScrollPaused, scrollPromises]);

  const currentSpaceTab =
    SPACE_SCOPE_TABS.find((t) => t.id === activeSpaceTabId) || SPACE_SCOPE_TABS[0];

  return (
    <main id="cleaning-page-content" className="w-full bg-white text-slate-900">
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
                더이상 고민하지 마세요
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
                className="text-blue-100 mt-2"
              >
                우리는 자신있어요
              </motion.div>
            </h1>
          </div>
        </div>
      </section>

      <FadeUpOnScroll delay={720}>
        <VideoShowcaseSection title="고객이 전하는 홈밸런스의 가치" />
      </FadeUpOnScroll>

      {/* 공간별 맞춤 청소 케어 구조 및 입체 플랜 */}
      <section className="py-20 bg-[#f0f6fc]">
        <FadeUpOnScroll>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                홈밸런스 청소 범위
              </h2>
            </div>

            <div className="max-w-5xl mx-auto">
              {/* 3D Floorplan with dynamic pointer arrow */}
              <div className="relative rounded-none overflow-hidden bg-[#f0f6fc] mt-10 sm:mt-0 mb-16 select-none">
                <img
                  src="/b-1.webp"
                  alt="홈밸런스 청소 범위 3D 입체 투시도"
                  className="w-full h-auto object-contain mx-auto block"
                  loading="lazy"
                />

                {/* Dynamic pointer arrow targeting active space */}
                {currentSpaceTab && (
                  <div
                    className="absolute pointer-events-none transition-all duration-500 ease-out z-20 flex flex-col items-center -translate-x-1/2 -translate-y-full"
                    style={{
                      left: `${currentSpaceTab.pinX}%`,
                      // Move pointer slightly down on mobile if it hits top edge (using a simplified clamp)
                      top: `max(10%, ${currentSpaceTab.pinY}%)`,
                    }}
                  >
                    {/* Space Badge */}
                    <div className={`bg-[#1b589f] text-white text-[10px] sm:text-sm font-extrabold px-2 sm:px-3 py-1 sm:py-1.5 shadow-lg flex items-center gap-1 border border-white tracking-tight animate-bounce ${
                      (currentSpaceTab.id === 'entrance' || currentSpaceTab.id === 'bathroom') ? 'flex-row-reverse' : ''
                    }`}>
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-300 animate-ping inline-block" />
                      <span>{currentSpaceTab.name}</span>
                    </div>

                    {/* Downward Arrow - Hidden on mobile */}
                    <div className="hidden sm:block w-0 h-0 border-x-6 sm:border-x-[8px] border-x-transparent border-t-[10px] sm:border-t-[12px] border-t-[#1b589f] -mt-[1px] drop-shadow-md" />

                    {/* Pulsing Beacon Ground Ring - Hidden on mobile */}
                    <div className="hidden sm:relative -mt-1 w-4 h-4 sm:w-6 sm:h-6 sm:flex items-center justify-center">
                      <span className="absolute w-4 h-4 sm:w-6 sm:h-6 rounded-full bg-[#1b589f]/40 animate-ping" />
                      <span className="relative w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 rounded-full bg-[#1b589f] border-2 border-white shadow-md" />
                    </div>
                  </div>
                )}
              </div>

              {/* Interactive Scope Details Matching Design Mockup */}
              <div className="pt-6 border-t border-slate-100">
                {/* Category Pills: 주방, 거실, 안방, 화장실, 베란다, 현관 */}
                <div className="flex flex-wrap justify-center sm:justify-start items-center gap-2.5 sm:gap-3 mb-8">
                  {SPACE_SCOPE_TABS.map((tab) => {
                    const isActive = activeSpaceTabId === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveSpaceTabId(tab.id)}
                        className={`px-5 py-2 rounded-none text-sm font-medium transition-all cursor-pointer ${
                          isActive
                            ? "bg-[#eaf3fc] text-[#1b589f] border border-[#1b589f] font-bold shadow-xs"
                            : "bg-white text-slate-700 border border-slate-300 hover:border-slate-400 hover:bg-slate-50"
                        }`}
                      >
                        {tab.name}
                      </button>
                    );
                  })}
                </div>

                {/* Main Content: Left Image + Right 2-column Checkmark Cards */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                  {/* Left: Space Zone Image with sharp rectangular corners */}
                  <div className="lg:col-span-6 flex flex-col">
                    <div className="relative rounded-none overflow-hidden shadow-md border border-slate-200/80 bg-[#f0f6fc] aspect-4/3 w-full h-full min-h-[300px]">
                      <img
                        src={currentSpaceTab.image}
                        alt={`${currentSpaceTab.name} 청소 범위 예시 사진`}
                        className="w-full h-full object-cover rounded-none"
                        loading="lazy"
                      />
                    </div>
                  </div>

                  {/* Right: 2-column Checkmark Cards with sharp rectangular corners, tightened vertical gap & balanced width */}
                  <div className="lg:col-span-6 flex flex-col justify-center h-full">
                    <div className="grid grid-cols-2 gap-x-3 sm:gap-x-5 gap-y-3.5">
                      {currentSpaceTab.items.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-2.5 sm:gap-3.5 bg-white border border-slate-200/90 rounded-none px-3 sm:px-4 py-3 shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-md hover:border-sky-300 transition-all w-full"
                        >
                          <div className="w-5 h-5 rounded-none bg-[#1b589f] flex items-center justify-center text-white shrink-0 shadow-xs">
                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                          </div>
                          <span className="text-[15px] font-bold text-slate-800 tracking-tight whitespace-nowrap">
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Notice / Exclusions */}
                <div className="mt-8 pt-4 space-y-2 text-xs text-slate-500 font-normal leading-relaxed">
                  <p className="flex items-start gap-1.5">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-slate-400 mt-1.5 shrink-0" />
                    <span>
                      <strong className="text-slate-700 font-semibold">외창 작업 제외:</strong> 안전 관리 기준에 따라 외창 청소는 서비스 범위에서 제외됩니다.
                    </span>
                  </p>
                  <p className="flex items-start gap-1.5">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-slate-400 mt-1.5 shrink-0" />
                    <span>
                      <strong className="text-slate-700 font-semibold">거주청소 범위:</strong> 거주청소 진행 시 외창 및 이동이 어려운 잔짐·물품이 놓인 구역은 청소 대상에서 제외됩니다.
                    </span>
                  </p>
                  <p className="flex items-start gap-1.5">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-slate-400 mt-1.5 shrink-0" />
                    <span>
                      <strong className="text-slate-700 font-semibold">추가 비용 안내:</strong> 인테리어 공사 후 사전 기본 청소가 되어 있지 않아 분진이나 오염도가 심한 경우, 추가 인력 및 공정에 따른 추가 요금이 발생할 수 있습니다.
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </FadeUpOnScroll>
      </section>

      {/* 우리집에 필요한 청소는? 섹션 */}
      <section className="py-20 bg-[#f0f6fc] text-slate-900">
        <FadeUpOnScroll>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
                우리집에 필요한 청소는?
              </h2>
            </div>

            {/* Top Tab Buttons: [입주청소] [이사청소] [거주청소] */}
            <motion.div 
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="flex justify-center items-center gap-3 sm:gap-4 mb-8"
            >
              {[
                { label: "입주청소", idx: 0 },
                { label: "이사청소", idx: 1 },
                { label: "거주청소", idx: 2 },
              ].map((tab) => {
                const isActive = selectedTypeIndex === tab.idx;
                return (
                  <button
                    key={tab.idx}
                    onClick={() => setSelectedTypeIndex(tab.idx)}
                    className={`px-4 sm:px-9 py-2 sm:py-3 rounded-none text-xs sm:text-lg font-bold cursor-pointer ${
                      isActive
                        ? "bg-[#e8f2fc] text-[#1b589f] border-2 border-[#1b589f] shadow-xs"
                        : "bg-white text-slate-700 border border-slate-300 hover:border-slate-400 hover:bg-slate-50"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </motion.div>

            {/* Big Featured Card Container matching the uploaded design */}
            <motion.div 
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
              className="max-w-6xl mx-auto bg-[#f8fbfe] border border-sky-100 rounded-none p-6 sm:p-10 shadow-xs"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Left: Room Image */}
                <div className="lg:col-span-6">
                  <div className="relative rounded-none overflow-hidden shadow-sm aspect-4/3 sm:aspect-16/11 bg-slate-100 border border-slate-200/80">
                    <img
                      src={
                        selectedTypeIndex === 0
                          ? livingZoneImg
                          : selectedTypeIndex === 1
                          ? kitchenZoneImg
                          : bedZoneImg
                      }
                      alt={`${CLEANING_SERVICES.comparisons[selectedTypeIndex].type} 대표 이미지`}
                      className="w-full h-full object-cover rounded-none"
                      loading="lazy"
                    />
                  </div>
                </div>

                {/* Right: Title & Checkmark Point Rows */}
                <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
                  {/* Main Headline */}
                  <div>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug tracking-tight">
                      {selectedTypeIndex === 0 && (
                        <>
                          새로운 공간에 입주하기 전,<br className="hidden sm:inline" />{" "}
                          분진, 시멘트 가루 등을 청소하는 작업
                        </>
                      )}
                      {selectedTypeIndex === 1 && (
                        <>
                          새로운 보금자리로 이사하기 전,<br className="hidden sm:inline" />{" "}
                          이전 거주자의 생활 흔적과 묵은때를 청소하는 작업
                        </>
                      )}
                      {selectedTypeIndex === 2 && (
                        <>
                          현재 거주 중인 공간을 더 쾌적하게 케어하며,<br className="hidden sm:inline" />{" "}
                          생활 오염을 중심으로 관리하는 작업
                        </>
                      )}
                    </h3>
                  </div>

                  {/* 3 Checkmark Bullet Items with dividers */}
                  <div className="space-y-4 pt-2">
                    {(selectedTypeIndex === 0
                      ? [
                          "신축 및 리모델링 후 발생한 먼지 제거",
                          "창틀, 수납장, 배수구 등 입주 전 확인이 필요한 공간을 청소",
                          "외창 제외한 실내 전반의 기본 청소 범위",
                        ]
                      : selectedTypeIndex === 1
                      ? [
                          "이전 거주자의 묵은 기름때, 찌든 때, 물때 고온 스팀 박리",
                          "주방 후드, 가스레인지, 욕실 배수구 및 환풍기 정밀 분해 세척",
                          "외창 제외한 실내 전반의 기본 청소 범위",
                        ]
                      : [
                          "짐이 있는 상태에서 가능한 범위내 청소",
                          "주방, 바닥, 욕실 등 주요 생활 공간 청소",
                          "외창, 이동 불가 잔짐 제외한 실내 전반 기본 청소 범위",
                        ]
                    ).map((point, pIdx) => (
                      <div
                        key={pIdx}
                        className={`flex items-start gap-4 ${
                          pIdx > 0 ? "pt-4 border-t border-slate-200/70" : ""
                        }`}
                      >
                        <div className="w-6 h-6 rounded-full bg-[#1b589f] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </div>
                        <p className="text-base sm:text-lg font-bold text-slate-800 tracking-tight leading-relaxed">
                          {point}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </FadeUpOnScroll>
      </section>

      {/* 04 작업 프로세스 */}
      <section className="py-24 bg-[#f0f6fc] text-slate-900">
        <FadeUpOnScroll>
          <motion.div
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
            }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          >
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
              className="text-center mb-10"
            >
              <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 text-center">
                홈밸런스가 지키려는 약속
              </h2>
            </motion.div>

            {/* Horizontal Scrollable Row (1 to 6 in infinite loop, auto-slides every 3s) */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
              ref={promisesScrollRef}
              onScroll={handlePromisesScroll}
              onMouseEnter={() => setIsAutoScrollPaused(true)}
              onMouseLeave={() => setIsAutoScrollPaused(false)}
              onTouchStart={() => setIsAutoScrollPaused(true)}
              onTouchEnd={() => setIsAutoScrollPaused(false)}
              tabIndex={0}
              aria-label="홈밸런스 6대 약속 목록 (무한 스크롤)"
              className="flex items-stretch gap-6 overflow-x-auto pb-4 pt-1 snap-x snap-mandatory focus:outline-none [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {[...PROMISE_ITEMS, ...PROMISE_ITEMS, ...PROMISE_ITEMS].map((item, idx) => {
                const IconComp = item.icon;
                return (
                  <div
                    key={`${item.title}-${idx}`}
                    className="snap-start shrink-0 w-[320px] sm:w-[380px] md:w-[440px] lg:w-[480px] p-7 sm:p-8 bg-white border border-sky-200/80 rounded-none text-slate-900 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-md hover:border-[#1b589f]/60 transition-all flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      {/* Header: Big Number */}
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-mono font-extrabold text-[#1b589f]/80">
                          {item.num}
                        </span>
                      </div>

                      {/* Image Placeholder Space */}
                      <div className="w-full aspect-16/10 rounded-none bg-sky-50/70 border border-dashed border-sky-300 flex flex-col items-center justify-center text-sky-600/70 overflow-hidden relative group">
                        <ImageIcon className="w-8 h-8 stroke-[1.5] mb-1.5 text-sky-400 group-hover:scale-105 transition-transform" />
                        <span className="text-xs font-semibold tracking-tight text-sky-600/80">사진 등록 공간</span>
                        <span className="text-[10px] text-slate-400 mt-0.5 font-mono">권장 비율 16:10</span>
                      </div>

                      {/* Title */}
                      <div>
                        <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                          {item.title}
                        </h3>
                      </div>

                      {/* Description */}
                      <p className="text-xs sm:text-[13px] text-slate-600 font-medium leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </motion.div>

            {/* Left / Right Scroll Navigation Buttons placed below cards */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
              className="mt-8 flex items-center justify-center gap-3"
            >
              <button
                type="button"
                onClick={() => scrollPromises("left")}
                onMouseEnter={() => setIsAutoScrollPaused(true)}
                onMouseLeave={() => setIsAutoScrollPaused(false)}
                aria-label="이전 약속 보기"
                className="w-11 h-11 border border-slate-300 bg-white hover:bg-sky-50 hover:border-[#1b589f] text-slate-700 flex items-center justify-center transition-all cursor-pointer rounded-none shadow-xs"
              >
                <ChevronLeft className="w-5 h-5 stroke-[2.2]" />
              </button>
              <button
                type="button"
                onClick={() => scrollPromises("right")}
                onMouseEnter={() => setIsAutoScrollPaused(true)}
                onMouseLeave={() => setIsAutoScrollPaused(false)}
                aria-label="다음 약속 보기"
                className="w-11 h-11 border border-slate-300 bg-white hover:bg-sky-50 hover:border-[#1b589f] text-slate-700 flex items-center justify-center transition-all cursor-pointer rounded-none shadow-xs"
              >
                <ChevronRight className="w-5 h-5 stroke-[2.2]" />
              </button>
            </motion.div>
          </motion.div>
        </FadeUpOnScroll>
      </section>

      {/* 07 Before / After 이미지 영역 */}
      <section className="py-24 bg-[#f0f6fc] text-slate-900">
        <FadeUpOnScroll>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-14 text-center">
              <div>
                <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 text-center">
                  직접 확인하는 홈밸런스의 기준
                </h2>
              </div>
            </div>

            <div className="flex justify-center mb-8">
              <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
                {[
                  { id: "window", name: "창틀" },
                  { id: "bathroom", name: "화장실" },
                  { id: "faucet", name: "수전" },
                  { id: "stove", name: "가스레인지" },
                  { id: "balcony", name: "베란다" },
                ].map((tab) => {
                  const isActive = activeBeforeAfterTab === tab.id;
                  return (
                    <button
                      key={`ba-${tab.id}`}
                      onClick={() => setActiveBeforeAfterTab(tab.id)}
                      className={`px-5 py-2 rounded-none text-sm font-medium transition-all cursor-pointer ${
                        isActive
                          ? "bg-[#1b589f] text-white shadow-xs border border-[#1b589f]"
                          : "bg-white text-slate-700 border border-slate-200 hover:border-[#1b589f]/60 hover:bg-sky-50/50"
                      }`}
                    >
                      {tab.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {(() => {
              const beforeAfterImageMap: Record<string, { beforeImg: string; afterImg: string; altName: string }> = {
                window: { beforeImg: "/w-1.webp", afterImg: "/w-2.webp", altName: "창틀" },
                balcony: { beforeImg: "/w-3.webp", afterImg: "/w-4.webp", altName: "베란다" },
                stove: { beforeImg: "/w-5.webp", afterImg: "/w-6.webp", altName: "가스레인지" },
                faucet: { beforeImg: "/w-7.webp", afterImg: "/w-8.webp", altName: "수전" },
                bathroom: { beforeImg: "/w-9.webp", afterImg: "/w-10.webp", altName: "화장실" },
              };
              const currentImgConfig = beforeAfterImageMap[activeBeforeAfterTab] || beforeAfterImageMap["window"];

              return (
                <div className="flex justify-center">
                  {/* Before/After Side-by-Side Images Container */}
                  <div className="w-full max-w-5xl bg-white border border-sky-200/70 rounded-none shadow-sm overflow-hidden">
                    <div className="grid grid-cols-1 md:grid-cols-2">
                      {/* BEFORE IMAGE */}
                      <div className="relative w-full aspect-16/10 min-h-[340px] sm:min-h-[460px] bg-[#1b589f] flex flex-col items-center justify-center text-white overflow-hidden border-b md:border-b-0 md:border-r border-sky-200/70">
                        <img
                          src={currentImgConfig.beforeImg}
                          alt={`${currentImgConfig.altName} 시공 전`}
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/15 pointer-events-none" />
                        <div className="absolute bottom-4 left-4 bg-black/75 text-white text-sm sm:text-base font-extrabold px-4 py-1.5 font-mono tracking-wider z-10 shadow-md">
                          BEFORE
                        </div>
                      </div>

                      {/* AFTER IMAGE */}
                      <div className="relative w-full aspect-16/10 min-h-[340px] sm:min-h-[460px] bg-[#0f2d4e] flex flex-col items-center justify-center text-white overflow-hidden">
                        <img
                          src={currentImgConfig.afterImg}
                          alt={`${currentImgConfig.altName} 시공 후`}
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/10 pointer-events-none" />
                        <div className="absolute bottom-4 right-4 bg-[#1b589f] text-white text-sm sm:text-base font-extrabold px-4 py-1.5 font-mono tracking-wider z-10 shadow-md">
                          AFTER
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        </FadeUpOnScroll>
      </section>

      {/* 08 관련 고객 후기 */}
      <section className="py-12 sm:py-14 text-slate-900 overflow-hidden relative">
        {/* Background Image */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img
            src="/p-2.webp"
            alt="홈밸런스 청소 서비스 고객 후기 배경 이미지"
            className="w-full h-full object-cover object-center brightness-90 contrast-110 saturate-105"
          />
          {/* Balanced overlay to maintain image clarity and crispness while preserving text contrast */}
          <div className="absolute inset-0 bg-slate-950/15 backdrop-brightness-[0.96]" />
          <div className="absolute inset-0 bg-linear-to-b from-white/40 via-white/20 to-white/40" />
        </div>

        <FadeUpOnScroll>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8 relative">
              <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 text-center">
                청소 서비스 고객 후기
              </h2>
              <div className="mt-4 sm:mt-0 sm:absolute sm:right-0 sm:top-1/2 sm:-translate-y-1/2 flex justify-end">
                <button
                  onClick={() => onNavigate("reviews")}
                  className="text-xs font-semibold text-[#1b589f] hover:text-[#15467e] flex items-center gap-1 cursor-pointer bg-white/80 backdrop-blur-xs px-3 py-1.5 rounded-sm border border-sky-200/60 shadow-xs"
                >
                  <span>후기 전체보기</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Infinite Marquee Track (Right to Left) - Full Width from Edge to Edge */}
          <div className="relative z-10 w-full overflow-hidden py-4">
            <div className="animate-marquee flex gap-5 px-3">
              {[...TEN_CLEANING_REVIEWS, ...TEN_CLEANING_REVIEWS].map((rev, idx) => (
                <article
                  key={`${rev.id}-${idx}`}
                  onClick={() => onSelectReview(rev)}
                  className="w-[300px] sm:w-[350px] shrink-0 bg-white/95 backdrop-blur-xs border border-white/90 rounded-sm p-6 hover:border-[#1b589f]/60 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer text-slate-900 shadow-sm flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xs font-bold px-2 py-0.5 rounded-xs bg-sky-100 text-[#1b589f]">
                        {rev.serviceType}
                      </span>
                      <span className="text-xs text-slate-500 font-medium">{rev.region}</span>
                    </div>
                    <h4 className="text-base font-bold text-slate-900 mb-2 leading-snug line-clamp-2 group-hover:text-[#1b589f] transition-colors">
                      "{rev.title}"
                    </h4>
                    <p className="text-xs sm:text-[13px] text-slate-700 font-medium line-clamp-3 leading-relaxed">
                      {rev.content}
                    </p>
                  </div>
                  <div className="mt-5 pt-3.5 border-t border-sky-100 flex items-center justify-between text-xs text-slate-500">
                    <span className="font-medium text-slate-600">{rev.dwellingType}</span>
                    <span className="text-[#1b589f] font-semibold flex items-center gap-1 group-hover:underline">
                      자세히 보기 <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </FadeUpOnScroll>
      </section>

      {/* 08-2 도급업자배상책임보험 안심 보증 */}
      <section className="py-16 sm:py-20 bg-[#f0f6fc] text-slate-900 relative overflow-hidden">
        <FadeUpOnScroll>
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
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
          </div>
        </FadeUpOnScroll>
      </section>

      {/* 09 FAQ */}
      <section className="py-24 bg-[#f0f6fc] text-slate-900">
        <FadeUpOnScroll>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12"><h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
                청소 관련 자주 묻는 질문
              </h2>
            </div>

            <div className="space-y-3">
              {cleaningFaqs.map((faq) => {
                const isOpen = faqOpenId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="border border-sky-200/70 rounded-sm overflow-hidden shadow-xs"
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
            </div>
          </div>
        </FadeUpOnScroll>
      </section>

      {/* 10 온라인 무료 견적 신청 폼 */}
      <CleaningQuoteFormSection
        onInquirySubmitted={onAddInquiry}
      />
    </main>
  );
};
