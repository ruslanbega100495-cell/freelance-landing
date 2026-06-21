"use client";

import { useState } from "react";
import { type Lang } from "@/lib/i18n";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Expertise from "@/components/Expertise";
import Process from "@/components/Process";
import WhyMe from "@/components/WhyMe";
import Portfolio from "@/components/Portfolio";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  const [lang, setLang] = useState<Lang>("ru");

  return (
    <main className="min-h-screen bg-[#080b12] text-white">
      <Header lang={lang} setLang={setLang} />
      <Hero lang={lang} />
      <Expertise lang={lang} />
      <Process lang={lang} />
      <WhyMe lang={lang} />
      <Portfolio lang={lang} />
      <Contact lang={lang} />
      <Footer lang={lang} />
    </main>
  );
}
