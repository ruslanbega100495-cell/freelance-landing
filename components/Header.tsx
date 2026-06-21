"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { t, Lang } from "@/lib/i18n";

interface HeaderProps {
  lang: Lang;
  setLang: (l: Lang) => void;
}

export default function Header({ lang, setLang }: HeaderProps) {
  const tr = t[lang].nav;
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const links = [
    { href: "#expertise", label: tr.expertise },
    { href: "#process", label: tr.process },
    { href: "#why", label: tr.why },
    { href: "#portfolio", label: tr.portfolio },
    { href: "#contact", label: tr.contact },
  ];

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#080b12]/90 backdrop-blur-xl border-b border-white/[0.06] shadow-xl shadow-black/30"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => scrollTo("#hero")}
            className="flex items-center gap-2.5 hover:opacity-80 transition-opacity"
          >
            <img
              src="https://avatars.githubusercontent.com/u/269342263?v=4"
              alt="Yuldash"
              width={28}
              height={28}
              className="rounded-full ring-1 ring-[#6366f1]/40"
            />
            <span className="font-bold text-base tracking-tight text-white">
              Yuldash<span className="text-[#6366f1]">.</span>
            </span>
          </button>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <button
                key={l.href}
                onClick={() => scrollTo(l.href)}
                className="text-sm text-[#9ca3af] hover:text-white transition-colors"
              >
                {l.label}
              </button>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-4">
            {/* Lang toggle */}
            <div className="flex items-center gap-1 bg-white/[0.05] border border-white/[0.08] rounded-lg p-1">
              {(["ru", "en"] as Lang[]).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`px-3 py-1 rounded-md text-xs font-semibold uppercase transition-all duration-200 ${
                    lang === l
                      ? "bg-[#6366f1] text-white shadow-lg shadow-indigo-500/25"
                      : "text-[#6b7280] hover:text-white"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>

            {/* CTA desktop */}
            <button
              onClick={() => scrollTo("#contact")}
              className="hidden md:flex items-center gap-2 px-4 py-2 bg-[#6366f1] hover:bg-[#5254cc] text-white text-sm font-semibold rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-indigo-500/30 hover:-translate-y-0.5"
            >
              {tr.cta}
            </button>

            {/* Burger */}
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="md:hidden w-9 h-9 flex items-center justify-center text-[#9ca3af] hover:text-white"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-16 z-40 bg-[#080b12]/97 backdrop-blur-xl flex flex-col items-center justify-center gap-8"
          >
            {links.map((l) => (
              <button
                key={l.href}
                onClick={() => scrollTo(l.href)}
                className="text-2xl font-bold text-white/80 hover:text-white transition-colors"
              >
                {l.label}
              </button>
            ))}
            <button
              onClick={() => scrollTo("#contact")}
              className="mt-4 px-8 py-3 bg-[#6366f1] text-white font-bold rounded-xl text-lg"
            >
              {tr.cta}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
