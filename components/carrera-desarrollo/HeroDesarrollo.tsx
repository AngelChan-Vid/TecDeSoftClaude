"use client";

import { useRef, useEffect, useState } from "react";
import DescargaPlanModal from "@/components/shared/DescargaPlanModal";
import { HUBSPOT_FORM_ID_DESARROLLO } from "@/lib/hubspot";

const imgHero = "/carrera-desarrollo/hero-software.webp";
const R = 40;

export default function HeroDesarrollo() {
  const [planModalOpen, setPlanModalOpen] = useState(false);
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
    [stageRef, chipRef, textRef].forEach(r => r.current && ro.observe(r.current));
    compute();
    return () => ro.disconnect();
  }, []);

  return (
    <section className="pt-[130px] px-6 pb-8">
      <div className="max-w-[1320px] mx-auto">

        {/* Desktop / Tablet */}
        <div ref={stageRef} className="relative hidden md:block h-[520px] md:h-[580px] lg:h-[640px]">

          <div ref={imgContainerRef} className="absolute inset-0 overflow-hidden">
            <img
              src={imgHero}
              alt="Estudiante desarrollando software"
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Chip — top-right */}
          <div ref={chipRef} className="absolute top-0 right-0 z-20 w-fit bg-[#eeeeee] rounded-bl-[40px] pt-5 pr-5 pb-5 pl-[30px]">
            <span className="inline-flex items-center bg-[#ffc000] text-[#212121] text-sm font-medium px-4 py-2 rounded-full whitespace-nowrap">
              Carrera 3 en 1
            </span>
          </div>

          {/* Text block — bottom-left */}
          <div ref={textRef} className="absolute bottom-0 left-0 z-10 w-fit bg-[#eeeeee] rounded-tr-[40px] pt-5 pr-[30px] pb-5 pl-5">
            <h1 className="text-[clamp(28px,3vw,46px)] font-black leading-[1.09] tracking-tight text-[#212121]">
              Desarrolla software y trabaja en<br />tecnología antes de egresar
            </h1>
            <p className="mt-4 text-[#212121] text-[clamp(14px,1.3vw,18px)] leading-relaxed max-w-[560px]">
              Carrera 3 en 1 con formación bilingüe, modelo dual y experiencia profesional para
              integrarte al sector tecnológico desde etapas tempranas.
            </p>
            <div className="flex items-center gap-3 mt-6 flex-wrap">
              <a
                href="#contacto"
                className="flex items-center justify-center bg-[#00aeea] text-white rounded-full px-5 h-12 text-base font-semibold hover:bg-[#009fd4] transition-colors whitespace-nowrap"
              >
                Solicita información
              </a>
              <button
                type="button"
                onClick={() => setPlanModalOpen(true)}
                className="flex items-center justify-center border-2 border-[#033568] text-[#033568] bg-transparent rounded-full px-5 h-12 text-base font-semibold hover:bg-[#033568]/5 transition-colors whitespace-nowrap"
              >
                Descarga el Plan de Estudios
              </button>
            </div>
          </div>

        </div>

        {/* Mobile */}
        <div className="md:hidden flex flex-col gap-4">
          <div className="flex justify-end">
            <span className="inline-flex items-center bg-[#ffc000] text-[#212121] text-sm font-medium px-4 py-2 rounded-full whitespace-nowrap">
              Carrera 3 en 1
            </span>
          </div>
          <div className="w-full rounded-[32px] overflow-hidden" style={{ aspectRatio: "16/10" }}>
            <img
              src={imgHero}
              alt="Estudiante desarrollando software"
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div className="mt-4">
            <h1 className="text-[40px] font-black leading-[1.08] tracking-tight text-[#212121]">
              Desarrolla software y trabaja en tecnología antes de egresar
            </h1>
            <p className="mt-4 text-[#212121] text-base leading-relaxed">
              Carrera 3 en 1 con formación bilingüe, modelo dual y experiencia profesional para
              integrarte al sector tecnológico desde etapas tempranas.
            </p>
            <div className="flex flex-wrap items-center gap-3 mt-6">
              <a
                href="#contacto"
                className="flex items-center justify-center bg-[#00aeea] text-white rounded-full px-6 h-12 text-base font-semibold hover:bg-[#009fd4] transition-colors"
              >
                Solicita información
              </a>
              <button
                type="button"
                onClick={() => setPlanModalOpen(true)}
                className="flex items-center justify-center border-2 border-[#033568] text-[#033568] bg-transparent rounded-full px-6 h-12 text-base font-semibold hover:bg-[#033568]/5 transition-colors"
              >
                Descarga el Plan de Estudios
              </button>
            </div>
          </div>
        </div>

      </div>

      <DescargaPlanModal
        open={planModalOpen}
        onClose={() => setPlanModalOpen(false)}
        programa="Desarrollo de Software y Negocios Digitales"
        pdfUrl="/carrera-desarrollo/Desarrollo-de-Software-y-Negocios-Digitales-web.pdf"
        formId={HUBSPOT_FORM_ID_DESARROLLO}
      />
    </section>
  );
}
