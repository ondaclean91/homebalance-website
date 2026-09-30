import React from "react";
import { motion } from "motion/react";

export const BrandMessageSection: React.FC = () => {
  return (
    <section
      id="home-brand-message-section"
      className="py-14 sm:py-20 bg-gradient-to-b from-[#f4f8fc] to-white relative overflow-hidden text-center border-t border-sky-100"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(27,88,159,0.04)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "linear" }}
          className="space-y-6 sm:space-y-8"
        >
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            믿음과 신뢰로 완성되는, <br className="hidden sm:block" />
            가장 당신다운 공간
          </h2>

          <div className="relative pt-1 space-y-4">
            <p className="text-lg sm:text-xl md:text-2xl font-medium text-[#1b589f]">
              &ldquo;공간의 시작부터, 생활의 균형까지&rdquo;
            </p>

            <div className="flex justify-center pt-1">
              <img
                src="/hblogo2.webp"
                alt="홈밸런스 로고"
                className="w-32 sm:w-40 md:w-48 h-auto object-contain drop-shadow-sm"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
