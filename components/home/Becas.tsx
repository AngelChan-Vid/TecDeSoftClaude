"use client";

import { useRef, useEffect } from "react";
import FadeIn from "@/components/ui/FadeIn";

const imgBecas = "/home/becas.webp";
const R = 40;

export default function Becas() {
  const stageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLDivElement>(null);
  const imgContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const compute = () => {
      const stage = stageRef.current;
      const text = textRef.current;
      const btn = btnRef.current;
      const imgEl = imgContainerRef.current;
      if (!stage || !text || !btn || !imgEl) return;

      const W = stage.offsetWidth;
      const H = stage.offsetHeight;
      const tw = text.offsetWidth;
      const th = text.offsetHeight;
      const bw = btn.offsetWidth;
      const bh = btn.offsetHeight;

      // topLeft + bottomRight configuration.
      // Inner corners: text BR (RIGHT→UP, left turn) and button TL (LEFT→DOWN, left turn).
      const path = [
        `M ${tw + R} 0`,
        `L ${W - R} 0`,
        `A ${R} ${R} 0 0 1 ${W} ${R}`,                      // stage TR (right turn)
        `L ${W} ${H - bh - R}`,
        `A ${R} ${R} 0 0 1 ${W - R} ${H - bh}`,             // button TR outer (right turn)
        `L ${W - bw + R} ${H - bh}`,
        `A ${R} ${R} 0 0 0 ${W - bw} ${H - bh + R}`,        // button TL inner (left turn — concave)
        `L ${W - bw} ${H - R}`,
        `A ${R} ${R} 0 0 1 ${W - bw - R} ${H}`,             // button BL outer (right turn)
        `L ${R} ${H}`,
        `A ${R} ${R} 0 0 1 ${0} ${H - R}`,                  // stage BL (right turn)
        `L 0 ${th + R}`,
        `A ${R} ${R} 0 0 1 ${R} ${th}`,                     // text BL outer (right turn)
        `L ${tw - R} ${th}`,
        `A ${R} ${R} 0 0 0 ${tw} ${th - R}`,                // text BR inner (left turn — concave)
        `L ${tw} ${R}`,
        `A ${R} ${R} 0 0 1 ${tw + R} ${0}`,                 // text TR outer (right turn)
        `Z`,
      ].join(" ");

      imgEl.style.clipPath = `path('${path}')`;
    };

    const ro = new ResizeObserver(compute);
    [stageRef, textRef, btnRef].forEach(r => r.current && ro.observe(r.current));
    compute();
    return () => ro.disconnect();
  }, []);

  return (
    <section className="py-[100px] px-6 flex flex-col justify-center">
      <FadeIn>
      <div className="max-w-[1320px] mx-auto">

        {/* ── Desktop / Tablet (md+) ── */}
        <div ref={stageRef} className="relative hidden md:block h-[520px] md:h-[580px] lg:h-[640px]">

          {/* Image */}
          <div ref={imgContainerRef} className="absolute inset-0 overflow-hidden">
            <img
              src={imgBecas}
              alt="Estudiantes con becas"
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Text block — top-left */}
          <div ref={textRef} className="absolute top-0 left-0 z-10 w-fit bg-[#eeeeee] rounded-br-[40px] p-5">
            <span className="inline-flex bg-[#ffc000] text-[#212121] text-sm font-medium px-4 py-2 rounded-full whitespace-nowrap">
              Programa de becas académicas y socioeconómicas
            </span>
            <h2 className="mt-4 text-[clamp(32px,3.8vw,56px)] font-black leading-[1.1] text-[#00aeea]">
              ¡Becas de hasta el 60%!
            </h2>
            <p className="mt-3 text-[#212121] text-[clamp(14px,1.3vw,18px)] leading-relaxed">
              Tenemos un lugar para ti, estudia con nosotros y haz realidad tus sueños.
            </p>
            <p className="animated-gradient-text mt-3 text-[clamp(24px,2.5vw,40px)] font-black leading-tight">
              #ElFuturoQueSueñas
            </p>
          </div>

          {/* Button — bottom-right */}
          <div ref={btnRef} className="absolute bottom-0 right-0 z-10 w-fit bg-[#eeeeee] rounded-tl-[40px] p-5">
            <a
              href="/becas-y-costos"
              className="flex items-center gap-2 bg-[#00aeea] text-white font-semibold text-base px-6 py-3 rounded-full hover:bg-[#0099d0] transition-colors whitespace-nowrap"
            >
              Más información sobre las becas
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5.83334 14.1667L14.1667 5.83334M14.1667 5.83334H7.5M14.1667 5.83334V12.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>

        </div>

        {/* ── Mobile (< md) — Stack simple ── */}
        <div className="md:hidden flex flex-col gap-4">
          <div className="w-full rounded-[32px] overflow-hidden" style={{ aspectRatio: "16/10" }}>
            <img src={imgBecas} alt="Estudiantes con becas" className="w-full h-full object-cover object-center" />
          </div>
          <div className="mt-4">
            <span className="inline-flex bg-[#ffc000] text-[#212121] text-sm font-medium px-4 py-2 rounded-full">
              Programa de becas académicas y socioeconómicas
            </span>
            <h2 className="mt-4 text-[36px] font-black leading-[1.1] text-[#00aeea]">
              ¡Becas de hasta el 60%!
            </h2>
            <p className="mt-3 text-[#212121] text-base leading-relaxed">
              Tenemos un lugar para ti, estudia con nosotros y haz realidad tus sueños.
            </p>
            <p className="mt-3 text-[28px] font-black text-[#01072a] leading-tight">
              #ElFuturoQueSueñas
            </p>
            <a href="/becas-y-costos" className="mt-6 inline-flex items-center gap-2 bg-[#00aeea] text-white font-semibold text-base px-6 py-3 rounded-full hover:bg-[#0099d0] transition-colors">
              Más información sobre las becas
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5.83334 14.1667L14.1667 5.83334M14.1667 5.83334H7.5M14.1667 5.83334V12.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>

      </div>
      </FadeIn>
    </section>
  );
}
