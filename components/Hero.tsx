"use client";

import { motion } from "framer-motion";
import { ArrowDown, Zap } from "lucide-react";
import { t, Lang } from "@/lib/i18n";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1], delay },
});

export default function Hero({ lang }: { lang: Lang }) {
  const tr = t[lang].hero;

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated background */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        {/* Gradient orbs */}
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.15, 0.25, 0.15] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-32 -left-32 w-[700px] h-[700px] rounded-full"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(99,102,241,0.18) 0%, transparent 70%)",
          }}
        />
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute -bottom-48 right-0 w-[600px] h-[600px] rounded-full"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(45,212,191,0.12) 0%, transparent 70%)",
          }}
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.08, 0.16, 0.08] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 4 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(167,139,250,0.1) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-32 text-center">
        {/* Author card */}
        <motion.div {...fadeUp(0.08)} className="flex justify-center mb-7">
          <div className="inline-flex items-center gap-3 px-4 py-2.5 bg-white/[0.04] border border-white/[0.09] rounded-2xl">
            <img
              src="https://avatars.githubusercontent.com/u/269342263?v=4"
              alt="Yuldash Y."
              width={36}
              height={36}
              className="rounded-full ring-2 ring-[#6366f1]/30 flex-shrink-0"
            />
            <div className="text-left">
              <div className="text-sm font-bold text-white leading-tight">{tr.name}</div>
              <div className="text-xs text-[#6b7280] leading-tight mt-0.5">{tr.nameRole}</div>
            </div>
            <div className="w-px h-8 bg-white/[0.08] mx-1" />
            <div className="flex flex-col gap-1.5">
              <div className="inline-flex items-center gap-1.5 text-xs text-[#9ca3af]">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2dd4bf] opacity-75" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#2dd4bf]" />
                </span>
                {tr.badge}
              </div>
              <div className="inline-flex items-center gap-1 text-xs text-[#a5b4fc]">
                <span className="text-[#6366f1] font-bold">$</span>
                {tr.budget}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Title */}
        <motion.h1
          {...fadeUp(0.2)}
          className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight leading-[1.05] mb-6"
        >
          <span className="text-white">{tr.title1} </span>
          <br className="hidden sm:block" />
          <span
            className="text-gradient inline-block"
            style={{
              background:
                "linear-gradient(135deg, #6366f1 0%, #a78bfa 50%, #2dd4bf 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            {tr.title2}
          </span>
          <br />
          <span className="text-white">{tr.title3}</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          {...fadeUp(0.35)}
          className="text-lg sm:text-xl text-[#9ca3af] max-w-2xl mx-auto leading-relaxed mb-12"
        >
          {tr.subtitle}
        </motion.p>

        {/* CTAs */}
        <motion.div
          {...fadeUp(0.5)}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <button
            onClick={() =>
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
            }
            className="group flex items-center gap-2 px-8 py-4 bg-[#6366f1] hover:bg-[#5254cc] text-white font-bold text-base rounded-xl transition-all duration-200 hover:shadow-2xl hover:shadow-indigo-500/30 hover:-translate-y-1"
          >
            <Zap size={18} className="group-hover:animate-pulse" />
            {tr.cta}
          </button>
          <button
            onClick={() =>
              document.getElementById("expertise")?.scrollIntoView({ behavior: "smooth" })
            }
            className="flex items-center gap-2 px-8 py-4 bg-white/[0.05] hover:bg-white/[0.09] border border-white/[0.1] text-white font-semibold text-base rounded-xl transition-all duration-200 hover:-translate-y-1"
          >
            {tr.scroll}
            <ArrowDown size={16} className="opacity-60" />
          </button>
        </motion.div>

        {/* Floating tech pills */}
        <motion.div
          {...fadeUp(0.65)}
          className="mt-20 flex flex-wrap gap-3 justify-center"
        >
          {[
            "Next.js",
            "TypeScript",
            "Python",
            "LangChain",
            "OpenAI",
            "Docker",
            "PostgreSQL",
            "n8n",
          ].map((tech, i) => (
            <motion.span
              key={tech}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7 + i * 0.07, duration: 0.4 }}
              className="px-3 py-1.5 bg-white/[0.04] border border-white/[0.07] rounded-lg text-xs text-[#6b7280] font-mono"
            >
              {tech}
            </motion.span>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/20"
      >
        <ArrowDown size={20} />
      </motion.div>
    </section>
  );
}
