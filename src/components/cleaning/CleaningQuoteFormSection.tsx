import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Check, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, Calendar, X, ArrowUpRight } from "lucide-react";
import { InquiryItem } from "../../types";

export const KOREA_REGIONS: Record<string, string[]> = {
  "서울특별시": [
    "강남구", "강동구", "강북구", "강서구", "관악구", "광진구", "구로구", "금천구",
    "노원구", "도봉구", "동대문구", "동작구", "마포구", "서대문구", "서초구", "성동구",
    "성북구", "송파구", "양천구", "영등포구", "용산구", "은평구", "종로구", "중구", "중랑구"
  ],
  "경기도": [
    "수원시", "성남시", "고양시", "용인시", "부천시", "화성시", "안산시", "남양주시",
    "안양시", "평택시", "의정부시", "파주시", "시흥시", "김포시", "광명시", "광주시",
    "군포시", "이천시", "오산시", "하남시", "양주시", "구리시", "안성시", "포천시",
    "의왕시", "여주시", "양평군", "동두천시", "과천시", "가평군", "연천군"
  ],
  "인천광역시": [
    "계양구", "남동구", "동구", "미추홀구", "부평구", "서구", "연수구", "중구", "강화군", "옹진군"
  ],
  "부산광역시": [
    "강서구", "금정구", "남구", "동구", "동래구", "부산진구", "북구", "사상구",
    "사하구", "서구", "수영구", "연제구", "영도구", "중구", "해운대구", "기장군"
  ],
  "대구광역시": [
    "남구", "달서구", "동구", "북구", "서구", "수성구", "중구", "달성군", "군위군"
  ],
  "대전광역시": [
    "대덕구", "동구", "서구", "유성구", "중구"
  ],
  "광주광역시": [
    "광산구", "남구", "동구", "북구", "서구"
  ],
  "울산광역시": [
    "남구", "동구", "북구", "중구", "울주군"
  ],
  "세종특별자치시": [
    "세종시 전지역"
  ],
  "강원특별자치도": [
    "춘천시", "원주시", "강릉시", "동해시", "태백시", "속초시", "삼척시", "홍천군",
    "횡성군", "영월군", "평창군", "정선군", "철원군", "화천군", "양구군", "인제군", "고성군", "양양군"
  ],
  "충청북도": [
    "청주시", "충주시", "제천시", "보은군", "옥천군", "영동군", "증평군", "진천군", "괴산군", "음성군", "단양군"
  ],
  "충청남도": [
    "천안시", "공주시", "보령시", "아산시", "서산시", "논산시", "계룡시", "당진시",
    "금산군", "부여군", "서천군", "청양군", "홍성군", "예산군", "태안군"
  ],
  "전북특별자치도": [
    "전주시", "군산시", "익산시", "정읍시", "남원시", "김제시", "완주군", "진안군",
    "무주군", "장수군", "임실군", "순창군", "고창군", "부안군"
  ],
  "전라남도": [
    "목포시", "여수시", "순천시", "나주시", "광양시", "담양군", "곡성군", "구례군",
    "고흥군", "보성군", "화순군", "장흥군", "강진군", "해남군", "영암군", "무안군",
    "함평군", "영광군", "장성군", "완도군", "진도군", "신안군"
  ],
  "경상북도": [
    "포항시", "경주시", "김천시", "안동시", "구미시", "영주시", "영천시", "상주시",
    "문경시", "경산시", "의성군", "청송군", "영양군", "영덕군", "청도군", "고령군",
    "성주군", "칠곡군", "예천군", "봉화군", "울진군", "울릉군"
  ],
  "경상남도": [
    "창원시", "진주시", "통영시", "사천시", "김해시", "밀양시", "거제시", "양산시",
    "의령군", "함안군", "창녕군", "고성군", "남해군", "하동군", "산청군", "함양군", "거창군", "합천군"
  ],
  "제주특별자치도": [
    "제주시", "서귀포시"
  ]
};

const SERVICE_TYPES = [
  { id: "입주청소", label: "입주청소", desc: "신축/리모델링 분진 제거" },
  { id: "이사청소", label: "이사청소", desc: "이전 거주자 생활 묵은때 제거" },
  { id: "거주청소", label: "거주청소", desc: "거주 공간 오염 제거" },
];

const BALCONY_OPTIONS = [
  "없음 (전체 확장)",
  "1개",
  "2개",
  "3개",
  "4개 이상",
];

interface CleaningQuoteFormSectionProps {
  onInquirySubmitted?: (inquiry: InquiryItem) => void;
  isModal?: boolean;
}

export const CleaningQuoteFormSection: React.FC<CleaningQuoteFormSectionProps> = ({
  onInquirySubmitted,
  isModal = false,
}) => {
  const [serviceType, setServiceType] = useState<string>("");
  const [customerName, setCustomerName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [selectedProvince, setSelectedProvince] = useState<string>("");
  const [selectedDistrict, setSelectedDistrict] = useState<string>("");
  const [pyeong, setPyeong] = useState<string>("");
  const [areaUnit, setAreaUnit] = useState<"평" | "㎡">("평");
  const [balconyCount, setBalconyCount] = useState<string>("");
  const [preferredDate, setPreferredDate] = useState<string>("");
  const [additionalServices, setAdditionalServices] = useState<string[]>([]);
  const [privacyAgreed, setPrivacyAgreed] = useState<boolean>(true);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [showBalconyGuideModal, setShowBalconyGuideModal] = useState<boolean>(false);

  // Custom Calendar Dropdown State
  const [isCalendarOpen, setIsCalendarOpen] = useState<boolean>(false);
  const calendarContainerRef = useRef<HTMLDivElement>(null);
  
  const today = new Date();
  const [viewYear, setViewYear] = useState<number>(() => today.getFullYear());
  const [viewMonth, setViewMonth] = useState<number>(() => today.getMonth());

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        calendarContainerRef.current &&
        !calendarContainerRef.current.contains(event.target as Node)
      ) {
        setIsCalendarOpen(false);
      }
    };
    if (isCalendarOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isCalendarOpen]);

  const handlePrevMonth = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (viewMonth === 0) {
      setViewYear((prev) => prev - 1);
      setViewMonth(11);
    } else {
      setViewMonth((prev) => prev - 1);
    }
  };

  const handleNextMonth = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (viewMonth === 11) {
      setViewYear((prev) => prev + 1);
      setViewMonth(0);
    } else {
      setViewMonth((prev) => prev + 1);
    }
  };

  const handleSelectDay = (day: number) => {
    const m = String(viewMonth + 1).padStart(2, "0");
    const d = String(day).padStart(2, "0");
    const formatted = `${viewYear}-${m}-${d}`;
    setPreferredDate(formatted);
    if (errorMessage) setErrorMessage("");
    setIsCalendarOpen(false);
  };

  const firstDayOfWeek = new Date(viewYear, viewMonth, 1).getDay();
  const totalDaysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const todayDateStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  // Phone auto format (010-XXXX-XXXX)
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/[^0-9]/g, "");
    let formatted = raw;
    if (raw.length > 3 && raw.length <= 7) {
      formatted = `${raw.slice(0, 3)}-${raw.slice(3)}`;
    } else if (raw.length > 7) {
      formatted = `${raw.slice(0, 3)}-${raw.slice(3, 7)}-${raw.slice(7, 11)}`;
    }
    setPhone(formatted);
    if (errorMessage) setErrorMessage("");
  };

  // Toggle additional service checkbox
  const toggleAdditionalService = (service: string) => {
    setAdditionalServices((prev) =>
      prev.includes(service)
        ? prev.filter((s) => s !== service)
        : [...prev, service]
    );
  };

  // Province change -> reset district
  const handleProvinceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const prov = e.target.value;
    setSelectedProvince(prov);
    setSelectedDistrict("");
    if (errorMessage) setErrorMessage("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!serviceType) {
      setErrorMessage("서비스 종류를 선택해 주세요.");
      return;
    }
    if (!customerName.trim()) {
      setErrorMessage("고객 성함을 입력해 주세요.");
      return;
    }
    if (!phone || phone.replace(/[^0-9]/g, "").length < 10) {
      setErrorMessage("연락처를 정확히 입력해 주세요 (10~11자리).");
      return;
    }
    if (!selectedProvince) {
      setErrorMessage("지역(시/도)을 선택해 주세요.");
      return;
    }
    if (!selectedDistrict) {
      setErrorMessage("세부 시/군/구를 선택해 주세요.");
      return;
    }
    if (!pyeong || Number(pyeong) <= 0) {
      setErrorMessage("공급 평수를 올바르게 입력해 주세요.");
      return;
    }
    if (!balconyCount) {
      setErrorMessage("베란다 개수를 선택해 주세요.");
      return;
    }
    if (!preferredDate) {
      setErrorMessage("시공 희망 날짜를 선택해 주세요.");
      return;
    }
    if (!privacyAgreed) {
      setErrorMessage("개인정보 수집 및 이용에 동의해 주세요.");
      return;
    }

    const t0 = performance.now();
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const payload = {
        serviceType,
        customerName: customerName.trim(),
        phone,
        region: `${selectedProvince} ${selectedDistrict}`,
        pyeong,
        areaUnit,
        dwellingInfo: `${pyeong}${areaUnit} / 베란다 ${balconyCount}`,
        balconyCount,
        preferredDate,
        desiredDate: preferredDate,
        additionalServices,
        source: (() => { try { return sessionStorage.getItem('hb_src') || ''; } catch { return ''; } })(),
        content: `[온라인 무료견적 접수]\n- 고객명: ${customerName.trim()}\n- 서비스: ${serviceType}\n- 면적: ${pyeong}${areaUnit}\n- 베란다: ${balconyCount}\n- 추가서비스: ${additionalServices.length > 0 ? additionalServices.join(", ") : "없음"}\n- 희망시공일: ${preferredDate}\n- 연락처: ${phone}`,
      };

      const t1 = performance.now();
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const t2 = performance.now();

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "문의 접수 중 오류가 발생했습니다.");
      }

      const now = new Date();
      const formattedReceivedAt = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")} ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;

      const newInquiry: InquiryItem = {
        id: data.id || `inq-${Date.now()}`,
        receivedAt: formattedReceivedAt,
        createdAt: now.toISOString().slice(0, 10),
        customerName: customerName.trim(),
        phoneNumber: phone,
        phone: phone,
        region: `${selectedProvince} ${selectedDistrict}`,
        service: `${serviceType}${additionalServices.length > 0 ? ` (+${additionalServices.join(", ")})` : ""}`,
        desiredService: `${serviceType}${additionalServices.length > 0 ? ` (+${additionalServices.join(", ")})` : ""}`,
        dwellingInfo: `${pyeong}${areaUnit} / 베란다 ${balconyCount}`,
        desiredDate: preferredDate,
        content: payload.content,
        status: "신규" as any,
        assignee: "담당 배정 대기",
        memo: `온라인 견적신청 폼 접수 완료 (ID: ${data.id || "N/A"})`,
      };

      if (onInquirySubmitted) {
        onInquirySubmitted(newInquiry);
      }

      setErrorMessage("");
      setIsSubmitted(true);
      const t3 = performance.now();
      console.log(`[Client Performance] Click to request start: ${(t1 - t0).toFixed(2)}ms, Network request duration: ${(t2 - t1).toFixed(2)}ms, Response parse & render success modal: ${(t3 - t2).toFixed(2)}ms, Total client time: ${(t3 - t0).toFixed(2)}ms`);
    } catch (err: any) {
      console.error("Inquiry submission error:", err);
      setErrorMessage(err.message || "서버 통신 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetForm = () => {
    setIsSubmitted(false);
    setCustomerName("");
    setPhone("");
    setSelectedProvince("");
    setSelectedDistrict("");
    setPyeong("");
    setAreaUnit("평");
    setBalconyCount("");
    setPreferredDate("");
    setAdditionalServices([]);
    setErrorMessage("");
  };

  // Get current date for min date attribute
  const todayString = new Date().toISOString().split("T")[0];

  return (
    <section className={`${isModal ? "py-0" : "py-20 sm:py-24"} bg-[#f0f6fc] text-slate-900 relative`}>
      <motion.div
        initial={isModal ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        whileInView={isModal ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className={`w-full ${isModal ? "px-0" : "px-4 sm:px-10 lg:px-16"}`}>
          {/* Main Form Container */}
          <div className={`max-w-4xl mx-auto bg-white border border-sky-200/90 rounded-sm ${isModal ? "shadow-none" : "shadow-md"} ${isModal ? "p-4 sm:p-6" : "p-6 sm:p-8"} text-slate-900`}>
            <form onSubmit={handleSubmit} className={isModal ? "space-y-4" : "space-y-6"}>
              {/* 1. 서비스 선택 (라디오 탭) */}
              <div>
                <label className={`block text-sm font-bold text-slate-900 ${isModal ? "mb-2" : "mb-3"}`}>
                  <span>서비스 선택 <span className="text-rose-500">*</span></span>
                </label>
                <div className={`grid grid-cols-1 sm:grid-cols-3 ${isModal ? "gap-2" : "gap-3"}`}>
                  {SERVICE_TYPES.map((service) => {
                    const isSelected = serviceType === service.id;
                    return (
                      <button
                        type="button"
                        key={service.id}
                        onClick={() => setServiceType(service.id)}
                        className={`${isModal ? "p-2.5" : "p-4"} rounded-sm border text-left transition-all cursor-pointer flex flex-col justify-between ${
                          isSelected
                            ? "border-[#1b589f] bg-[#f0f6fc] ring-2 ring-[#1b589f]/20 shadow-xs"
                            : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-0.5">
                          <span className={`${isModal ? "text-sm" : "text-base"} font-bold ${isSelected ? "text-[#1b589f]" : "text-slate-900"}`}>
                            {service.label}
                          </span>
                          <div
                            className={`w-4 h-4 rounded-full flex items-center justify-center border transition-colors ${
                              isSelected
                                ? "bg-[#1b589f] border-[#1b589f] text-white"
                                : "border-slate-300 bg-white"
                            }`}
                          >
                            {isSelected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                          </div>
                        </div>
                        {!isModal && (
                          <span className="text-xs text-slate-500 font-normal">
                            {service.desc}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. 고객 성함 & 연락처 & 희망 날짜 */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label htmlFor="quote-name" className={`block text-xs font-bold text-slate-900 ${isModal ? "mb-1.5" : "mb-2"}`}>
                    <span>고객 성함 <span className="text-rose-500">*</span></span>
                  </label>
                  <input
                    id="quote-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => {
                      setCustomerName(e.target.value);
                      if (errorMessage) setErrorMessage("");
                    }}
                    placeholder="성함"
                    className={`w-full ${isModal ? "px-3 py-2" : "px-4 py-3"} bg-slate-50 border border-slate-300 rounded-sm text-sm font-medium text-slate-900 placeholder-slate-400 focus:outline-hidden focus:bg-white focus:border-[#1b589f] focus:ring-2 focus:ring-[#1b589f]/20 transition-all`}
                  />
                </div>

                <div>
                  <label htmlFor="quote-phone" className={`block text-xs font-bold text-slate-900 ${isModal ? "mb-1.5" : "mb-2"}`}>
                    <span>연락처 <span className="text-rose-500">*</span></span>
                  </label>
                  <input
                    id="quote-phone"
                    type="tel"
                    value={phone}
                    onChange={handlePhoneChange}
                    placeholder="010-0000-0000"
                    maxLength={13}
                    className={`w-full ${isModal ? "px-3 py-2" : "px-4 py-3"} bg-slate-50 border border-slate-300 rounded-sm text-sm font-medium text-slate-900 placeholder-slate-400 focus:outline-hidden focus:bg-white focus:border-[#1b589f] focus:ring-2 focus:ring-[#1b589f]/20 transition-all`}
                  />
                </div>

                <div>
                  <label htmlFor="quote-date" className={`block text-xs font-bold text-slate-900 ${isModal ? "mb-1.5" : "mb-2"}`}>
                    <span>희망 날짜 <span className="text-rose-500">*</span></span>
                  </label>
                  <div
                    ref={calendarContainerRef}
                    className="relative w-full"
                  >
                    <div
                      id="quote-date"
                      onClick={() => setIsCalendarOpen((prev) => !prev)}
                      className={`w-full ${isModal ? "px-3 py-2" : "px-4 py-3"} bg-slate-50 hover:bg-white border border-slate-300 rounded-sm text-sm font-medium text-slate-900 focus-within:bg-white focus-within:border-[#1b589f] focus-within:ring-2 focus-within:ring-[#1b589f]/20 transition-all cursor-pointer select-none flex items-center justify-between`}
                    >
                      <span className={preferredDate ? "text-slate-900 font-semibold" : "text-slate-400 font-normal"}>
                        {preferredDate || "날짜 선택"}
                      </span>
                      <Calendar className="w-3.5 h-3.5 text-slate-500 pointer-events-none" />
                    </div>

                    {/* Custom Calendar Dropdown Popup */}
                    {isCalendarOpen && (
                      <div className="absolute left-0 top-full mt-2 z-40 w-full sm:w-80 bg-white border border-sky-200 rounded-sm shadow-xl p-4 animate-fadeIn">
                        {/* Header: Month / Year / Prev / Next */}
                        <div className="flex items-center justify-between mb-4">
                          <button
                            type="button"
                            onClick={handlePrevMonth}
                            className="p-1.5 rounded-sm text-slate-600 hover:bg-sky-50 hover:text-[#1b589f] transition-colors cursor-pointer"
                            aria-label="이전 달"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </button>
                          <span className="text-sm font-bold text-slate-900">
                            {viewYear}년 {viewMonth + 1}월
                          </span>
                          <button
                            type="button"
                            onClick={handleNextMonth}
                            className="p-1.5 rounded-sm text-slate-600 hover:bg-sky-50 hover:text-[#1b589f] transition-colors cursor-pointer"
                            aria-label="다음 달"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Weekday Labels */}
                        <div className="grid grid-cols-7 text-center text-xs font-bold mb-2">
                          <span className="text-rose-500">일</span>
                          <span className="text-slate-600">월</span>
                          <span className="text-slate-600">화</span>
                          <span className="text-slate-600">수</span>
                          <span className="text-slate-600">목</span>
                          <span className="text-slate-600">금</span>
                          <span className="text-sky-600">토</span>
                        </div>

                        {/* Days Grid */}
                        <div className="grid grid-cols-7 gap-1 text-center text-xs">
                          {Array.from({ length: firstDayOfWeek }).map((_, i) => (
                            <div key={`empty-${i}`} className="h-8" />
                          ))}
                          {Array.from({ length: totalDaysInMonth }).map((_, i) => {
                            const day = i + 1;
                            const m = String(viewMonth + 1).padStart(2, "0");
                            const d = String(day).padStart(2, "0");
                            const dateStr = `${viewYear}-${m}-${d}`;
                            const isSelected = preferredDate === dateStr;
                            const isToday = todayDateStr === dateStr;
                            const isPast = dateStr < todayDateStr;

                            return (
                              <button
                                key={`day-${day}`}
                                type="button"
                                disabled={isPast}
                                onClick={() => handleSelectDay(day)}
                                className={`h-8 w-full flex items-center justify-center rounded-sm font-medium transition-colors ${
                                  isSelected
                                    ? "bg-[#1b589f] text-white font-bold shadow-xs"
                                    : isPast
                                    ? "text-slate-300 cursor-not-allowed"
                                    : isToday
                                    ? "bg-sky-50 text-[#1b589f] font-bold hover:bg-sky-100 cursor-pointer"
                                    : "text-slate-800 hover:bg-slate-100 cursor-pointer"
                                }`}
                              >
                                {day}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* 3. 지역 & 시/군/구 동적 선택 */}
              <div className={`grid grid-cols-1 sm:grid-cols-2 ${isModal ? "gap-3" : "gap-4"}`}>
                <div>
                  <label htmlFor="quote-province" className={`block text-xs font-bold text-slate-900 ${isModal ? "mb-1.5" : "mb-2"}`}>
                    <span>지역 (전국 시/도) <span className="text-rose-500">*</span></span>
                  </label>
                  <select
                    id="quote-province"
                    value={selectedProvince}
                    onChange={handleProvinceChange}
                    className={`w-full ${isModal ? "px-3 py-2" : "px-4 py-3"} bg-slate-50 border border-slate-300 rounded-sm text-sm font-medium text-slate-900 focus:outline-hidden focus:bg-white focus:border-[#1b589f] focus:ring-2 focus:ring-[#1b589f]/20 transition-all cursor-pointer`}
                  >
                    <option value="">시/도를 선택해 주세요</option>
                    {Object.keys(KOREA_REGIONS).map((prov) => (
                      <option key={prov} value={prov}>
                        {prov}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="quote-district" className={`block text-xs font-bold text-slate-900 ${isModal ? "mb-1.5" : "mb-2"}`}>
                    <span>시/군/구 <span className="text-rose-500">*</span></span>
                  </label>
                  <select
                    id="quote-district"
                    value={selectedDistrict}
                    disabled={!selectedProvince}
                    onChange={(e) => {
                      setSelectedDistrict(e.target.value);
                      if (errorMessage) setErrorMessage("");
                    }}
                    className={`w-full ${isModal ? "px-3 py-2" : "px-4 py-3"} rounded-sm text-sm font-medium border transition-all ${
                      selectedProvince
                        ? "bg-slate-50 border-slate-300 text-slate-900 focus:outline-hidden focus:bg-white focus:border-[#1b589f] focus:ring-2 focus:ring-[#1b589f]/20 cursor-pointer"
                        : "bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed"
                    }`}
                  >
                    <option value="">
                      {selectedProvince ? "시/군/구를 선택해 주세요" : "지역(시/도) 선택 필요"}
                    </option>
                    {selectedProvince &&
                      KOREA_REGIONS[selectedProvince]?.map((district) => (
                        <option key={district} value={district}>
                          {district}
                        </option>
                      ))}
                  </select>
                </div>
              </div>

              {/* 4. 공급 평수/면적 & 베란다 개수 */}
              <div className={`grid grid-cols-1 sm:grid-cols-2 ${isModal ? "gap-3" : "gap-4"}`}>
                <div>
                  <label htmlFor="quote-pyeong" className={`block text-xs font-bold text-slate-900 ${isModal ? "mb-1.5" : "mb-2"}`}>
                    <span>공급 평수 <span className="text-rose-500">*</span></span>
                  </label>

                  <div className="flex items-center gap-2">
                    <input
                      id="quote-pyeong"
                      type="number"
                      min={1}
                      max={areaUnit === "평" ? 200 : 700}
                      value={pyeong}
                      onChange={(e) => {
                        setPyeong(e.target.value);
                        if (errorMessage) setErrorMessage("");
                      }}
                      placeholder="평수"
                      className={`flex-1 ${isModal ? "px-3 py-2" : "px-4 py-3"} bg-slate-50 border border-slate-300 rounded-sm text-sm font-medium text-slate-900 placeholder-slate-400 focus:outline-hidden focus:bg-white focus:border-[#1b589f] focus:ring-2 focus:ring-[#1b589f]/20 transition-all`}
                    />
                    <div className="relative w-20 shrink-0">
                      <select
                        aria-label="면적 단위 선택"
                        value={areaUnit}
                        onChange={(e) => setAreaUnit(e.target.value as "평" | "㎡")}
                        className={`w-full ${isModal ? "px-2 py-2" : "px-4 py-3"} pr-6 bg-slate-50 border border-slate-300 rounded-sm text-sm font-medium text-slate-900 focus:outline-hidden focus:bg-white focus:border-[#1b589f] focus:ring-2 focus:ring-[#1b589f]/20 cursor-pointer appearance-none transition-all`}
                      >
                        <option value="평">평</option>
                        <option value="㎡">㎡</option>
                      </select>
                      <ChevronDown className="w-3.5 h-3.5 text-slate-500 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none stroke-[2]" />
                    </div>
                  </div>
                  {!isModal && (
                    <p className="text-xs text-rose-600 mt-1.5 leading-relaxed font-medium">
                      ※ 아파트의 경우 전용면적이 아닌 <strong>공급/분양 {areaUnit === "평" ? "평수" : "면적"}</strong>로 기재해 주세요.
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="quote-balcony" className={`block text-xs font-bold text-slate-900 ${isModal ? "mb-1.5" : "mb-2"}`}>
                    <span>베란다 개수 <span className="text-rose-500">*</span></span>
                  </label>
                  <div className="flex items-center gap-2">
                    <div className="relative flex-1">
                      <select
                        id="quote-balcony"
                        value={balconyCount}
                        onChange={(e) => {
                          setBalconyCount(e.target.value);
                          if (errorMessage) setErrorMessage("");
                        }}
                        className={`w-full ${isModal ? "px-3 py-2" : "px-4 py-3"} pr-8 bg-slate-50 border border-slate-300 rounded-sm text-sm font-medium focus:outline-hidden focus:bg-white focus:border-[#1b589f] focus:ring-2 focus:ring-[#1b589f]/20 transition-all cursor-pointer appearance-none ${
                          balconyCount ? "text-slate-900" : "text-slate-400"
                        }`}
                      >
                        <option value="" disabled hidden>
                          개수 선택
                        </option>
                        {BALCONY_OPTIONS.map((opt) => (
                          <option key={opt} value={opt} className="text-slate-900">
                            {opt}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="w-3.5 h-3.5 text-slate-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none stroke-[2]" />
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowBalconyGuideModal(true)}
                      className={`${isModal ? "px-2 py-2 text-xs" : "px-3.5 py-3 text-sm"} shrink-0 bg-sky-50 hover:bg-sky-100 text-[#1b589f] border border-sky-200 hover:border-sky-300 rounded-sm font-bold transition-all cursor-pointer shadow-xs whitespace-nowrap`}
                    >
                      안내
                    </button>
                  </div>
                </div>
              </div>

              {/* 5. 추가 서비스 신청 (줄눈시공, 탄성코트) */}
              <div>
                <label className={`block text-xs font-bold text-slate-900 ${isModal ? "mb-2" : "mb-3"}`}>
                  <span>추가 서비스 신청 (선택)</span>
                </label>
                <div className={`grid grid-cols-1 sm:grid-cols-2 ${isModal ? "gap-2" : "gap-3.5"}`}>
                  <label
                    className={`flex items-center gap-2.5 ${isModal ? "p-2" : "p-4"} rounded-sm border cursor-pointer transition-all ${
                      additionalServices.includes("줄눈시공")
                        ? "border-[#1b589f] bg-sky-50/70 ring-1 ring-[#1b589f]"
                        : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={additionalServices.includes("줄눈시공")}
                      onChange={() => toggleAdditionalService("줄눈시공")}
                      className="sr-only"
                    />
                    <div
                      className={`w-4 h-4 rounded-xs flex items-center justify-center border transition-colors shrink-0 ${
                        additionalServices.includes("줄눈시공")
                          ? "bg-[#1b589f] border-[#1b589f] text-white"
                          : "border-slate-300 bg-white"
                      }`}
                    >
                      {additionalServices.includes("줄눈시공") && (
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      )}
                    </div>
                    <div>
                      <span className={`${isModal ? "text-xs" : "text-sm"} font-bold text-slate-900 block`}>
                        줄눈시공
                      </span>
                      {!isModal && (
                        <span className="text-xs text-slate-500 font-normal">
                          욕실/현관/베란다 타일 곰팡이 방지 친환경 줄눈
                        </span>
                      )}
                    </div>
                  </label>

                  <label
                    className={`flex items-center gap-2.5 ${isModal ? "p-2" : "p-4"} rounded-sm border cursor-pointer transition-all ${
                      additionalServices.includes("탄성코트")
                        ? "border-[#1b589f] bg-sky-50/70 ring-1 ring-[#1b589f]"
                        : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={additionalServices.includes("탄성코트")}
                      onChange={() => toggleAdditionalService("탄성코트")}
                      className="sr-only"
                    />
                    <div
                      className={`w-4 h-4 rounded-xs flex items-center justify-center border transition-colors shrink-0 ${
                        additionalServices.includes("탄성코트")
                          ? "bg-[#1b589f] border-[#1b589f] text-white"
                          : "border-slate-300 bg-white"
                      }`}
                    >
                      {additionalServices.includes("탄성코트") && (
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      )}
                    </div>
                    <div>
                      <span className={`${isModal ? "text-xs" : "text-sm"} font-bold text-slate-900 block`}>
                        탄성코트
                      </span>
                      {!isModal && (
                        <span className="text-xs text-slate-500 font-normal">
                          베란다/세탁실/실외기실 결로 및 곰팡이 완벽 방지
                        </span>
                      )}
                    </div>
                  </label>
                </div>
              </div>

              {/* 개인정보 수집 및 이용 동의 */}
              <div className={`${isModal ? "pt-1" : "pt-2"} border-t border-slate-100 flex items-center justify-between`}>
                <label className="flex items-center gap-2.5 cursor-pointer text-[10px] sm:text-xs text-slate-600 font-normal select-none">
                  <input
                    type="checkbox"
                    checked={privacyAgreed}
                    onChange={(e) => setPrivacyAgreed(e.target.checked)}
                    className="w-3.5 h-3.5 text-[#1b589f] rounded-xs border-slate-300 focus:ring-[#1b589f]"
                  />
                  <span>
                    [필수] 개인정보 수집 및 이용에 동의합니다.
                  </span>
                </label>
              </div>

              {/* Error Alert */}
              {errorMessage && (
                <div className={`${isModal ? "p-2" : "p-3.5"} rounded-sm bg-rose-50 border border-rose-200 text-rose-700 text-[10px] sm:text-xs font-semibold flex items-center gap-2 animate-shake`}>
                  <span className="w-1 h-1 rounded-full bg-rose-600 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Submit Button */}
              <div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full ${isModal ? "py-3" : "py-4"} px-6 bg-[#1b589f] hover:bg-[#164883] disabled:bg-slate-400 text-white font-extrabold ${isModal ? "text-sm" : "text-base sm:text-lg"} rounded-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer group`}
                >
                  <span>{isSubmitting ? "접수 중..." : "무료 견적 받기"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </motion.div>

      {/* Submission Success Modal */}
      {isSubmitted && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-sm border border-sky-200 text-slate-900 max-w-md w-full p-6 sm:p-8 shadow-2xl space-y-5 animate-scaleUp">
            <div className="w-14 h-14 rounded-full bg-sky-50 text-[#1b589f] border border-sky-200 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8 text-[#1b589f]" />
            </div>

            <div className="text-center space-y-1.5">
              <h3 className="text-xl font-bold text-slate-900">
                무료 견적 신청이 완료되었습니다!
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 font-normal leading-relaxed">
                접수해 주신 정보를 바탕으로 전문 상담원이<br />
                남겨주신 연락처로 신속히 연락드리겠습니다.
              </p>
            </div>

            {/* Summary Box */}
            <div className="p-4 bg-sky-50/70 border border-sky-200/80 rounded-sm space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">고객 성함:</span>
                <span className="font-bold text-slate-900">{customerName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">선택 서비스:</span>
                <span className="font-bold text-slate-900">{serviceType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">연락처:</span>
                <span className="font-semibold text-slate-900">{phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">시공 지역:</span>
                <span className="font-semibold text-slate-900">{selectedProvince} {selectedDistrict}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">공급 면적 / 베란다:</span>
                <span className="font-semibold text-slate-900">{pyeong}{areaUnit} / {balconyCount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">시공 희망일:</span>
                <span className="font-semibold text-slate-900">{preferredDate}</span>
              </div>
              {additionalServices.length > 0 && (
                <div className="flex justify-between pt-1 border-t border-sky-200/60">
                  <span className="text-slate-500">추가 서비스:</span>
                  <span className="font-bold text-[#1b589f]">{additionalServices.join(", ")}</span>
                </div>
              )}
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={handleResetForm}
                className="w-full py-3 bg-[#1b589f] text-white font-bold rounded-sm text-sm hover:bg-[#164883] transition-colors cursor-pointer shadow-xs text-center"
              >
                확인
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Balcony Guide Modal */}
      {showBalconyGuideModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-sm border border-sky-200 text-slate-900 max-w-2xl sm:max-w-3xl w-full max-h-[92vh] overflow-y-auto p-5 sm:p-7 shadow-2xl space-y-5 animate-scaleUp">
            <div className="flex items-center justify-between pb-3.5 border-b border-slate-200 sticky top-0 bg-white z-10">
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
                <span>베란다(발코니) 개수 확인 안내</span>
              </h3>
              <button
                type="button"
                onClick={() => setShowBalconyGuideModal(false)}
                className="p-1.5 rounded-sm text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                aria-label="닫기"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Floorplan Veranda Guide Image */}
            <div className="bg-slate-50 p-3 sm:p-4 rounded-sm border border-slate-200 flex flex-col items-center">
              <img
                src="/veranda.webp"
                alt="베란다(발코니) 개수 확인 예시 평면도"
                className="w-full max-w-lg sm:max-w-xl h-auto max-h-[460px] sm:max-h-[540px] object-contain rounded-xs shadow-xs"
                loading="eager"
              />
              <p className="text-xs sm:text-sm text-center text-slate-600 mt-2 font-semibold">
                ※ 평면도 예시: 붉은색 테두리로 표시된 미확장 발코니/다용도실 영역
              </p>
            </div>

            <div className="text-sm sm:text-base text-slate-800 leading-relaxed py-1">
              <ul className="list-disc pl-5 space-y-2.5 text-slate-800 text-sm sm:text-base">
                <li>위 도면의 경우, 베란다(발코니) 5개로 환산됩니다.</li>
                <li>연결형 베란다(통베란다)는 구역별로 개수를 환산합니다.</li>
                <li>베란다가 연결되어 있더라도 거실, 방1, 방2 등 각 공간별로 구분하여 개수를 카운트해주세요.</li>
                <li>세탁실 및 다용도실도 베란다로 카운트됩니다.</li>
                <li>아파트 외 건물의 경우 일부 공간은 기본 청소 항목에 포함되지 않을 수 있습니다.</li>
                <li>실제 현장 상황에 따라 개수가 달라질 수 있으므로, 최종 베란다 개수는 현장 확인 후 확정될 수 있습니다.</li>
              </ul>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => setShowBalconyGuideModal(false)}
                className="w-full py-3 sm:py-3.5 bg-[#1b589f] text-white font-bold rounded-sm text-sm sm:text-base hover:bg-[#164883] transition-colors cursor-pointer shadow-xs"
              >
                확인 완료
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
