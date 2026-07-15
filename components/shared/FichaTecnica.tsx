"use client";

import { useState } from "react";
import FadeIn from "@/components/ui/FadeIn";

export type FichaRow = { label: string; value: string };
export type FaqItem = { q: string; a: string };

function FAQItem({ q, a }: FaqItem) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className={`rounded-[16px] border border-[#e0e0e0] bg-white overflow-hidden transition-all duration-200 ${open ? "border-[#00aeea]/40" : ""}`}
    >
      <button
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
        onClick={() => setOpen((o) => !o)}
      >
        <span className="text-[17px] font-semibold text-[#01072a] leading-snug">{q}</span>
        <span className={`shrink-0 w-6 h-6 flex items-center justify-center text-[#00aeea] transition-transform duration-200 ${open ? "rotate-45" : ""}`}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M9 3v12M3 9h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </span>
      </button>
      {open && (
        <div className="px-6 pb-5">
          <p className="text-[16px] text-[#00aeea] leading-relaxed">{a}</p>
        </div>
      )}
    </div>
  );
}

export default function FichaTecnica({ ficha, faqs }: { ficha: FichaRow[]; faqs: FaqItem[] }) {
  return (
    <section className="py-[100px] px-6 flex flex-col justify-center">
      <FadeIn>
        <div className="max-w-[1320px] mx-auto flex flex-col lg:flex-row gap-16">

          {/* Left — Ficha técnica */}
          <div className="flex-1 flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <p className="text-xs font-semibold tracking-widest text-[#00aeea] uppercase">Datos oficiales</p>
              <h2 className="text-[clamp(36px,4vw,56px)] font-black text-[#01072a] leading-[1.1]">Ficha técnica</h2>
            </div>

            <div className="rounded-[20px] border border-[#e0e0e0] bg-white overflow-hidden">
              {ficha.map((row, i) => (
                <div
                  key={row.label}
                  className={`flex gap-6 px-6 py-5 ${i < ficha.length - 1 ? "border-b border-[#e0e0e0]" : ""}`}
                >
                  <p className="text-xs font-semibold tracking-widest text-[#00aeea] uppercase w-[120px] shrink-0 pt-[2px] leading-snug">
                    {row.label}
                  </p>
                  <p className="text-[16px] text-[#212121] leading-relaxed">{row.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right — FAQ */}
          <div className="flex-1 flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <p className="text-xs font-semibold tracking-widest text-[#00aeea] uppercase">Preguntas frecuentes</p>
              <h2 className="text-[clamp(36px,4vw,56px)] font-black text-[#01072a] leading-[1.1]">FAQ</h2>
            </div>

            <div className="flex flex-col gap-3">
              {faqs.map((faq) => (
                <FAQItem key={faq.q} q={faq.q} a={faq.a} />
              ))}
            </div>
          </div>

        </div>
      </FadeIn>
    </section>
  );
}
