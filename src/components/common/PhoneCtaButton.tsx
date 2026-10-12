import React from "react";
import { Phone } from "lucide-react";
import { PHONE_NUMBER, PHONE_TEL_LINK } from "../../config/siteConfig";

interface PhoneCtaButtonProps {
  label?: string; // Default: "전화 상담하기"
  showNumber?: boolean;
  variant?: "primary" | "secondary" | "outline" | "white" | "dark" | "compact";
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  id?: string;
  iconOnly?: boolean;
  showIcon?: boolean;
  onClick?: () => void;
}

export const PhoneCtaButton: React.FC<PhoneCtaButtonProps> = ({
  label = "전화 상담하기",
  showNumber = false,
  variant = "primary",
  size = "md",
  className = "",
  id,
  iconOnly = false,
  showIcon = true,
  onClick,
}) => {
  const sizeStyles = {
    sm: "px-3.5 py-1.5 text-xs gap-1.5 tracking-tight",
    md: "px-5 py-2.5 text-sm gap-2 tracking-tight",
    lg: "px-7 py-3.5 text-base gap-2.5 font-medium tracking-tight",
    xl: "px-9 py-4 text-lg gap-3 font-semibold tracking-tight",
  };

  const variantStyles = {
    primary:
      "bg-[#1b589f] text-white hover:bg-[#15467e] active:bg-[#0f345e] shadow-sm font-semibold",
    secondary:
      "bg-sky-50 text-[#1b589f] hover:bg-sky-100 border border-sky-200 font-medium",
    outline:
      "border border-[#1b589f] text-[#1b589f] bg-transparent hover:bg-sky-50/70 font-medium",
    white:
      "bg-white text-[#1b589f] hover:bg-sky-50 active:bg-sky-100 shadow-md font-bold",
    dark:
      "bg-[#1b589f] text-white hover:bg-[#15467e] shadow-sm font-semibold",
    compact:
      "bg-[#1b589f] text-white hover:bg-[#15467e] px-3 py-1.5 text-xs font-semibold rounded-none shadow-xs",
  };

  const iconSizes = {
    sm: "w-3.5 h-3.5",
    md: "w-4 h-4",
    lg: "w-4.5 h-4.5",
    xl: "w-5 h-5",
  };

  const baseClassName = `inline-flex items-center justify-center font-medium rounded-none transition-all duration-200 cursor-pointer select-none group whitespace-nowrap ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;

  if (onClick) {
    return (
      <button
        id={id}
        onClick={onClick}
        className={baseClassName}
        aria-label={`${label}`}
      >
        {showIcon && (
          <Phone
            className={`${iconSizes[size]} transition-transform duration-200 group-hover:scale-110 group-active:scale-95 shrink-0`}
          />
        )}
        {!iconOnly && (
          <span>
            {label}
          </span>
        )}
      </button>
    );
  }

  return (
    <a
      id={id}
      href={PHONE_TEL_LINK}
      className={baseClassName}
      aria-label={`${label} - ${PHONE_NUMBER}`}
      title={`전화 연결: ${PHONE_NUMBER}`}
    >
      {showIcon && (
        <Phone
          className={`${iconSizes[size]} transition-transform duration-200 group-hover:scale-110 group-active:scale-95 shrink-0`}
        />
      )}
      {!iconOnly && (
        <span>
          {label}
        </span>
      )}
    </a>
  );
};
