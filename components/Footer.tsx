"use client";

import { ExternalLink } from "lucide-react";
import { t, Lang } from "@/lib/i18n";

export default function Footer({ lang }: { lang: Lang }) {
  const tr = t[lang].footer;

  return (
    <footer className="border-t border-white/[0.05] py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <img
            src="https://avatars.githubusercontent.com/u/269342263?v=4"
            alt="Yuldash"
            width={26}
            height={26}
            className="rounded-full ring-1 ring-[#6366f1]/30"
          />
          <span className="font-bold text-sm text-white/80">
            Yuldash<span className="text-[#6366f1]">.</span>
          </span>
        </div>

        <p className="text-xs text-[#4b5563]">{tr.copy}</p>

        {/* Links */}
        <div className="flex items-center gap-5">
          <a
            href="https://github.com/ruslanbega100495-cell"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-[#4b5563] hover:text-[#9ca3af] transition-colors"
          >
            <ExternalLink size={12} />
            GitHub
          </a>
          <a
            href="https://t.me/Stark1134"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-[#4b5563] hover:text-[#9ca3af] transition-colors"
          >
            <ExternalLink size={12} />
            Telegram
          </a>
        </div>
      </div>
    </footer>
  );
}
