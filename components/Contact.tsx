"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Send, CheckCircle, ExternalLink } from "lucide-react";
import { t, Lang } from "@/lib/i18n";

export default function Contact({ lang }: { lang: Lang }) {
  const tr = t[lang].contact;
  const f = tr.form;
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const [form, setForm] = useState({ name: "", contact: "", task: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.contact || !form.task) return;
    setLoading(true);
    console.log("[Contact form submitted]", form);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 900);
  };

  const inputCls =
    "w-full bg-white/[0.04] border border-white/[0.09] rounded-xl px-4 py-3 text-white text-sm placeholder:text-[#4b5563] outline-none focus:border-[#6366f1]/60 focus:ring-2 focus:ring-[#6366f1]/10 transition-all duration-200";

  return (
    <section
      id="contact"
      className="py-28 bg-[#0d1117] border-t border-white/[0.05]"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mx-auto">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#6366f1] uppercase tracking-widest mb-4">
              <span className="w-5 h-px bg-[#6366f1]" />
              {tr.label}
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4">
              {tr.title}
            </h2>
            <p className="text-[#6b7280] text-lg">{tr.subtitle}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="bg-[#131720] border border-white/[0.08] rounded-2xl p-8"
          >
            <AnimatePresence mode="wait">
              {!sent ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-medium text-[#6b7280] uppercase tracking-wide">
                        {f.name}
                      </label>
                      <input
                        type="text"
                        placeholder={f.namePh}
                        value={form.name}
                        onChange={(e) => setForm((v) => ({ ...v, name: e.target.value }))}
                        required
                        className={inputCls}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-medium text-[#6b7280] uppercase tracking-wide">
                        {f.contact}
                      </label>
                      <input
                        type="text"
                        placeholder={f.contactPh}
                        value={form.contact}
                        onChange={(e) =>
                          setForm((v) => ({ ...v, contact: e.target.value }))
                        }
                        required
                        className={inputCls}
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-[#6b7280] uppercase tracking-wide">
                      {f.task}
                    </label>
                    <textarea
                      rows={4}
                      placeholder={f.taskPh}
                      value={form.task}
                      onChange={(e) => setForm((v) => ({ ...v, task: e.target.value }))}
                      required
                      className={`${inputCls} resize-none`}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="flex items-center justify-center gap-2 w-full py-3.5 bg-[#6366f1] hover:bg-[#5254cc] disabled:opacity-60 text-white font-bold rounded-xl transition-all duration-200 hover:shadow-xl hover:shadow-indigo-500/25 hover:-translate-y-0.5"
                  >
                    {loading ? (
                      <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                      </svg>
                    ) : (
                      <Send size={16} />
                    )}
                    {f.submit}
                  </button>

                  {/* Telegram alternative */}
                  <div className="flex items-center gap-3 mt-1">
                    <div className="flex-1 h-px bg-white/[0.06]" />
                    <span className="text-xs text-[#4b5563]">{f.dividerOr}</span>
                    <div className="flex-1 h-px bg-white/[0.06]" />
                  </div>
                  <a
                    href={`https://t.me/${f.tgHandle.replace("@", "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-3 bg-white/[0.04] hover:bg-white/[0.07] border border-white/[0.08] text-[#9ca3af] hover:text-white text-sm font-medium rounded-xl transition-all duration-200"
                  >
                    <ExternalLink size={14} />
                    {f.orTelegram}
                    <span className="text-[#6366f1] font-bold">{f.tgHandle}</span>
                  </a>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col items-center justify-center py-12 gap-6 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 14, delay: 0.1 }}
                    className="w-20 h-20 rounded-full bg-[#2dd4bf]/10 border border-[#2dd4bf]/30 flex items-center justify-center"
                  >
                    <CheckCircle size={36} className="text-[#2dd4bf]" />
                  </motion.div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">{f.successTitle}</h3>
                    <p className="text-[#6b7280]">{f.successDesc}</p>
                  </div>
                  <a
                    href={`https://t.me/${f.tgHandle.replace("@", "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-6 py-3 bg-white/[0.05] border border-white/[0.1] text-[#9ca3af] hover:text-white text-sm rounded-xl transition-all"
                  >
                    {f.orTelegram}
                    <span className="text-[#6366f1] font-bold">{f.tgHandle}</span>
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
