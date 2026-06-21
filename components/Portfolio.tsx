"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ExternalLink, Workflow, Bot, Truck, GraduationCap, LayoutTemplate } from "lucide-react";
import { t, Lang } from "@/lib/i18n";

const ICONS = [Workflow, Bot, Truck, GraduationCap, LayoutTemplate];

export default function Portfolio({ lang }: { lang: Lang }) {
  const tr = t[lang].portfolio;
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="portfolio" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-14"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#6366f1] bg-[#6366f1]/10 border border-[#6366f1]/20 rounded-full px-4 py-1.5 mb-4">
            {tr.label}
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">{tr.title}</h2>
          <p className="text-[#6b7280] text-base max-w-xl mx-auto">{tr.subtitle}</p>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 gap-5">
          {tr.projects.map((project, i) => {
            const Icon = ICONS[i];
            const color = project.color as string;
            return (
              <motion.div
                key={project.repo}
                initial={{ opacity: 0, y: 32 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.55,
                  ease: [0.22, 1, 0.36, 1],
                  delay: 0.1 + i * 0.1,
                }}
                className="group relative flex flex-col bg-white/[0.03] border border-white/[0.07] rounded-2xl p-6 hover:border-white/[0.14] hover:bg-white/[0.05] transition-all duration-300"
              >
                {/* Top accent bar */}
                <div
                  className="absolute top-0 left-6 right-6 h-[2px] rounded-b-full opacity-60 group-hover:opacity-100 transition-opacity"
                  style={{ background: color }}
                />

                {/* Icon */}
                <div
                  className="mb-4 w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: `radial-gradient(circle at 30% 30%, ${color}33 0%, transparent 70%)`,
                    border: `1px solid ${color}22`,
                  }}
                >
                  <Icon size={20} strokeWidth={1.75} style={{ color }} />
                </div>

                {/* Content */}
                <h3 className="text-white font-bold text-base mb-2 leading-snug">
                  {project.title}
                </h3>
                <p className="text-[#6b7280] text-sm leading-relaxed flex-1 mb-4">
                  {project.desc}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {([...project.tags] as string[]).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-md text-[11px] font-mono text-[#9ca3af] bg-white/[0.04] border border-white/[0.07]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* GitHub link */}
                <a
                  href={`https://github.com/ruslanbega100495-cell/${project.repo}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold transition-colors"
                  style={{ color }}
                >
                  <ExternalLink size={13} />
                  {tr.cta}
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

