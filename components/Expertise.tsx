"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Globe, Cpu, Bot, Server } from "lucide-react";
import { t, Lang } from "@/lib/i18n";

const icons = [Globe, Cpu, Bot, Server];

const iconStyles = [
  {
    icon: "text-[#6366f1]",
    glow: "rgba(99,102,241,0.14)",
    border: "border-[#6366f1]/20",
    accent: "#6366f1",
    topLine: "from-[#6366f1]",
  },
  {
    icon: "text-[#2dd4bf]",
    glow: "rgba(45,212,191,0.14)",
    border: "border-[#2dd4bf]/20",
    accent: "#2dd4bf",
    topLine: "from-[#2dd4bf]",
  },
  {
    icon: "text-[#a78bfa]",
    glow: "rgba(167,139,250,0.14)",
    border: "border-[#a78bfa]/20",
    accent: "#a78bfa",
    topLine: "from-[#a78bfa]",
  },
  {
    icon: "text-[#f59e0b]",
    glow: "rgba(245,158,11,0.14)",
    border: "border-[#f59e0b]/20",
    accent: "#f59e0b",
    topLine: "from-[#f59e0b]",
  },
];

function Card({
  card,
  index,
  inView,
}: {
  card: { title: string; desc: string; tags: readonly string[] };
  index: number;
  inView: boolean;
}) {
  const Icon = icons[index];
  const style = iconStyles[index];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="group relative bg-[#0d1117] border border-white/[0.07] rounded-2xl p-6 hover:border-white/[0.14] hover:-translate-y-1 transition-all duration-300 hover:shadow-xl hover:shadow-black/40"
    >
      {/* Top accent line on hover */}
      <div
        className={`absolute top-0 left-6 right-6 h-px rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r ${style.topLine} to-transparent`}
      />

      {/* Icon — duotone radial gradient container */}
      <div
        className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-5 ${style.border} transition-all duration-300 group-hover:scale-105`}
        style={{
          background: `radial-gradient(circle at 30% 30%, ${style.glow} 0%, transparent 75%)`,
        }}
      >
        <Icon size={24} strokeWidth={1.75} className={style.icon} />
      </div>

      <h3 className="text-lg font-bold text-white mb-3">{card.title}</h3>
      <p className="text-sm text-[#6b7280] leading-relaxed mb-5">{card.desc}</p>

      <div className="flex flex-wrap gap-2">
        {card.tags.map((tag) => (
          <span
            key={tag}
            className="px-2.5 py-1 bg-white/[0.04] border border-white/[0.07] rounded-md text-xs text-[#9ca3af] font-mono"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

/* ── Architecture diagram ── */
type DiagramNode = {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sublabel?: string;
  color: string;
  glow: string;
};

const nodes: DiagramNode[] = [
  { id: "input",   x: 40,  y: 100, w: 140, h: 48, label: "Входящий запрос", color: "#6366f1", glow: "rgba(99,102,241,0.25)" },
  { id: "router",  x: 260, y: 100, w: 150, h: 48, label: "Агент-роутер",    color: "#a78bfa", glow: "rgba(167,139,250,0.25)" },
  { id: "agent1",  x: 490, y: 54,  w: 150, h: 48, label: "Агент-исполнитель", sublabel: "Веб / API", color: "#2dd4bf", glow: "rgba(45,212,191,0.2)" },
  { id: "agent2",  x: 490, y: 148, w: 150, h: 48, label: "Агент-исполнитель", sublabel: "Данные / RAG", color: "#2dd4bf", glow: "rgba(45,212,191,0.2)" },
  { id: "output",  x: 720, y: 100, w: 130, h: 48, label: "Результат",        color: "#6366f1", glow: "rgba(99,102,241,0.25)" },
];

// arrow paths: [x1,y1 → x2,y2] (entry/exit on node centres)
const arrows = [
  { id: "a1", x1: 180, y1: 124, x2: 260, y2: 124 },
  { id: "a2", x1: 410, y1: 124, x2: 490, y2: 78  },
  { id: "a3", x1: 410, y1: 124, x2: 490, y2: 172 },
  { id: "a4", x1: 640, y1: 78,  x2: 720, y2: 124 },
  { id: "a5", x1: 640, y1: 172, x2: 720, y2: 124 },
];

function ArchDiagram({ inView, caption }: { inView: boolean; caption: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="mt-12 rounded-2xl border border-white/[0.07] bg-[#0d1117] p-6 md:p-10 overflow-x-auto"
    >
      <svg
        viewBox="0 0 900 210"
        className="w-full min-w-[560px]"
        style={{ height: "auto" }}
        aria-hidden="true"
      >
        <defs>
          <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L0,6 L8,3 z" fill="#374151" />
          </marker>
          {nodes.map((n) => (
            <radialGradient key={`rg-${n.id}`} id={`rg-${n.id}`} cx="30%" cy="30%" r="70%">
              <stop offset="0%" stopColor={n.glow} />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
          ))}
        </defs>

        {/* Arrows — appear after nodes */}
        {arrows.map((a, i) => (
          <motion.line
            key={a.id}
            x1={a.x1} y1={a.y1} x2={a.x2} y2={a.y2}
            stroke="#374151"
            strokeWidth="1.5"
            markerEnd="url(#arrow)"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={inView ? { pathLength: 1, opacity: 1 } : {}}
            transition={{ duration: 0.4, delay: 0.85 + i * 0.08 }}
          />
        ))}

        {/* Nodes */}
        {nodes.map((n, i) => (
          <motion.g
            key={n.id}
            initial={{ opacity: 0, scale: 0.88 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.45, delay: 0.6 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: `${n.x + n.w / 2}px ${n.y + n.h / 2}px` }}
          >
            {/* Shadow/glow rect */}
            <rect
              x={n.x - 2} y={n.y - 2}
              width={n.w + 4} height={n.h + 4}
              rx={10}
              fill={n.glow}
              opacity={0.5}
            />
            {/* Background fill */}
            <rect
              x={n.x} y={n.y}
              width={n.w} height={n.h}
              rx={9}
              fill={`url(#rg-${n.id})`}
            />
            {/* Border */}
            <rect
              x={n.x} y={n.y}
              width={n.w} height={n.h}
              rx={9}
              fill="none"
              stroke={n.color}
              strokeOpacity={0.3}
              strokeWidth={1}
            />
            {/* Label */}
            <text
              x={n.x + n.w / 2}
              y={n.sublabel ? n.y + 18 : n.y + n.h / 2 + 5}
              textAnchor="middle"
              fontSize={11}
              fontWeight={600}
              fill="#e2e8f0"
              fontFamily="Inter, system-ui, sans-serif"
            >
              {n.label}
            </text>
            {n.sublabel && (
              <text
                x={n.x + n.w / 2}
                y={n.y + 34}
                textAnchor="middle"
                fontSize={9.5}
                fill="#6b7280"
                fontFamily="Inter, system-ui, sans-serif"
              >
                {n.sublabel}
              </text>
            )}
          </motion.g>
        ))}
      </svg>

      <p className="text-center text-xs text-[#4b5563] mt-5 font-mono tracking-wide">
        {caption}
      </p>
    </motion.div>
  );
}

export default function Expertise({ lang }: { lang: Lang }) {
  const tr = t[lang].expertise;
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="expertise" className="py-28 border-t border-white/[0.05]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#6366f1] uppercase tracking-widest mb-4">
            <span className="w-5 h-px bg-[#6366f1]" />
            {tr.label}
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4">
            {tr.title}
          </h2>
          <p className="text-[#6b7280] text-lg max-w-xl">{tr.subtitle}</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {tr.cards.map((card, i) => (
            <Card key={card.title} card={card} index={i} inView={inView} />
          ))}
        </div>

        <ArchDiagram inView={inView} caption={tr.diagramCaption} />
      </div>
    </section>
  );
}
