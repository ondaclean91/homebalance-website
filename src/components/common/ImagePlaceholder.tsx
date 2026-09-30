import React from "react";
import { Image as ImageIcon } from "lucide-react";

interface ImagePlaceholderProps {
  label: string;
  subLabel?: string;
  className?: string; // e.g. "hero-image", "cleaning-service-image", "grout-image", "elastic-coat-image", "review-image"
  aspectRatio?: string; // e.g. "aspect-16/9", "aspect-4/3", "h-full"
  minHeight?: string;
  dark?: boolean;
}

export const ImagePlaceholder: React.FC<ImagePlaceholderProps> = ({
  label,
  subLabel,
  className = "",
  aspectRatio = "aspect-16/10",
  minHeight = "min-h-[180px]",
  dark = false,
}) => {
  return (
    <div
      className={`relative w-full ${aspectRatio} ${minHeight} flex flex-col items-center justify-center overflow-hidden rounded-sm border transition-all duration-300 ${
        dark
          ? "border-white/20 bg-[#11345d]/90 text-blue-200"
          : "border-sky-200/80 bg-[#f0f6fc] text-slate-600"
      } ${className}`}
      data-placeholder-type={className || "image-area"}
    >
      {/* Subtle fine architectural grid pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* Decorative subtle corner marks */}
      <div
        className={`pointer-events-none absolute top-2 left-2 w-2 h-2 border-t border-l ${
          dark ? "border-white/40" : "border-sky-300"
        }`}
      />
      <div
        className={`pointer-events-none absolute top-2 right-2 w-2 h-2 border-t border-r ${
          dark ? "border-white/40" : "border-sky-300"
        }`}
      />
      <div
        className={`pointer-events-none absolute bottom-2 left-2 w-2 h-2 border-b border-l ${
          dark ? "border-white/40" : "border-sky-300"
        }`}
      />
      <div
        className={`pointer-events-none absolute bottom-2 right-2 w-2 h-2 border-b border-r ${
          dark ? "border-white/40" : "border-sky-300"
        }`}
      />

      <div className="relative z-10 flex flex-col items-center justify-center p-4 text-center">
        <div
          className={`mb-2 flex h-8 w-8 items-center justify-center rounded border ${
            dark
              ? "border-white/25 bg-[#17467a] text-white"
              : "border-sky-200 bg-white text-[#1b589f] shadow-xs"
          }`}
        >
          <ImageIcon className="h-4 w-4" />
        </div>

        <span
          className={`text-[13px] font-bold tracking-tight ${
            dark ? "text-white" : "text-slate-800"
          }`}
        >
          [ {label} ]
        </span>

        <span
          className={`mt-1 text-[11px] uppercase tracking-widest font-mono ${
            dark ? "text-blue-200" : "text-[#1b589f]"
          }`}
        >
          IMAGE AREA · 이미지 영역
        </span>

        {subLabel && (
          <span
            className={`mt-1.5 text-[10px] font-mono tracking-tight max-w-[90%] truncate ${
              dark ? "text-blue-200/90" : "text-slate-500"
            }`}
          >
            {subLabel}
          </span>
        )}
      </div>
    </div>
  );
};
