/**
 * 홈밸런스(Home+Balance) 사이트 공통 설정 파일
 * 
 * 중요 정책:
 * 모든 CTA 전화번호는 이 파일의 PHONE_NUMBER를 참조합니다.
 * 이 번호 하나만 수정하면 사이트 전체의 모든 전화 연결(tel:) 및 노출 번호가 일괄 변경됩니다.
 */

export const PHONE_NUMBER = "1666-4639";
export const PHONE_RAW = "16664639";
export const PHONE_TEL_LINK = `tel:${PHONE_NUMBER}`;

export const SITE_CONFIG = {
  brandNameKo: "홈밸런스",
  brandNameEn: "Home+Balance",
  slogan: "공간의 시작부터, 생활의 균형까지",
  subSlogan: "체계적인 관리 시스템을 갖춘 프리미엄 홈서비스 기업",
  phone: PHONE_NUMBER,
  telLink: PHONE_TEL_LINK,
  businessHours: "평일 08:30 ~ 19:30 (주말 및 공휴일 상담 가능)",
  emergencyNotice: "현장 긴급 상담 및 실시간 유선 안내 가능",
  company: {
    name: "(주)홈밸런스코퍼레이션",
    representative: "김서진",
    businessNumber: "214-88-94120",
    mailOrderNumber: "제 2025-서울서초-1402호",
    address: "서울특별시 서초구 강남대로 381, 두산베어스타워 12층",
    email: "contact@homebalance.co.kr",
    privacyOfficer: "박준영",
  },
  seo: {
    defaultTitle: "홈밸런스(Home+Balance) | 프리미엄 홈서비스 전문 기업",
    defaultDescription:
      "공간의 시작부터 생활의 균형까지. 입주청소, 이사청소, 거주청소, 줄눈시공, 탄성코트 전문 기업 홈밸런스. 전문 장비와 정밀 검수 시스템으로 최상의 공간 컨디션을 제공합니다.",
  },
  menuItems: [
    { id: "home", label: "HOME", href: "#home" },
    { id: "brand", label: "브랜드 소개", href: "#brand" },
    {
      id: "cleaning",
      label: "청소",
      href: "#cleaning",
      subItems: [
        { label: "입주청소", subId: "movein" },
        { label: "이사청소", subId: "relocation" },
        { label: "거주청소", subId: "residence" },
      ],
    },
    { id: "grout", label: "줄눈시공", href: "#grout" },
    { id: "elastic-coat", label: "탄성코트", href: "#elastic-coat" },
    { id: "reviews", label: "고객 후기", href: "#reviews" },
    { id: "faq", label: "자주 묻는 질문", href: "#faq" },
  ],
};
