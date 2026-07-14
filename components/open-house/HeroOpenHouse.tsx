"use client";

import { useRef, useEffect } from "react";

const R = 40;

const beneficios = [
  "Ven y resuelve todas tus dudas",
  "Conoce nuestra oferta educativa",
  "Accede a descuentos exclusivos",
];

export default function HeroOpenHouse() {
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

      const path = [
        `M ${R} 0`,
        `L ${W - cw - R} 0`,
        `A ${R} ${R} 0 0 1 ${W - cw} ${R}`,
        `L ${W - cw} ${ch - R}`,
        `A ${R} ${R} 0 0 0 ${W - cw + R} ${ch}`,
        `L ${W - R} ${ch}`,
        `A ${R} ${R} 0 0 1 ${W} ${ch + R}`,
        `L ${W} ${H - R}`,
        `A ${R} ${R} 0 0 1 ${W - R} ${H}`,
        `L ${tw + R} ${H}`,
        `A ${R} ${R} 0 0 1 ${tw} ${H - R}`,
        `L ${tw} ${H - th + R}`,
        `A ${R} ${R} 0 0 0 ${tw - R} ${H - th}`,
        `L ${R} ${H - th}`,
        `A ${R} ${R} 0 0 1 ${0} ${H - th - R}`,
        `L 0 ${R}`,
        `A ${R} ${R} 0 0 1 ${R} ${0}`,
        `Z`,
      ].join(" ");

      imgEl.style.clipPath = `path('${path}')`;
    };

    const ro = new ResizeObserver(compute);
    [stageRef, chipRef, textRef].forEach((r) => r.current && ro.observe(r.current));
    compute();
    return () => ro.disconnect();
  }, []);

  const Beneficios = () => (
    <ul className="flex flex-col gap-2 mt-4">
      {beneficios.map((b) => (
        <li key={b} className="flex items-center gap-2 text-[#212121]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00aeea] shrink-0" />
          <span className="text-[15px]">{b}</span>
        </li>
      ))}
    </ul>
  );

  return (
    <section className="pt-[130px] px-6 pb-8">
      <div className="max-w-[1320px] mx-auto">

        {/* Desktop / Tablet */}
        <div ref={stageRef} className="relative hidden md:block h-[560px] md:h-[620px] lg:h-[680px]">

          <div
            ref={imgContainerRef}
            className="absolute inset-0 overflow-hidden flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #01072a 0%, #033568 50%, #01072a 100%)" }}
          >
            <span className="text-white/20 text-sm">imagen</span>
          </div>

          {/* Chip — top-right */}
          <div ref={chipRef} className="absolute top-0 right-0 z-20 w-fit bg-[#eeeeee] rounded-bl-[40px] pt-5 pr-5 pb-5 pl-[30px]">
            <span className="inline-flex items-center bg-[#ffc000] text-[#212121] text-sm font-medium px-4 py-2 rounded-full whitespace-nowrap">
              Open House
            </span>
          </div>

          {/* Text block — bottom-left */}
          <div ref={textRef} className="absolute bottom-0 left-0 z-10 w-fit bg-[#eeeeee] rounded-tr-[40px] pt-5 pr-[30px] pb-5 pl-5 max-w-[640px]">
            <p className="text-[#00aeea] font-semibold text-sm">¡Ya sabes qué carrera quieres estudiar?</p>
            <h1 className="mt-1 text-[clamp(28px,3vw,46px)] font-black leading-[1.09] tracking-tight text-[#212121]">
              ¡Acompáñanos a nuestro Open House!
            </h1>
            <p className="mt-3 text-[#00aeea] text-[15px] font-semibold leading-snug">
              Desarrollo de Software y Negocios Digitales
              <br />
              Marketing Digital, Comunicación y Diseño
            </p>
            <Beneficios />
            <div className="flex items-center gap-3 mt-6 flex-wrap">
              <a
                href="#registro"
                className="flex items-center justify-center bg-[#00aeea] text-white rounded-full px-5 h-12 text-base font-semibold hover:bg-[#009fd4] transition-colors whitespace-nowrap"
              >
                Inscribirse al evento
              </a>
              <a
                href="/#oferta"
                className="flex items-center justify-center border-2 border-[#033568] text-[#033568] bg-transparent rounded-full px-5 h-12 text-base font-semibold hover:bg-[#033568]/5 transition-colors whitespace-nowrap"
              >
                Conoce nuestra oferta educativa
              </a>
            </div>
          </div>

        </div>

        {/* Mobile */}
        <div className="md:hidden flex flex-col gap-4">
          <div className="flex justify-end">
            <span className="inline-flex items-center bg-[#ffc000] text-[#212121] text-sm font-medium px-4 py-2 rounded-full whitespace-nowrap">
              Open House
            </span>
          </div>
          <div
            className="w-full rounded-[32px] overflow-hidden flex items-center justify-center"
            style={{ aspectRatio: "16/10", background: "linear-gradient(135deg, #01072a 0%, #033568 50%, #01072a 100%)" }}
          >
            <span className="text-white/20 text-sm">imagen</span>
          </div>
          <div className="mt-4">
            <p className="text-[#00aeea] font-semibold text-sm">¡Ya sabes qué carrera quieres estudiar?</p>
            <h1 className="mt-1 text-[36px] font-black leading-[1.08] tracking-tight text-[#212121]">
              ¡Acompáñanos a nuestro Open House!
            </h1>
            <p className="mt-3 text-[#00aeea] text-[15px] font-semibold leading-snug">
              Desarrollo de Software y Negocios Digitales
              <br />
              Marketing Digital, Comunicación y Diseño
            </p>
            <Beneficios />
            <div className="flex flex-wrap items-center gap-3 mt-6">
              <a
                href="#registro"
                className="flex items-center justify-center bg-[#00aeea] text-white rounded-full px-6 h-12 text-base font-semibold hover:bg-[#009fd4] transition-colors"
              >
                Inscribirse al evento
              </a>
              <a
                href="/#oferta"
                className="flex items-center justify-center border-2 border-[#033568] text-[#033568] bg-transparent rounded-full px-6 h-12 text-base font-semibold hover:bg-[#033568]/5 transition-colors"
              >
                Conoce nuestra oferta educativa
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
