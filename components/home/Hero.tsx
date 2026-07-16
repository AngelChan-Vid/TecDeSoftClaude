"use client";

import { useRef, useEffect } from "react";

const imgHero = "/home/hero.webp";
const R = 40;

export default function Hero() {
  const stageRef = useRef<HTMLDivElement>(null);
  const chipRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imgContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const compute = () => {
      const stage = stageRef.current;
      const chip = chipRef.current;
      const text = textRef.current;
      const imgEl = imgContainerRef.current;
      if (!stage || !chip || !text || !imgEl) return;

      const W = stage.offsetWidth;
      const H = stage.offsetHeight;
      const cw = chip.offsetWidth;
      const ch = chip.offsetHeight;
      const tw = text.offsetWidth;
      const th = text.offsetHeight;

      // SVG arc corners: right-turn (outer) corners use sweep=1, left-turn (inner) corners use sweep=0.
      // This matches CSS border-radius geometry for both convex outer and concave inner corners.
      const path = [
        `M ${R} 0`,
        `L ${W - cw - R} 0`,
        `A ${R} ${R} 0 0 1 ${W - cw} ${R}`,           // chip TL  (right turn)
        `L ${W - cw} ${ch - R}`,
        `A ${R} ${R} 0 0 0 ${W - cw + R} ${ch}`,       // chip BL  (left turn — concave inner corner)
        `L ${W - R} ${ch}`,
        `A ${R} ${R} 0 0 1 ${W} ${ch + R}`,            // right edge below chip (right turn)
        `L ${W} ${H - R}`,
        `A ${R} ${R} 0 0 1 ${W - R} ${H}`,             // bottom-right (right turn)
        `L ${tw + R} ${H}`,
        `A ${R} ${R} 0 0 1 ${tw} ${H - R}`,            // text BR (right turn)
        `L ${tw} ${H - th + R}`,
        `A ${R} ${R} 0 0 0 ${tw - R} ${H - th}`,       // text TR (left turn — concave inner corner)
        `L ${R} ${H - th}`,
        `A ${R} ${R} 0 0 1 ${0} ${H - th - R}`,        // left rejoin (right turn)
        `L 0 ${R}`,
        `A ${R} ${R} 0 0 1 ${R} ${0}`,                 // stage TL (right turn)
        `Z`,
      ].join(" ");

      imgEl.style.clipPath = `path('${path}')`;
    };

    const ro = new ResizeObserver(compute);
    [stageRef, chipRef, textRef].forEach(r => r.current && ro.observe(r.current));
    compute();
    return () => ro.disconnect();
  }, []);

  return (
    <section className="pt-[130px] px-6 pb-8">
      <div className="max-w-[1320px] mx-auto">

        {/* ── Desktop / Tablet (md+) ── */}
        <div ref={stageRef} className="relative hidden md:block h-[520px] md:h-[580px] lg:h-[640px]">

          {/* Image — clip-path computed dynamically to avoid chip and text block */}
          <div ref={imgContainerRef} className="absolute inset-0 overflow-hidden">
            <img
              src={imgHero}
              alt="Estudiantes Tecnológico de Software"
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Chip — top-right */}
          <div ref={chipRef} className="absolute top-0 right-0 z-20 w-fit bg-[#eeeeee] rounded-bl-[40px] pt-5 pr-5 pb-5 pl-[30px]">
            <span className="inline-flex items-center bg-[#ffc000] text-[#212121] text-sm font-medium px-4 py-2 rounded-full whitespace-nowrap">
              Educación tecnológica de vanguardia
            </span>
          </div>

          {/* Text block — bottom-left */}
          <div ref={textRef} className="absolute bottom-0 left-0 z-10 w-fit bg-[#eeeeee] rounded-tr-[40px] pt-5 pr-[30px] pb-5 pl-5">
            <h1 className="text-[clamp(28px,3vw,46px)] font-black leading-[1.09] tracking-tight">
              <span className="block text-[#00aeea]">Tu futuro en tecnología</span>
              <span className="block text-[#212121]">comienza aquí</span>
            </h1>
            <p className="mt-4 text-[#212121] text-[clamp(14px,1.3vw,18px)] leading-relaxed max-w-[480px]">
              Formación integral con triple titulación, inteligencia artificial transversal,
              inglés técnico y habilidades de negocio. Prepárate para liderar la transformación
              digital.
            </p>
            <div className="flex items-center gap-3 mt-6 flex-wrap">
              <a
                href="#contacto"
                className="flex items-center justify-center bg-[#00aeea] text-white rounded-full px-5 h-12 text-base font-semibold hover:bg-[#009fd4] transition-colors whitespace-nowrap"
              >
                Inscríbete ahora
              </a>
              <a
                href="#oferta"
                className="flex items-center justify-center border-2 border-[#01072a] text-[#01072a] bg-transparent rounded-full px-5 h-12 text-base font-semibold hover:bg-[#01072a]/5 transition-colors whitespace-nowrap"
              >
                Conoce nuestra oferta
              </a>
            </div>
          </div>

        </div>

        {/* ── Mobile (< md) — Stack simple ── */}
        <div className="md:hidden flex flex-col gap-4">
          <div className="flex justify-end">
            <span className="inline-flex items-center bg-[#ffc000] text-[#212121] text-sm font-medium px-4 py-2 rounded-full whitespace-nowrap">
              Educación tecnológica de vanguardia
            </span>
          </div>
          <div className="w-full rounded-[32px] overflow-hidden" style={{ aspectRatio: "16/10" }}>
            <img
              src={imgHero}
              alt="Estudiantes Tecnológico de Software"
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div className="mt-4">
            <h1 className="text-[40px] font-black leading-[1.08] tracking-tight">
              <span className="text-[#00aeea]">Tu futuro en tecnología </span>
              <span className="text-[#212121]">comienza aquí</span>
            </h1>
            <p className="mt-4 text-[#212121] text-base leading-relaxed">
              Formación integral con triple titulación, inteligencia artificial transversal,
              inglés técnico y habilidades de negocio. Prepárate para liderar la transformación
              digital.
            </p>
            <div className="flex flex-wrap items-center gap-3 mt-6">
              <a
                href="#contacto"
                className="flex items-center justify-center bg-[#00aeea] text-white rounded-full px-6 h-12 text-base font-semibold hover:bg-[#009fd4] transition-colors"
              >
                Inscríbete ahora
              </a>
              <a
                href="#oferta"
                className="flex items-center justify-center border-2 border-[#01072a] text-[#01072a] bg-transparent rounded-full px-6 h-12 text-base font-semibold hover:bg-[#01072a]/5 transition-colors"
              >
                Conoce nuestra oferta
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
