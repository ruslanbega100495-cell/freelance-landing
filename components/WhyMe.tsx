"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Target, MessageCircle, PackageCheck, Rocket } from "lucide-react";
import { t, Lang } from "@/lib/i18n";

const icons = [Target, MessageCircle, PackageCheck, Rocket];

// Per-card accent colours: indigo · violet · teal · purple
const iconStyles = [
  {
    icon: "text-[#6366f1]",
    bg: "bg-[#6366f1]/[0.08]",
    border: "border-[#6366f1]/20",
    glow: "rgba(99,102,241,0.12)",
  },
  {
    icon: "text-[#a78bfa]",
    bg: "bg-[#a78bfa]/[0.08]",
    border: "border-[#a78bfa]/20",
    glow: "rgba(167,139,250,0.12)",
  },
  {
    icon: "text-[#2dd4bf]",
    bg: "bg-[#2dd4bf]/[0.08]",
    border: "border-[#2dd4bf]/20",
    glow: "rgba(45,212,191,0.12)",
  },
  {
    icon: "text-[#818cf8]",
    bg: "bg-[#818cf8]/[0.08]",
    border: "border-[#818cf8]/20",
    glow: "rgba(129,140,248,0.12)",
  },
];

export default function WhyMe({ lang }: { lang: Lang }) {
  const tr = t[lang].why;
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="why" className="py-28 border-t border-white/[0.05]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#a78bfa] uppercase tracking-widest mb-4">
            <span className="w-5 h-px bg-[#a78bfa]" />
            {tr.label}
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4">
            {tr.title}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {tr.points.map((point, i) => {
            const Icon = icons[i];
            const style = iconStyles[i];

            return (
              <motion.div
                key={point.title}
                initial={{ opacity: 0, y: 32 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="group flex gap-5 p-6 bg-[#0d1117] border border-white/[0.07] rounded-2xl hover:border-white/[0.12] hover:-translate-y-0.5 transition-all duration-300"
              >
                {/* Icon container — duotone radial gradient */}
                <div
                  className={`w-12 h-12 flex-shrink-0 rounded-xl border flex items-center justify-center ${style.bg} ${style.border} transition-all duration-300 group-hover:scale-105`}
                  style={{
                    background: `radial-gradient(circle at 30% 30%, ${style.glow} 0%, transparent 70%)`,
                  }}
                >
                  <Icon
                    size={24}
                    strokeWidth={1.75}
                    className={style.icon}
                  />
                </div>

                <div>
                  <h3 className="text-base font-bold text-white mb-2">{point.title}</h3>
                  <p className="text-sm text-[#6b7280] leading-relaxed">{point.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
