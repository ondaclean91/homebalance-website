import React, { useState } from "react";
import { ReviewItem, InquiryItem, ServiceType, InquiryStatus } from "../types";
import {
  LayoutDashboard,
  MessageSquare,
  PhoneCall,
  Plus,
  Trash2,
  Edit2,
  CheckCircle,
  Eye,
  EyeOff,
  Search,
  X,
  Save,
  Check,
} from "lucide-react";

interface AdminPageProps {
  reviews: ReviewItem[];
  setReviews: React.Dispatch<React.SetStateAction<ReviewItem[]>>;
  inquiries: InquiryItem[];
  setInquiries: React.Dispatch<React.SetStateAction<InquiryItem[]>>;
}

export const AdminPage: React.FC<AdminPageProps> = ({
  reviews,
  setReviews,
  inquiries,
  setInquiries,
}) => {
  const [activeTab, setActiveTab] = useState<"dashboard" | "reviews" | "inquiries">(
    "dashboard"
  );

  // Review modal state
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [editingReview, setEditingReview] = useState<ReviewItem | null>(null);
  const [reviewForm, setReviewForm] = useState<{
    title: string;
    serviceType: ServiceType;
    region: string;
    dwellingType: string;
    content: string;
    satisfactionPoints: string;
    isVisible: boolean;
  }>({
    title: "",
    serviceType: "입주청소",
    region: "서울 강남구",
    dwellingType: "아파트 34평",
    content: "",
    satisfactionPoints: "수납장 100% 탈거, 친환경 세제 청결",
    isVisible: true,
  });

  // Inquiry modal state
  const [isInquiryModalOpen, setIsInquiryModalOpen] = useState(false);
  const [inquiryForm, setInquiryForm] = useState({
    customerName: "",
    phone: "",
    dwellingInfo: "아파트 32평 신축",
    desiredService: "입주청소 + 줄눈",
    desiredDate: "2026-04-10",
    memo: "전화 상담 접수 건",
  });

  // KPI Calculations
  const totalReviews = reviews.length;
  const visibleReviews = reviews.filter((r) => r.isVisible).length;
  const totalInquiries = inquiries.length;
  const todayYMD = new Date().toISOString().slice(0, 10);
  const todayInquiries = inquiries.filter((i) => {
    const dateStr = i.receivedAt || i.createdAt || "";
    return dateStr.includes(todayYMD) || dateStr.includes("2026-03-21") || dateStr.includes("2025-03-31");
  }).length;
  const pendingInquiries = inquiries.filter(
    (i) => i.status === "접수완료" || i.status === "상담중" || i.status === "신규"
  ).length;

  // Review Actions
  const handleToggleReviewVisibility = (id: string) => {
    setReviews((prev) =>
      prev.map((r) => (r.id === id ? { ...r, isVisible: !r.isVisible } : r))
    );
  };

  const handleDeleteReview = (id: string) => {
    if (confirm("정말 이 후기를 삭제하시겠습니까?")) {
      setReviews((prev) => prev.filter((r) => r.id !== id));
    }
  };

  const handleOpenReviewCreate = () => {
    setEditingReview(null);
    setReviewForm({
      title: "",
      serviceType: "입주청소",
      region: "서울 강남구",
      dwellingType: "아파트 34평",
      content: "",
      satisfactionPoints: "수납장 100% 탈거, 친환경 세제",
      isVisible: true,
    });
    setIsReviewModalOpen(true);
  };

  const handleOpenReviewEdit = (review: ReviewItem) => {
    setEditingReview(review);
    setReviewForm({
      title: review.title,
      serviceType: review.serviceType,
      region: review.region,
      dwellingType: review.dwellingType || "",
      content: review.content,
      satisfactionPoints: review.satisfactionPoints ? review.satisfactionPoints.join(", ") : "",
      isVisible: review.isVisible,
    });
    setIsReviewModalOpen(true);
  };

  const handleSaveReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewForm.title || !reviewForm.content) {
      alert("제목과 내용을 입력해주세요.");
      return;
    }

    const points = reviewForm.satisfactionPoints
      .split(",")
      .map((p) => p.trim())
      .filter(Boolean);

    if (editingReview) {
      // Edit
      setReviews((prev) =>
        prev.map((r) =>
          r.id === editingReview.id
            ? {
                ...r,
                title: reviewForm.title,
                serviceType: reviewForm.serviceType,
                region: reviewForm.region,
                dwellingType: reviewForm.dwellingType,
                content: reviewForm.content,
                satisfactionPoints: points,
                isVisible: reviewForm.isVisible,
              }
            : r
        )
      );
    } else {
      // Create new
      const newReview: ReviewItem = {
        id: `rev-${Date.now()}`,
        serviceType: reviewForm.serviceType,
        region: reviewForm.region,
        dwellingType: reviewForm.dwellingType,
        title: reviewForm.title,
        content: reviewForm.content,
        satisfactionPoints: points,
        thumbnail: "review-new-thumb",
        images: ["review-detail-01"],
        createdAt: new Date().toISOString().slice(0, 10),
        isVisible: reviewForm.isVisible,
        featured: false,
        rating: 5,
      };
      setReviews((prev) => [newReview, ...prev]);
    }
    setIsReviewModalOpen(false);
  };

  // Inquiry Actions
  const handleStatusChange = (id: string, newStatus: InquiryStatus) => {
    setInquiries((prev) =>
      prev.map((inq) => (inq.id === id ? { ...inq, status: newStatus } : inq))
    );
  };

  const handleMemoChange = (id: string, newMemo: string) => {
    setInquiries((prev) =>
      prev.map((inq) => (inq.id === id ? { ...inq, memo: newMemo } : inq))
    );
  };

  const handleSaveInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryForm.customerName || !inquiryForm.phone) {
      alert("고객명과 연락처를 입력해주세요.");
      return;
    }

    const todayStr = new Date().toISOString().slice(0, 10);
    const newInq: InquiryItem = {
      id: `inq-${Date.now()}`,
      customerName: inquiryForm.customerName,
      phoneNumber: inquiryForm.phone,
      phone: inquiryForm.phone,
      receivedAt: todayStr,
      createdAt: todayStr,
      dwellingInfo: inquiryForm.dwellingInfo,
      service: inquiryForm.desiredService,
      desiredService: inquiryForm.desiredService,
      desiredDate: inquiryForm.desiredDate,
      status: "접수완료",
      memo: inquiryForm.memo,
    };

    setInquiries((prev) => [newInq, ...prev]);
    setIsInquiryModalOpen(false);
    setInquiryForm({
      customerName: "",
      phone: "",
      dwellingInfo: "아파트 32평 신축",
      desiredService: "입주청소 + 줄눈",
      desiredDate: "2026-04-10",
      memo: "전화 상담 접수 건",
    });
  };

  return (
    <main id="admin-portal-content" className="pt-24 pb-20 w-full bg-[#f0f6fc] min-h-screen text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Admin Header */}
        <div className="bg-[#1b589f] border border-sky-300/30 rounded-sm p-6 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-md text-white">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-white text-[#1b589f] font-bold">
                INTERNAL CONSOLE
              </span>
              <span className="text-xs text-blue-100 font-mono">
                HOME+BALANCE ADMIN v1.0
              </span>
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight mt-1">
              홈밸런스 운영 관리자 포털
            </h1>
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center gap-2 bg-[#14447c] p-1 rounded-sm border border-white/15">
            <button
              onClick={() => setActiveTab("dashboard")}
              className={`flex items-center gap-2 px-4 py-2 rounded-xs text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === "dashboard"
                  ? "bg-white text-[#1b589f] shadow-sm font-bold"
                  : "text-blue-100 hover:text-white"
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>대시보드</span>
            </button>
            <button
              onClick={() => setActiveTab("reviews")}
              className={`flex items-center gap-2 px-4 py-2 rounded-xs text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === "reviews"
                  ? "bg-white text-[#1b589f] shadow-sm font-bold"
                  : "text-blue-100 hover:text-white"
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span>후기 관리 ({totalReviews})</span>
            </button>
            <button
              onClick={() => setActiveTab("inquiries")}
              className={`flex items-center gap-2 px-4 py-2 rounded-xs text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === "inquiries"
                  ? "bg-white text-[#1b589f] shadow-sm font-bold"
                  : "text-blue-100 hover:text-white"
              }`}
            >
              <PhoneCall className="w-4 h-4" />
              <span>상담/문의 ({pendingInquiries})</span>
            </button>
          </div>
        </div>

        {/* TAB 1: DASHBOARD */}
        {activeTab === "dashboard" && (
          <div className="space-y-8">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white border border-neutral-200 rounded-sm p-6 shadow-xs">
                <span className="text-xs font-mono text-neutral-400 block mb-1">
                  TODAY INQUIRIES
                </span>
                <div className="flex items-baseline justify-between">
                  <span className="text-3xl font-extrabold text-neutral-900 font-mono">
                    {todayInquiries}건
                  </span>
                  <span className="text-xs text-emerald-600 font-semibold">
                    실시간 접수중
                  </span>
                </div>
                <p className="text-xs text-neutral-500 mt-2">오늘 전화 유입 및 등록 건수</p>
              </div>

              <div className="bg-white border border-neutral-200 rounded-sm p-6 shadow-xs">
                <span className="text-xs font-mono text-neutral-400 block mb-1">
                  PENDING ACTIONS
                </span>
                <div className="flex items-baseline justify-between">
                  <span className="text-3xl font-extrabold text-neutral-900 font-mono">
                    {pendingInquiries}건
                  </span>
                  <span className="text-xs text-amber-600 font-semibold">
                    상담 처리 필요
                  </span>
                </div>
                <p className="text-xs text-neutral-500 mt-2">접수완료 및 상담중 상태</p>
              </div>

              <div className="bg-white border border-neutral-200 rounded-sm p-6 shadow-xs">
                <span className="text-xs font-mono text-neutral-400 block mb-1">
                  TOTAL REVIEWS
                </span>
                <div className="flex items-baseline justify-between">
                  <span className="text-3xl font-extrabold text-neutral-900 font-mono">
                    {totalReviews}건
                  </span>
                  <span className="text-xs text-neutral-500 font-mono">
                    ACTIVE
                  </span>
                </div>
                <p className="text-xs text-neutral-500 mt-2">등록된 전체 고객 후기 수</p>
              </div>

              <div className="bg-white border border-neutral-200 rounded-sm p-6 shadow-xs">
                <span className="text-xs font-mono text-neutral-400 block mb-1">
                  VISIBLE ON WEB
                </span>
                <div className="flex items-baseline justify-between">
                  <span className="text-3xl font-extrabold text-neutral-900 font-mono">
                    {visibleReviews}건
                  </span>
                  <span className="text-xs text-blue-600 font-semibold">
                    공개 노출율 {Math.round((visibleReviews / (totalReviews || 1)) * 100)}%
                  </span>
                </div>
                <p className="text-xs text-neutral-500 mt-2">홈페이지 화면 노출 활성 건</p>
              </div>
            </div>

            {/* Split tables: Recent Inquiries & Recent Reviews */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Recent Inquiries */}
              <div className="bg-white border border-neutral-200 rounded-sm p-6 shadow-xs space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-neutral-200">
                  <h3 className="text-base font-bold text-neutral-900">
                    최근 상담 접수 내역
                  </h3>
                  <button
                    onClick={() => setActiveTab("inquiries")}
                    className="text-xs text-neutral-500 hover:text-neutral-900 font-medium"
                  >
                    전체보기 &rarr;
                  </button>
                </div>
                <div className="divide-y divide-neutral-100 text-xs">
                  {inquiries.slice(0, 4).map((inq) => {
                    const phone = inq.phoneNumber || inq.phone || "";
                    const service = inq.desiredService || inq.service || "";
                    const dwelling = inq.dwellingInfo || inq.region || "";
                    return (
                      <div key={inq.id} className="py-3 flex items-center justify-between">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-neutral-900">{inq.customerName}</span>
                            <span className="text-neutral-400 font-mono">{phone}</span>
                          </div>
                          <p className="text-neutral-600 mt-0.5">{service} · {dwelling}</p>
                        </div>
                        <span
                          className={`px-2 py-0.5 rounded-xs font-semibold text-[11px] ${
                            inq.status === "예약완료"
                              ? "bg-emerald-100 text-emerald-800"
                              : inq.status === "상담중"
                              ? "bg-blue-100 text-blue-800"
                              : inq.status === "접수완료" || inq.status === "신규"
                              ? "bg-amber-100 text-amber-800"
                              : "bg-neutral-100 text-neutral-600"
                          }`}
                        >
                          {inq.status}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Recent Reviews */}
              <div className="bg-white border border-neutral-200 rounded-sm p-6 shadow-xs space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-neutral-200">
                  <h3 className="text-base font-bold text-neutral-900">
                    최근 등록된 고객 후기
                  </h3>
                  <button
                    onClick={() => setActiveTab("reviews")}
                    className="text-xs text-neutral-500 hover:text-neutral-900 font-medium"
                  >
                    전체보기 &rarr;
                  </button>
                </div>
                <div className="divide-y divide-neutral-100 text-xs">
                  {reviews.slice(0, 4).map((rev) => (
                    <div key={rev.id} className="py-3 flex items-center justify-between">
                      <div className="max-w-[70%]">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-neutral-900">{rev.serviceType}</span>
                          <span className="text-neutral-400 font-mono">{rev.region}</span>
                        </div>
                        <p className="text-neutral-700 truncate mt-0.5">"{rev.title}"</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`px-2 py-0.5 rounded-xs font-mono text-[11px] ${
                            rev.isVisible
                              ? "bg-neutral-900 text-white"
                              : "bg-neutral-200 text-neutral-500"
                          }`}
                        >
                          {rev.isVisible ? "노출중" : "숨김"}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: REVIEWS MANAGEMENT */}
        {activeTab === "reviews" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 border border-neutral-200 rounded-sm shadow-xs">
              <div>
                <h2 className="text-lg font-bold text-neutral-900">
                  고객 후기 관리
                </h2>
                <p className="text-xs text-neutral-500 mt-1">
                  홈페이지에 노출되는 후기를 등록, 수정, 삭제하고 노출 여부를 토글할 수 있습니다.
                </p>
              </div>
              <button
                id="admin-create-review-btn"
                onClick={handleOpenReviewCreate}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-neutral-900 text-white rounded-sm text-xs font-semibold hover:bg-neutral-800 transition-colors cursor-pointer shadow-xs"
              >
                <Plus className="w-4 h-4" />
                <span>새 후기 등록하기</span>
              </button>
            </div>

            {/* Reviews Table */}
            <div className="bg-white border border-neutral-200 rounded-sm shadow-xs overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-neutral-50 border-b border-neutral-200 text-neutral-500 font-mono uppercase">
                  <tr>
                    <th className="p-4">구분</th>
                    <th className="p-4">지역/주거형태</th>
                    <th className="p-4">후기 제목</th>
                    <th className="p-4">작성일</th>
                    <th className="p-4 text-center">웹 노출</th>
                    <th className="p-4 text-right">관리</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200 text-neutral-700">
                  {reviews.map((rev) => (
                    <tr key={rev.id} className="hover:bg-neutral-50/70 transition-colors">
                      <td className="p-4">
                        <span className="font-semibold px-2 py-0.5 rounded bg-neutral-100 text-neutral-800">
                          {rev.serviceType}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="font-medium text-neutral-900">{rev.region}</div>
                        <div className="text-neutral-400 text-[11px]">{rev.dwellingType || "-"}</div>
                      </td>
                      <td className="p-4 max-w-sm">
                        <p className="font-bold text-neutral-900 truncate">"{rev.title}"</p>
                        <p className="text-neutral-500 truncate text-[11px]">{rev.content}</p>
                      </td>
                      <td className="p-4 font-mono text-neutral-500 whitespace-nowrap">
                        {rev.createdAt}
                      </td>
                      <td className="p-4 text-center">
                        <button
                          onClick={() => handleToggleReviewVisibility(rev.id)}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-xs font-mono text-[11px] font-semibold cursor-pointer transition-colors ${
                            rev.isVisible
                              ? "bg-neutral-900 text-white hover:bg-neutral-800"
                              : "bg-neutral-200 text-neutral-500 hover:bg-neutral-300"
                          }`}
                        >
                          {rev.isVisible ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                          <span>{rev.isVisible ? "ON" : "OFF"}</span>
                        </button>
                      </td>
                      <td className="p-4 text-right space-x-2 whitespace-nowrap">
                        <button
                          onClick={() => handleOpenReviewEdit(rev)}
                          className="p-1.5 text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 rounded cursor-pointer"
                          title="수정"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteReview(rev.id)}
                          className="p-1.5 text-red-500 hover:text-red-700 hover:bg-red-50 rounded cursor-pointer"
                          title="삭제"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: INQUIRIES MANAGEMENT */}
        {activeTab === "inquiries" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 border border-neutral-200 rounded-sm shadow-xs">
              <div>
                <h2 className="text-lg font-bold text-neutral-900">
                  전화 상담 및 접수 내역 관리
                </h2>
                <p className="text-xs text-neutral-500 mt-1">
                  유선 상담으로 유입된 고객의 예약 진행 상태와 상담 메모를 기록하고 관리합니다.
                </p>
              </div>
              <button
                onClick={() => setIsInquiryModalOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-neutral-900 text-white rounded-sm text-xs font-semibold hover:bg-neutral-800 transition-colors cursor-pointer shadow-xs"
              >
                <Plus className="w-4 h-4" />
                <span>신규 상담 등록하기</span>
              </button>
            </div>

            {/* Inquiries Table */}
            <div className="bg-white border border-neutral-200 rounded-sm shadow-xs overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-neutral-50 border-b border-neutral-200 text-neutral-500 font-mono uppercase">
                  <tr>
                    <th className="p-4">접수일</th>
                    <th className="p-4">고객명/연락처</th>
                    <th className="p-4">주거형태/평수</th>
                    <th className="p-4">희망 서비스/일정</th>
                    <th className="p-4">상담 상태</th>
                    <th className="p-4">관리 메모</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200 text-neutral-700">
                  {inquiries.map((inq) => {
                    const date = inq.receivedAt || inq.createdAt || "-";
                    const phone = inq.phoneNumber || inq.phone || "-";
                    const dwelling = inq.dwellingInfo || inq.region || "-";
                    const service = inq.desiredService || inq.service || "-";
                    return (
                      <tr key={inq.id} className="hover:bg-neutral-50/70 transition-colors">
                        <td className="p-4 font-mono text-neutral-500 whitespace-nowrap">
                          {date}
                        </td>
                        <td className="p-4">
                          <div className="font-bold text-neutral-900">{inq.customerName}</div>
                          <div className="text-neutral-500 font-mono text-[11px]">{phone}</div>
                        </td>
                        <td className="p-4 font-medium text-neutral-800">
                          {dwelling}
                        </td>
                        <td className="p-4">
                          <div className="font-semibold text-neutral-900">{service}</div>
                          <div className="text-neutral-500 text-[11px] font-mono">
                            {inq.desiredDate ? `희망일: ${inq.desiredDate}` : inq.content?.slice(0, 30)}
                          </div>
                        </td>
                        <td className="p-4 whitespace-nowrap">
                          <select
                            value={inq.status}
                            onChange={(e) =>
                              handleStatusChange(inq.id, e.target.value as InquiryStatus)
                            }
                            className="text-xs font-semibold px-2 py-1 border border-neutral-300 rounded bg-white focus:outline-none focus:border-neutral-900 cursor-pointer"
                          >
                            <option value="접수완료">접수완료</option>
                            <option value="상담중">상담중</option>
                            <option value="예약완료">예약완료</option>
                            <option value="취소">취소</option>
                            <option value="신규">신규</option>
                            <option value="보류">보류</option>
                            <option value="종료">종료</option>
                          </select>
                        </td>
                        <td className="p-4 min-w-[200px]">
                          <input
                            type="text"
                            value={inq.memo}
                            onChange={(e) => handleMemoChange(inq.id, e.target.value)}
                            placeholder="상담 메모 입력..."
                            className="w-full text-xs p-1.5 border border-neutral-200 rounded focus:border-neutral-900 focus:outline-none bg-neutral-50/50"
                          />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* MODAL: Review Create/Edit */}
      {isReviewModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-sm border border-neutral-300 max-w-xl w-full p-6 shadow-2xl space-y-5 animate-fadeIn">
            <div className="flex items-center justify-between pb-3 border-b border-neutral-200">
              <h3 className="text-base font-bold text-neutral-900">
                {editingReview ? "후기 수정하기" : "새 후기 등록하기"}
              </h3>
              <button
                onClick={() => setIsReviewModalOpen(false)}
                className="p-1 hover:bg-neutral-100 rounded text-neutral-400 hover:text-neutral-900 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveReview} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-medium text-neutral-700 mb-1">
                    서비스 구분
                  </label>
                  <select
                    value={reviewForm.serviceType}
                    onChange={(e) =>
                      setReviewForm({ ...reviewForm, serviceType: e.target.value as ServiceType })
                    }
                    className="w-full p-2 border border-neutral-300 rounded focus:outline-none focus:border-neutral-900"
                  >
                    <option value="입주청소">입주청소</option>
                    <option value="이사청소">이사청소</option>
                    <option value="거주청소">거주청소</option>
                    <option value="줄눈시공">줄눈시공</option>
                    <option value="탄성코트">탄성코트</option>
                  </select>
                </div>
                <div>
                  <label className="block font-medium text-neutral-700 mb-1">
                    지역
                  </label>
                  <input
                    type="text"
                    value={reviewForm.region}
                    onChange={(e) =>
                      setReviewForm({ ...reviewForm, region: e.target.value })
                    }
                    placeholder="예: 서울 강남구"
                    className="w-full p-2 border border-neutral-300 rounded focus:outline-none focus:border-neutral-900"
                  />
                </div>
              </div>

              <div>
                <label className="block font-medium text-neutral-700 mb-1">
                  주거 형태 / 평수
                </label>
                <input
                  type="text"
                  value={reviewForm.dwellingType}
                  onChange={(e) =>
                    setReviewForm({ ...reviewForm, dwellingType: e.target.value })
                  }
                  placeholder="예: 신축 아파트 34평"
                  className="w-full p-2 border border-neutral-300 rounded focus:outline-none focus:border-neutral-900"
                />
              </div>

              <div>
                <label className="block font-medium text-neutral-700 mb-1">
                  후기 제목
                </label>
                <input
                  type="text"
                  value={reviewForm.title}
                  onChange={(e) =>
                    setReviewForm({ ...reviewForm, title: e.target.value })
                  }
                  placeholder="제목을 입력하세요"
                  className="w-full p-2 border border-neutral-300 rounded focus:outline-none focus:border-neutral-900"
                  required
                />
              </div>

              <div>
                <label className="block font-medium text-neutral-700 mb-1">
                  만족 포인트 (쉼표로 구분)
                </label>
                <input
                  type="text"
                  value={reviewForm.satisfactionPoints}
                  onChange={(e) =>
                    setReviewForm({
                      ...reviewForm,
                      satisfactionPoints: e.target.value,
                    })
                  }
                  placeholder="예: 수납장 탈거, 친환경 세제, 스팀 살균"
                  className="w-full p-2 border border-neutral-300 rounded focus:outline-none focus:border-neutral-900"
                />
              </div>

              <div>
                <label className="block font-medium text-neutral-700 mb-1">
                  후기 본문
                </label>
                <textarea
                  rows={4}
                  value={reviewForm.content}
                  onChange={(e) =>
                    setReviewForm({ ...reviewForm, content: e.target.value })
                  }
                  placeholder="고객 후기 본문을 입력하세요"
                  className="w-full p-2 border border-neutral-300 rounded focus:outline-none focus:border-neutral-900"
                  required
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="rev-visible-checkbox"
                  checked={reviewForm.isVisible}
                  onChange={(e) =>
                    setReviewForm({ ...reviewForm, isVisible: e.target.checked })
                  }
                  className="rounded border-neutral-300 cursor-pointer"
                />
                <label htmlFor="rev-visible-checkbox" className="font-medium text-neutral-700 cursor-pointer">
                  홈페이지에 즉시 공개 노출
                </label>
              </div>

              <div className="pt-4 border-t border-neutral-200 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsReviewModalOpen(false)}
                  className="px-4 py-2 border border-neutral-300 rounded text-neutral-700 hover:bg-neutral-100 cursor-pointer"
                >
                  취소
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-neutral-900 text-white rounded font-medium hover:bg-neutral-800 cursor-pointer"
                >
                  저장하기
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: Inquiry Create */}
      {isInquiryModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-sm border border-neutral-300 max-w-md w-full p-6 shadow-2xl space-y-5 animate-fadeIn">
            <div className="flex items-center justify-between pb-3 border-b border-neutral-200">
              <h3 className="text-base font-bold text-neutral-900">
                전화 상담 내역 직접 등록
              </h3>
              <button
                onClick={() => setIsInquiryModalOpen(false)}
                className="p-1 hover:bg-neutral-100 rounded text-neutral-400 hover:text-neutral-900 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveInquiry} className="space-y-4 text-xs">
              <div>
                <label className="block font-medium text-neutral-700 mb-1">고객명</label>
                <input
                  type="text"
                  value={inquiryForm.customerName}
                  onChange={(e) => setInquiryForm({ ...inquiryForm, customerName: e.target.value })}
                  placeholder="예: 홍길동"
                  className="w-full p-2 border border-neutral-300 rounded focus:outline-none focus:border-neutral-900"
                  required
                />
              </div>

              <div>
                <label className="block font-medium text-neutral-700 mb-1">연락처</label>
                <input
                  type="text"
                  value={inquiryForm.phone}
                  onChange={(e) => setInquiryForm({ ...inquiryForm, phone: e.target.value })}
                  placeholder="예: 010-1234-5678"
                  className="w-full p-2 border border-neutral-300 rounded focus:outline-none focus:border-neutral-900"
                  required
                />
              </div>

              <div>
                <label className="block font-medium text-neutral-700 mb-1">주거형태 / 평수</label>
                <input
                  type="text"
                  value={inquiryForm.dwellingInfo}
                  onChange={(e) => setInquiryForm({ ...inquiryForm, dwellingInfo: e.target.value })}
                  placeholder="예: 아파트 34평 신축"
                  className="w-full p-2 border border-neutral-300 rounded focus:outline-none focus:border-neutral-900"
                />
              </div>

              <div>
                <label className="block font-medium text-neutral-700 mb-1">희망 서비스</label>
                <input
                  type="text"
                  value={inquiryForm.desiredService}
                  onChange={(e) => setInquiryForm({ ...inquiryForm, desiredService: e.target.value })}
                  placeholder="예: 입주청소 + 줄눈시공"
                  className="w-full p-2 border border-neutral-300 rounded focus:outline-none focus:border-neutral-900"
                />
              </div>

              <div>
                <label className="block font-medium text-neutral-700 mb-1">희망 시공 일자</label>
                <input
                  type="date"
                  value={inquiryForm.desiredDate}
                  onChange={(e) => setInquiryForm({ ...inquiryForm, desiredDate: e.target.value })}
                  className="w-full p-2 border border-neutral-300 rounded focus:outline-none focus:border-neutral-900 font-mono"
                />
              </div>

              <div>
                <label className="block font-medium text-neutral-700 mb-1">상담 메모</label>
                <textarea
                  rows={2}
                  value={inquiryForm.memo}
                  onChange={(e) => setInquiryForm({ ...inquiryForm, memo: e.target.value })}
                  placeholder="특이사항 및 통화 메모"
                  className="w-full p-2 border border-neutral-300 rounded focus:outline-none focus:border-neutral-900"
                />
              </div>

              <div className="pt-4 border-t border-neutral-200 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsInquiryModalOpen(false)}
                  className="px-4 py-2 border border-neutral-300 rounded text-neutral-700 hover:bg-neutral-100 cursor-pointer"
                >
                  취소
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-neutral-900 text-white rounded font-medium hover:bg-neutral-800 cursor-pointer"
                >
                  등록하기
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
};
