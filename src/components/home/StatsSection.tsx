import React, { useState, useEffect, useRef } from "react";
import { motion, useInView } from "motion/react";
import { Award, CheckCircle2, Users } from "lucide-react";

interface StatItem {
  id: string;
  label: string;
  value: number;
  suffix: string;
  prefix?: string;
  description: string;
  icon: React.ReactNode;
}

export const StatsSection: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const stats: StatItem[] = [
    {
      id: "satisfaction",
      label: "고객 만족도",
      value: 98,
      suffix: "%",
      description: "엄격한 품질 검수와 사후관리 보장",
      icon: <Award className="w-6 h-6 text-[#1b589f]" />,
    },
    {
      id: "projects",
      label: "누적 작업 건수",
      value: 26000,
      suffix: "+",
      description: "다양한 주거 형태별 풍부한 시공 노하우",
      icon: <CheckCircle2 className="w-6 h-6 text-[#1b589f]" />,
    },
    {
      id: "direct",
      label: "직영 전담제",
      value: 100,
      suffix: "%",
      description: "외주 없는 본사 소속 전문 마스터 팀 투입",
      icon: <Users className="w-6 h-6 text-[#1b589f]" />,
    },
  ];

  return (
    <section
      id="home-stats-section"
      ref={ref}
      className="py-16 bg-[#1b589f] text-white relative overflow-hidden border-y border-sky-900"
    >
      {/* Background glow & pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.1)_0%,transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 text-center">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center justify-between text-center p-4"
            >
              <div>
                <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center mb-4 mx-auto text-white">
                  {stat.icon}
                </div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-sky-200 mb-1">
                  {stat.label}
                </h3>
                <div className="text-4xl sm:text-5xl font-black font-mono tracking-tight text-white">
                  <Counter target={stat.value} suffix={stat.suffix} isInView={isInView} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

interface CounterProps {
  target: number;
  suffix: string;
  isInView: boolean;
}

const Counter: React.FC<CounterProps> = ({ target, suffix, isInView }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let startTime: number | null = null;
    const duration = 2000; // 2 seconds

    const animateCount = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);
      // Linear progress for constant speed
      const easeProgress = percentage;
      
      const currentCount = Math.floor(easeProgress * target);
      setCount(currentCount);

      if (percentage < 1) {
        requestAnimationFrame(animateCount);
      } else {
        setCount(target);
      }
    };

    requestAnimationFrame(animateCount);
  }, [isInView, target]);

  return (
    <span>
      {target >= 1000 ? count.toLocaleString() : count}
      {suffix}
    </span>
  );
};
