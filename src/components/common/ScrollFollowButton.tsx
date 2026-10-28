import React, { useState, useEffect, useRef } from "react";

interface ScrollFollowButtonProps {
  children: React.ReactNode;
  className?: string;
}

export const ScrollFollowButton: React.FC<ScrollFollowButtonProps> = ({
  children,
  className = "",
}) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [isStickyActive, setIsStickyActive] = useState(false);
  const [placeholderHeight, setPlaceholderHeight] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!wrapperRef.current) return;
      const headerHeight = 75; // Header offset
      const elementTop = wrapperRef.current.getBoundingClientRect().top + window.pageYOffset;

      if (window.pageYOffset + headerHeight >= elementTop) {
        if (!isStickyActive) {
          setPlaceholderHeight(wrapperRef.current.offsetHeight);
          setIsStickyActive(true);
        }
      } else {
        if (isStickyActive) {
          setIsStickyActive(false);
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [isStickyActive]);

  return (
    <div ref={wrapperRef} className={`relative ${className}`}>
      {isStickyActive && <div style={{ height: placeholderHeight }} aria-hidden="true" />}
      <div
        className={
          isStickyActive
            ? "fixed top-[75px] left-1/2 -translate-x-1/2 z-40 shadow-2xl transition-all duration-200 animate-fadeIn"
            : ""
        }
      >
        {children}
      </div>
    </div>
  );
};
