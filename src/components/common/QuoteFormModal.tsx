import React from "react";
import { X } from "lucide-react";
import { CleaningQuoteFormSection } from "../cleaning/CleaningQuoteFormSection";

interface QuoteFormModalProps {
  onClose: () => void;
}

export const QuoteFormModal: React.FC<QuoteFormModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4">
      <div className="bg-[#f0f6fc] text-slate-900 w-full max-w-xl max-h-[95vh] overflow-y-auto rounded-none shadow-2xl flex flex-col relative animate-in fade-in zoom-in duration-200">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-50 p-1.5 text-slate-400 hover:text-slate-700 bg-white/90 rounded-full cursor-pointer shadow-sm"
          aria-label="닫기"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex-1">
          <div className="pt-6 px-6 text-center w-full">
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 text-center break-keep leading-snug pt-0 -mt-[11px] pb-[22px] mb-0">
              무료 견적 신청
            </h3>
          </div>
          {/* Reuse the existing CleaningQuoteFormSection */}
          <div className="-mt-2">
            <CleaningQuoteFormSection 
              isModal={true}
              onInquirySubmitted={() => {
                // Optionally close the modal
              }} 
            />
          </div>
        </div>
      </div>
    </div>
  );
};
