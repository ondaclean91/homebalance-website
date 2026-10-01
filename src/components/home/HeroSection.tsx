import React from "react";
import { ArrowDown } from "lucide-react";
import { motion } from "motion/react";

export const HeroSection: React.FC = () => {
  const scrollToServices = () => {
    const el = document.getElementById("home-services-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home-hero-section"
      className="relative min-h-[70vh] lg:min-h-[75vh] pt-28 pb-8 flex flex-col justify-between bg-[#1b589f] text-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 flex flex-col justify-center">
        {/* Top Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="flex items-center gap-3 mb-6"
        >
          <div className="h-px w-8 bg-white/50" />
          <span className="text-xs md:text-sm tracking-wider text-blue-200 font-medium">
            홈서비스 전문 브랜드 · 홈밸런스
          </span>
        </motion.div>

        {/* Grand Typography & Layout */}
        <div className="max-w-4xl py-6 sm:py-8">
          {/* Text Column */}
          <div className="space-y-6">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.18]">
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              >
                공간의 시작부터
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
                className="text-blue-100 mt-2 ml-10"
              >
                생활<span className="relative inline-block">의 균형까지<motion.span initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.8, delay: 1 }} className="absolute bottom-1.5 left-0 w-full h-[6px] sm:h-[10px] bg-blue-400/40 -z-10 origin-left" /></span>
              </motion.div>
            </h1>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-4 pb-2 flex items-center justify-between text-xs text-blue-200 font-mono"
      >
        <div />
        <button
          onClick={scrollToServices}
          className="hidden sm:flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer"
        >
          <span>SCROLL DOWN</span>
          <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
        </button>
      </motion.div>
    </section>
  );
};
