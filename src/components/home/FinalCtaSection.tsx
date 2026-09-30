import React, { useState } from "react";
import { CheckCircle, Sparkles, X, Send } from "lucide-react";

export const FinalCtaSection: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "입주청소",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="home-final-cta-section"
      className="py-24 bg-[#eef5fc] text-slate-900 relative overflow-hidden border-t border-sky-200"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center space-y-6">
          <div className="space-y-2">
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-snug sm:leading-snug">
              어디서 시작하셔도 좋습니다.
              <br />
              충분히 비교해 보시고, 가족에게 따뜻한 공간을 선사하세요.
            </h2>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => {
                setSubmitted(false);
                setIsModalOpen(true);
              }}
              className="w-full sm:w-auto px-8 py-4 bg-[#1b589f] text-white font-bold rounded-lg hover:bg-[#154782] transition-colors shadow-md flex items-center justify-center gap-2 cursor-pointer hover-btn-lift text-base"
            >
              <span>무료 견적 문의</span>
            </button>
          </div>
        </div>
      </div>

      {/* 가폼(Temporary Consultation Form Modal) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white text-slate-900 border border-sky-100 w-full max-w-lg rounded-xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="flex items-center justify-between p-5 border-b border-sky-100 bg-sky-50/50">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#1b589f]" />
                <h3 className="font-bold text-base text-slate-900">
                  간편 무료 견적 & 상담 신청 (가폼)
                </h3>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-12 h-12 bg-sky-100 text-[#1b589f] rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-bold text-slate-900">
                    상담 신청이 접수되었습니다!
                  </h4>
                  <p className="text-xs text-slate-600">
                    빠른 시간 내에 담당 마스터가 연락드리겠습니다.
                  </p>
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="mt-4 px-6 py-2.5 bg-[#1b589f] text-white text-xs font-bold rounded-lg hover:bg-[#154782] cursor-pointer"
                  >
                    확인
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-left">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      이름 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="성함을 입력해주세요"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:outline-none focus:border-[#1b589f]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      연락처 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="010-0000-0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:outline-none focus:border-[#1b589f]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      희망 서비스
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:outline-none focus:border-[#1b589f] bg-white"
                    >
                      <option value="입주청소">입주/이사/거주청소</option>
                      <option value="줄눈시공">줄눈시공</option>
                      <option value="탄성코트">탄성코트</option>
                      <option value="종합 패키지">종합 패키지 (전체)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      문의 내용 (선택)
                    </label>
                    <textarea
                      rows={3}
                      placeholder="평형수 또는 궁금하신 내용을 적어주세요"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:outline-none focus:border-[#1b589f] resize-none"
                    />
                  </div>

                  <div className="pt-2 flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setIsModalOpen(false)}
                      className="px-4 py-2 border border-slate-300 text-slate-600 text-xs font-semibold rounded-lg hover:bg-slate-50 cursor-pointer"
                    >
                      취소
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 bg-[#1b589f] text-white text-xs font-bold rounded-lg hover:bg-[#154782] flex items-center gap-1.5 cursor-pointer shadow-sm"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>신청하기</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

