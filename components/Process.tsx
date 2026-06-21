"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { t, Lang } from "@/lib/i18n";

export default function Process({ lang }: { lang: Lang }) {
  const tr = t[lang].process;
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="process"
      className="py-28 bg-[#0d1117] border-y border-white/[0.05]"
    >
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#2dd4bf] uppercase tracking-widest mb-4">
            <span className="w-5 h-px bg-[#2dd4bf]" />
            {tr.label}
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4">
            {tr.title}
          </h2>
          <p className="text-[#6b7280] text-lg max-w-xl">{tr.subtitle}</p>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-[#6366f1]/30 via-[#a78bfa]/20 to-[#2dd4bf]/30 pointer-events-none" />

          {tr.steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 36 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.13, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex flex-col items-start lg:items-center text-left lg:text-center"
            >
              {/* Number circle */}
              <div className="relative z-10 w-20 h-20 rounded-2xl bg-[#131720] border border-white/[0.1] flex flex-col items-center justify-center mb-6 group hover:border-[#6366f1]/50 hover:shadow-lg hover:shadow-indigo-500/10 transition-all duration-300">
                <span className="font-mono text-xs text-[#6366f1] font-bold opacity-70">
                  {step.num}
                </span>
                <div className="w-8 h-px bg-[#6366f1]/30 my-1" />
                <div className="w-2 h-2 rounded-full bg-[#6366f1]/50" />
              </div>

              <h3 className="text-base font-bold text-white mb-2">{step.title}</h3>
              <p className="text-sm text-[#6b7280] leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
