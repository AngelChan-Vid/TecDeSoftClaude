"use client";

import { useRef, useEffect } from "react";

const imgHero = "/el-tecnologico/hero-tecnológico.webp";
const R = 40;

export default function HeroTec() {
  const stageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imgContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const compute = () => {
      const stage = stageRef.current;
      const text = textRef.current;
      const imgEl = imgContainerRef.current;
      if (!stage || !text || !imgEl) return;

      const W = stage.offsetWidth;
      const H = stage.offsetHeight;
      const tw = text.offsetWidth;
      const th = text.offsetHeight;

      const path = [
        `M ${R} 0`,
        `L ${W - R} 0`,
        `A ${R} ${R} 0 0 1 ${W} ${R}`,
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
    [stageRef, textRef].forEach(r => r.current && ro.observe(r.current));
    compute();
    return () => ro.disconnect();
  }, []);

  return (
    <section className="pt-[130px] px-6 pb-8">
      <div className="max-w-[1320px] mx-auto">

        {/* ── Desktop / Tablet (md+) ── */}
        <div ref={stageRef} className="relative hidden md:block h-[520px] md:h-[580px] lg:h-[640px]">

          <div ref={imgContainerRef} className="absolute inset-0 overflow-hidden">
            <img
              src={imgHero}
              alt="El Tecnológico de Software"
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Text block — bottom-left */}
          <div ref={textRef} className="absolute bottom-0 left-0 z-10 w-fit bg-[#eeeeee] rounded-tr-[40px] pt-5 pr-[30px] pb-5 pl-5">
            <h1 className="font-black leading-[1.05] tracking-tight">
              <span className="block text-[clamp(36px,4.5vw,64px)] text-[#212121]">Formamos <span className="text-[#00aeea]">talento</span></span>
              <span className="block text-[clamp(36px,4.5vw,64px)] text-[#00aeea]">en tecnología</span>
            </h1>
            <p className="mt-3 text-[#212121] font-bold text-[clamp(16px,1.8vw,24px)] leading-tight max-w-[560px]">
              Con experiencia real desde el primer día
            </p>
            <p className="mt-2 text-[#212121] text-[clamp(13px,1.1vw,16px)] leading-relaxed max-w-[480px]">
              Carreras en desarrollo de software y negocios digitales con modelo dual,
              formación bilingüe y triple titulación.
            </p>
            <div className="flex items-center gap-3 mt-5 flex-wrap">
              <a
                href="#enfoque"
                className="flex items-center justify-center bg-[#00aeea] text-white rounded-full px-5 h-12 text-base font-semibold hover:bg-[#009fd4] transition-colors whitespace-nowrap"
              >
                Conoce nuestro modelo
              </a>
              <a
                href="#solicita-info"
                className="flex items-center justify-center border-2 border-[#01072a] text-[#01072a] bg-transparent rounded-full px-5 h-12 text-base font-semibold hover:bg-[#01072a]/5 transition-colors whitespace-nowrap"
              >
                Da el primer paso
              </a>
            </div>
          </div>

        </div>

        {/* ── Mobile (< md) ── */}
        <div className="md:hidden flex flex-col gap-4">
          <div className="w-full rounded-[32px] overflow-hidden" style={{ aspectRatio: "16/10" }}>
            <img
              src={imgHero}
              alt="El Tecnológico de Software"
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div className="mt-2">
            <h1 className="font-black leading-[1.05] tracking-tight">
              <span className="block text-[28px] text-[#212121]">Formamos <span className="text-[#00aeea]">talento</span></span>
              <span className="block text-[28px] text-[#00aeea]">en tecnología</span>
            </h1>
            <p className="mt-2 text-[#212121] font-bold text-[18px] leading-tight">
              Con experiencia real desde el primer día
            </p>
            <p className="mt-2 text-[#212121] text-sm leading-relaxed">
              Carreras en desarrollo de software y negocios digitales con modelo dual,
              formación bilingüe y triple titulación.
            </p>
            <div className="flex flex-wrap items-center gap-3 mt-5">
              <a
                href="#enfoque"
                className="flex items-center justify-center bg-[#00aeea] text-white rounded-full px-6 h-12 text-base font-semibold hover:bg-[#009fd4] transition-colors"
              >
                Conoce nuestro modelo
              </a>
              <a
                href="#solicita-info"
                className="flex items-center justify-center border-2 border-[#01072a] text-[#01072a] bg-transparent rounded-full px-6 h-12 text-base font-semibold hover:bg-[#01072a]/5 transition-colors"
              >
                Da el primer paso
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
