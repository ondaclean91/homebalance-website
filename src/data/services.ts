export interface ServiceZone {
  name: string;
  engName: string;
  details: string[];
  placeholderLabel: string;
  className: string;
}

export interface CleaningComparison {
  type: string;
  engType: string;
  target: string;
  keyPoints: string[];
  recommendedFor: string;
}

export const CLEANING_SERVICES: {
  comparisons: CleaningComparison[];
  zones: ServiceZone[];
  processSteps: { step: string; title: string; desc: string; detail: string }[];
  standards: { title: string; desc: string }[];
} = {
  comparisons: [
    {
      type: "입주청소",
      engType: "New Construction / Pre-move-in",
      target: "신축 아파트, 신축 빌라, 전면 리모델링 직후 공간",
      keyPoints: [
        "공사 중 발생한 시멘트 분진, 톱밥가루, 도배풀 정밀 흡진",
        "서랍장·걸레받이·환풍기·배수구 전면 탈거 흡진 및 세척",
        "새집증후군 유발 유해물질 저감을 위한 친환경 피톤치드/고온살균",
        "자재 손상 없는 중성 친환경 약품 마감",
      ],
      recommendedFor: "새 아파트 분양 입주자 및 올수리 인테리어 완료 세대",
    },
    {
      type: "이사청소",
      engType: "Relocation Move-in",
      target: "이전 거주자의 생활 흔적과 묵은 때가 남아있는 기존 주택",
      keyPoints: [
        "주방 후드 필터·가스레인지·상하부장의 묵은 기름때 고온 스팀 박리",
        "욕실 타일 물때, 곰팡이, 요석 정밀 제거 및 위생 살균",
        "창틀 레일 먼지, 샷시 유리창 찌든 때 전용 브러시 세척",
        "각 방 수납공간 및 벽지 미세먼지 건식/반습식 전용 클리닝",
      ],
      recommendedFor: "기존 주택으로 이사하여 쾌적한 새 출발을 원하는 세대",
    },
    {
      type: "거주청소",
      engType: "Residential Deep Care",
      target: "가구와 짐이 배치된 상태에서 주기적인 딥클리닝이 필요한 세대",
      keyPoints: [
        "가구 및 가전 보호 보양 후 진행되는 안전한 딥케어",
        "일상 청소로 손이 닿지 않는 천장 몰딩, 조명 커버, 가구 틈새 케어",
        "주방 및 욕실 위생 핵심 구역 집중 살균 세척",
        "반려동물 털, 미세먼지 알레르기 유발 물질 집중 포집",
      ],
      recommendedFor: "환절기 대청소, 영유아/반려동물 동반 가정, 맞벌이 가정",
    },
  ],
  zones: [
    {
      name: "현관",
      engName: "Entrance",
      details: ["신발장 선반 및 서랍 탈거 청소", "바닥 타일 및 줄눈 오염 제거", "현관문 및 도어락 손때 제거", "센서등 및 거울 광택 케어"],
      placeholderLabel: "현관 클리닝 이미지 영역",
      className: "cleaning-entrance-image",
    },
    {
      name: "주방",
      engName: "Kitchen",
      details: ["가스레인지/인덕션 탄 자국 박리", "렌지후드 필터 기름때 고온 스팀 세척", "싱크대 상하부장 탈거 내부 닦기", "걸레받이 하부 먼지 포집", "배수구 분해 살균 소독"],
      placeholderLabel: "주방 디테일 클리닝 이미지 영역",
      className: "cleaning-kitchen-image",
    },
    {
      name: "욕실",
      engName: "Bathroom",
      details: ["타일 벽면·바닥 물때 및 비누때 제거", "환풍기 커버 탈거 세척", "배수구 트랩 분해 및 곰팡이 박멸", "수전 및 샤워기 스케일 제거·광택", "거울 및 파티션 물때 제거"],
      placeholderLabel: "욕실 살균 클리닝 이미지 영역",
      className: "cleaning-bathroom-image",
    },
    {
      name: "거실 및 침실",
      engName: "Living & Bedrooms",
      details: ["천장 몰딩 및 벽면 도배풀 제거", "스위치, 콘센트 미세먼지 브러싱", "바닥 친환경 중성세제 기계식 세척", "조명기구 커버 탈거 내부 세척", "문틀 및 도어 상단 먼지 제거"],
      placeholderLabel: "거실 및 침실 클리닝 이미지 영역",
      className: "cleaning-living-image",
    },
    {
      name: "수납장 / 드레스룸",
      engName: "Closet & Cabinet",
      details: ["모든 서랍 레일 및 선반 100% 탈거", "내부 공사 분진 및 톱밥 완벽 흡진", "친환경 극세사 밀착 닦기", "시스템 선반 구석 미세먼지 케어"],
      placeholderLabel: "수납장 전면 탈거 클리닝 이미지 영역",
      className: "cleaning-cabinet-image",
    },
    {
      name: "베란다 및 창틀",
      engName: "Balcony & Window Frame",
      details: ["창틀 레일 구석 찌든 먼지 전용툴 제거", "내부 샷시 유리창 오염 세척", "베란다 바닥 타일 기계 세척", "배수구 트랩 분해 및 세척"],
      placeholderLabel: "창틀 및 베란다 정밀 케어 이미지 영역",
      className: "cleaning-balcony-image",
    },
  ],
  processSteps: [
    {
      step: "01",
      title: "현장 상태 정밀 진단",
      desc: "작업 시작 전 현장 오염도, 자재 특성, 파손 유무를 고객과 사전 공유",
      detail: "벽지, 샷시, 강마루 등 각 마감재의 성질을 파악하여 적합한 중성 케미컬 및 장비를 선정합니다.",
    },
    {
      step: "02",
      title: "수납장 및 부속품 전면 탈거",
      desc: "서랍장, 주방 걸레받이, 배수구, 환풍기 커버 등을 모두 분리",
      detail: "눈에 보이지 않는 내부 공간의 시멘트 가루와 미세 분진을 원천적으로 차단합니다.",
    },
    {
      step: "03",
      title: "구역별 전문 건식·습식 세척",
      desc: "HEPA 필터 집진기와 독일제 친환경 약품을 결합한 클리닝",
      detail: "자재에 잔류물이 남지 않는 완벽한 헹굼 공정을 필수로 진행합니다.",
    },
    {
      step: "04",
      title: "고온 스팀 살균 및 피톤치드",
      desc: "주방, 욕실, 배수구 등 위생 취약 구간 120℃ 고온 스팀 살균",
      detail: "새집증후군 완화와 공간 정화를 위한 피톤치드 분사 케어를 마감 단계에서 제공합니다.",
    },
    {
      step: "05",
      title: "고객 동행 대면 검수",
      desc: "마스터 팀장과 고객이 함께 각 구역별 체크리스트 기반 점검",
      detail: "검수 중 미흡한 부분이 발견되면 현장에서 즉시 즉각 재작업을 진행하여 100% 만족을 보증합니다.",
    },
  ],
  standards: [
    {
      title: "전담 직영 마스터 팀제",
      desc: "하도급 없는 본사 교육 이수 정직원 마스터가 현장을 직접 책임지고 관리합니다.",
    },
    {
      title: "친환경 프리미엄 케미컬",
      desc: "인체에 무해한 친환경 인증 중성 세제만을 고집하여 자재 손상과 화학취를 방지합니다.",
    },
    {
      title: "산업용 전문 장비 라인업",
      desc: "독일 카처 고온 스팀기, 고성능 HEPA 산업용 집진기 등 검증된 최고급 장비를 투입합니다.",
    },
    {
      title: "A/S 책임 보증제",
      desc: "시공 후 7일 이내 불편 사항 접수 시 신속한 무상 A/S 방문 처리를 원칙으로 합니다.",
    },
  ],
};

export const GROUT_SERVICE = {
  title: "줄눈시공 (GROUT CARE)",
  tagline: "타일 사이의 틈새까지 완성하는 프리미엄 인테리어 케어",
  description:
    "기존 백시멘트 줄눈의 갈라짐, 오염, 곰팡이 취약성을 근본적으로 해결하고 타일 공간의 고급스러움과 위생성을 극대화하는 정밀 시공 솔루션입니다.",
  whyNeeded: [
    {
      title: "백시멘트 분진 및 유해물질 차단",
      desc: "기존 백시멘트는 시간이 흐르면 가루가 날려 호흡기에 악영향을 줍니다. 친환경 폴리아스파틱 줄눈은 분진을 근본 차단합니다.",
    },
    {
      title: "강력한 방수와 곰팡이 원천 봉쇄",
      desc: "수분 흡수를 100% 막아 욕실과 베란다의 고질적인 물때와 곰팡이 번식을 완벽하게 예방합니다.",
    },
    {
      title: "공간의 가치를 높이는 인테리어 효과",
      desc: "무황변 안료와 세련된 글리터/무광 컬러 매칭으로 타일의 심미성을 한층 끌어올립니다.",
    },
    {
      title: "간편한 청소와 영구적인 유지관리",
      desc: "가벼운 물청소만으로도 새것 같은 청결함을 유지하며, 표면 황변과 탈락이 없습니다.",
    },
  ],
  spaces: [
    {
      name: "욕실 바닥 & 벽면",
      desc: "물 사용이 빈번한 샤워부스, 욕조 주변, 변기 테두리 집중 방수 시공",
      placeholderLabel: "욕실 줄눈 시공 이미지 영역",
      className: "grout-bathroom-image",
    },
    {
      name: "현관",
      desc: "외부 흙먼지와 오염 물질이 많은 첫인상 공간을 고급스럽게 보호",
      placeholderLabel: "현관 줄눈 시공 이미지 영역",
      className: "grout-entrance-image",
    },
    {
      name: "베란다 & 다용도실",
      desc: "온습도 변화가 심한 공간의 크랙 방지 및 곰팡이 억제",
      placeholderLabel: "베란다 줄눈 시공 이미지 영역",
      className: "grout-balcony-image",
    },
    {
      name: "주방 젠다이 & 싱크볼",
      desc: "기름때와 음식물 오염에 노출되기 쉬운 실리콘 부위 오염 방지",
      placeholderLabel: "주방 줄눈 코팅 이미지 영역",
      className: "grout-kitchen-image",
    },
  ],
  materials: [
    {
      name: "친환경 폴리아스파틱 우레아",
      desc: "자외선 황변에 매우 강하며 탄성과 접착력이 우수해 바닥 타일 시공의 표준으로 사용됩니다.",
    },
    {
      name: "케라폭시(에폭시) 매지",
      desc: "이탈리아 마페이사의 프리미엄 무광 에폭시로 반영구적인 내화학성과 고급스러운 무광 텍스처를 구현합니다.",
    },
  ],
  processSteps: [
    { step: "01", title: "현장 점검 및 사전 보양", desc: "타일 단차 및 파손 유무를 정밀 점검하고 이동 동선과 인접 시설물을 꼼꼼히 보양" },
    { step: "02", title: "기존 백시멘트 제거", desc: "특수 전동 공구와 전용 수공구로 백시멘트를 균일한 깊이의 'ㄷ'자 형태로 정밀 제거" },
    { step: "03", title: "먼지 청소 및 습기 제거", desc: "타일 틈새의 미세 분진을 산업용 집진기로 완벽 흡진하고 수분을 철저히 건조" },
    { step: "04", title: "마스킹 테이프 작업", desc: "줄눈 라인의 반듯함과 타일 표면 보호를 위한 섬세한 정밀 마스킹 테이핑 보양" },
    { step: "05", title: "줄눈재 조제 및 주입", desc: "친환경 최고급 프리미엄 줄눈재를 정확한 비율로 조제하여 공기 방울 없이 정밀 압착 주입" },
    { step: "06", title: "마스킹 테이프 제거 및 최종 검수", desc: "경화 타이밍에 맞춘 테이프 제거와 단차, 광택도, 마감 라인을 철저히 점검하여 인도" },
  ],
};

export const ELASTIC_COAT_SERVICE = {
  title: "탄성코트 (ARCHITECTURAL COATING)",
  tagline: "건축물의 호흡을 지키는 프리미엄 단열·항곰팡이 코팅",
  description:
    "아파트 발코니 및 다용도실의 겨울철 결로 현상과 여름철 곰팡이 취약성을 보완하는 고기능성 수성 친환경 특수 도료 시공 서비스입니다.",
  whyNeeded: [
    {
      title: "결로 저감 및 수분 조절",
      desc: "다공질 다공 세라믹 성분이 실내외 온도차로 인한 수분을 능동적으로 흡습·방출하여 결로를 억제합니다.",
    },
    {
      title: "지속적인 곰팡이 항균 차단",
      desc: "유기 항균제가 아닌 무기질 항균 메커니즘으로 유해 곰팡이와 박테리아의 서식을 원천적으로 방지합니다.",
    },
    {
      title: "미세 크랙 커버 및 내구성",
      desc: "콘크리트 벽체의 미세 균열을 탄성 있게 메워 외풍을 차단하고 벽체 수명을 연장합니다.",
    },
    {
      title: "품격 있는 인테리어 질감",
      desc: "천연 대리석 질감의 우아한 마감 텍스처로 베란다 공간을 세련된 실내 공간처럼 연출합니다.",
    },
  ],
  spaces: [
    {
      name: "앞·뒤 발코니",
      desc: "외기에 직접 면하여 결로와 곰팡이 위험이 가장 높은 공간",
      placeholderLabel: "발코니 탄성코트 시공 이미지 영역",
      className: "elastic-balcony-image",
    },
    {
      name: "세탁실 & 다용도실",
      desc: "세탁기 및 건조기 사용으로 습기가 정체되기 쉬운 필수 시공 공간",
      placeholderLabel: "세탁실 탄성코트 시공 이미지 영역",
      className: "elastic-laundry-image",
    },
    {
      name: "실외기실 & 대피공간",
      desc: "환기가 제한되어 벽면 결로와 결빙이 잦은 특수 취약 구역",
      placeholderLabel: "대피공간 탄성코트 시공 이미지 영역",
      className: "elastic-refuge-image",
    },
  ],
  paints: [
    {
      name: "바이오 세라믹 (Bio-Ceramic)",
      desc: "천연 진주 펄과 세라믹 중공체가 배합된 표준 도료로 뛰어난 통기성과 은은한 광택 마감을 제공합니다.",
    },
    {
      name: "에어로겔 하이퍼 실리카 (Aerogel)",
      desc: "우주복에 사용되는 초단열 신소재 에어로겔을 함유하여 극대화된 단열 성능과 결로 방지 능력을 발휘합니다.",
    },
  ],
  processSteps: [
    { step: "01", title: "철저한 비닐 풀보양", desc: "샷시, 수전, 가스계량기, 조명 등 도료가 묻지 않도록 꼼꼼한 마스킹" },
    { step: "02", title: "벽체 하지 보수 및 퍼티", desc: "기존 페인트 들뜸 스크래핑, 곰팡이 제거 약품 처리, 크랙 퍼티 마감" },
    { step: "03", title: "항균 프라이머 하도 도포", desc: "도료와의 부착력을 높이고 내벽 유해성분을 1차 차단하는 하도 작업" },
    { step: "04", title: "특수 에어건 정밀 뿜칠", desc: "압축 공기건을 사용하여 일정한 두께와 균일한 질감으로 2회 이상 분사" },
    { step: "05", title: "보양지 제거 및 완전 양생", desc: "깔끔한 라인 정돈 후 자연 환기를 통한 자연 양생 지도" },
  ],
};
