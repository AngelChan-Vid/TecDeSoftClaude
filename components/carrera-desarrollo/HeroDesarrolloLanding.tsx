"use client";

import { useState } from "react";
import { Award, GraduationCap, Star } from "lucide-react";
import DescargaPlanModal from "@/components/shared/DescargaPlanModal";
import { HUBSPOT_FORM_ID_DESARROLLO } from "@/lib/hubspot";

const imgLogo = "/shared/TecdeSoftLogoWhite.svg";
const imgHero = "/landings/carrera-desarrollo-landing/hero-desarrollo-landing-image.webp";

const badges = [
  {
    title: "TRIPLE TITULACIÓN",
    description: (
      <>
        TSU
        <br />+<br />
        Licenciatura y Especialidad
      </>
    ),
  },
  {
    title: "MODELO DUAL",
    description: "Obtén experiencia profesional mientras estudias",
  },
  {
    title: "MODALIDAD",
    description: (
      <>
        Presencial
        <br />y Virtual
      </>
    ),
  },
];

export default function HeroDesarrollo() {
  const [planModalOpen, setPlanModalOpen] = useState(false);

  return (
    <section className="relative overflow-hidden px-6 py-16 md:py-20 min-h-screen flex items-center">
      {/* Layer 1 — brand gradient background */}
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(135deg, #01072a 0%, #033568 55%, #01072a 100%)" }}
      />

      {/* Layer 2 — image, full height, pinned to the right edge, uncropped */}
      <div className="hidden lg:block absolute top-0 right-0 h-full">
        <img
          src={imgHero}
          alt=""
          aria-hidden="true"
          className="h-full w-auto object-contain object-right"
        />
      </div>

      <div className="relative z-10 w-full max-w-[1320px] mx-auto">
        <div className="flex flex-col gap-6 lg:max-w-[560px]">
          <a href="/">
            <img src={imgLogo} alt="Tecnológico de Software" className="h-12 w-auto object-contain" />
          </a>

          <h1 className="text-[clamp(30px,4vw,48px)] font-black leading-[1.1] text-white">
            Desarrollo de Software y Negocios Digitales
          </h1>

          <div className="flex flex-col gap-3 max-w-[520px]">
            <p className="text-white/85 text-lg leading-relaxed">
              Conviértete en un profesional del desarrollo de software, la innovación y los
              negocios digitales, dominando el análisis, diseño y creación de proyectos
              tecnológicos de alto impacto.
            </p>
            <p className="text-white/60 text-sm">RVOE 299, 339, 340, 341, 300</p>
          </div>

          <div className="grid grid-cols-3 gap-4 max-w-[480px]">
            {badges.map((b) => (
              <div key={b.title} className="flex flex-col items-center text-center gap-2">
                <span className="relative w-14 h-14 shrink-0 text-[#00aeea]">
                  <Award className="w-14 h-14" strokeWidth={1.5} fill="#01072a" fillOpacity={0.35} />
                  <GraduationCap
                    className="absolute w-6 h-6 text-white"
                    style={{ left: "50%", top: "33%", transform: "translate(-50%, -50%)" }}
                  />
                </span>
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-[#ffc000] text-[#ffc000]" />
                  ))}
                </div>
                <p className="text-white font-black text-xs tracking-wide">{b.title}</p>
                <p className="text-white/70 text-xs leading-snug">{b.description}</p>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-3 mt-2 flex-wrap">
            <button
              type="button"
              onClick={() => setPlanModalOpen(true)}
              className="flex items-center justify-center bg-[#00aeea] text-white rounded-full px-6 h-12 text-base font-semibold hover:bg-[#009fd4] transition-colors whitespace-nowrap"
            >
              Descarga el Plan de Estudios
            </button>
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
