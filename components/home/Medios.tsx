"use client";

import { useRef, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";

const R = 40;

const slides = [
  {
    logo: "/home/Medios-1.webp",
    description: "\"Educación de vanguardia y oportunidades sin precedentes en la región\"",
    url: "https://www.facebook.com/DiariodeYucatan/videos/1391791984721486/?extid=WA-UNK-UNK-UNK-AN_GK0T-GK1C&mibextid=irwG9G",
  },
  {
    logo: "/home/Medios-2.webp",
    description: "\"El Tecnológico de Software forma a los ingenieros que México necesita\"",
    url: "https://www.youtube.com/watch?v=eHvBeJ63W2k",
  },
  {
    logo: "/home/Medios-3.webp",
    description: "\"Una propuesta educativa que rompe esquemas en el sector tecnológico\"",
    url: "https://issuu.com/poresto/docs/poresto_merida_impreso_08julio2023/16p",
  },
  {
    logo: "/home/Medios-4.webp",
    description: "\"Innovación, idiomas e inteligencia artificial: la fórmula del futuro\"",
    url: "https://www.facebook.com/watch/?ref=search&v=794351399418333&external_log_id=06a0d520-fa07-4fbf-9b74-5240247e696b&q=tv%20azteca%20yucatan%20tecnologico%20de%20software",
  },
  {
    logo: "/home/Medios-5.webp",
    description: "\"Triple titulación que abre puertas en el mercado tecnológico global\"",
    url: "https://www.facebook.com/formulaenlosnegocios/videos/968965048353380",
  },
  {
    logo: "/home/Medios-6.webp",
    description: "\"La institución que prepara líderes tecnológicos para la transformación digital\"",
    url: "https://yucatan.quadratin.com.mx/economia/instalan-en-merida-el-primer-laboratorio-de-innovacion-de-software-libre/",
  },
  {
    logo: "/home/Medios-7.webp",
    description: "\"Aprender haciendo: el modelo educativo que está cambiando las reglas\"",
    url: "https://www.facebook.com/watch/live/?ref=watch_permalink&v=1246780352642390",
  },
  {
    logo: "/home/Medios-8.webp",
    description: "\"IA transversal en cada materia: así se forma al ingeniero del mañana\"",
    url: "https://notirasa.com/noticia/instalan-el-primer-open-source-innovation-lab-en-yucatan/41732",
  },
  {
    logo: "/home/Medios-9.webp",
    description: "\"Una generación lista para liderar la revolución tecnológica de Latinoamérica\"",
    url: "https://www.youtube.com/watch?v=RAXCkpAnuRA",
  },
];

export default function Medios() {
  const [current, setCurrent] = useState(0);

  const stageRef = useRef<HTMLDivElement>(null);
  const micRef = useRef<HTMLDivElement>(null);
  const arrowsRef = useRef<HTMLDivElement>(null);
  const clipRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const compute = () => {
      const stage = stageRef.current;
      const mic = micRef.current;
      const arrows = arrowsRef.current;
      const clipEl = clipRef.current;
      if (!stage || !mic || !arrows || !clipEl) return;

      const W = stage.offsetWidth;
      const H = stage.offsetHeight;
      const mw = mic.offsetWidth;
      const mh = mic.offsetHeight;
      const aw = arrows.offsetWidth;
      const ah = arrows.offsetHeight;

      // Top-left cutout (mic icon), bottom-right cutout (arrows)
      const path = [
        `M ${mw + R} 0`,
        `L ${W - R} 0`,
        `A ${R} ${R} 0 0 1 ${W} ${R}`,
        `L ${W} ${H - ah - R}`,
        `A ${R} ${R} 0 0 1 ${W - R} ${H - ah}`,
        `L ${W - aw + R} ${H - ah}`,
        `A ${R} ${R} 0 0 0 ${W - aw} ${H - ah + R}`,
        `L ${W - aw} ${H - R}`,
        `A ${R} ${R} 0 0 1 ${W - aw - R} ${H}`,
        `L ${R} ${H}`,
        `A ${R} ${R} 0 0 1 ${0} ${H - R}`,
        `L 0 ${mh + R}`,
        `A ${R} ${R} 0 0 1 ${R} ${mh}`,
        `L ${mw - R} ${mh}`,
        `A ${R} ${R} 0 0 0 ${mw} ${mh - R}`,
        `L ${mw} ${R}`,
        `A ${R} ${R} 0 0 1 ${mw + R} ${0}`,
        `Z`,
      ].join(" ");

      clipEl.style.clipPath = `path('${path}')`;
    };

    const ro = new ResizeObserver(compute);
    [stageRef, micRef, arrowsRef].forEach((r) => r.current && ro.observe(r.current));
    compute();
    return () => ro.disconnect();
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + slides.length) % slides.length);
  const next = () => setCurrent((c) => (c + 1) % slides.length);
  const slide = slides[current];

  return (
    <section className="py-[100px] px-6 flex flex-col justify-center">
      <FadeIn>
      <div className="max-w-[1320px] mx-auto flex gap-10 items-start flex-wrap">

        {/* Left: text */}
        <div className="flex flex-col gap-5 max-w-[500px] flex-1 min-w-[280px]">
          <h2 className="text-[clamp(36px,4vw,64px)] font-black leading-[1.1]">
            <span className="text-[#00aeea]">Tecnológico de software</span>
            <span className="text-[#01072a]"> en los medios</span>
          </h2>
          <p className="text-xl text-[#212121] leading-relaxed">
            Descubre nuestras últimas apariciones, entrevistas y mucho más...
          </p>
        </div>

        {/* Right: clip-path card — desktop */}
        <div className="relative hidden md:block flex-1 min-w-[360px] max-w-[650px] h-[340px] lg:h-[360px]" ref={stageRef}>

          {/* Blue gradient fill — clip-path applied via JS */}
          <div
            ref={clipRef}
            className="absolute inset-0 flex flex-col items-center justify-center gap-6 px-14 py-12 text-center"
            style={{ background: "linear-gradient(135deg, #00aeea 0%, #014a7a 60%, #01072a 100%)" }}
          >
            <div className="h-14 w-[180px] flex items-center justify-center">
              <img
                src={slide.logo}
                alt="Medio de comunicación"
                className="max-h-full max-w-full object-contain brightness-0 invert"
              />
            </div>
            <p className="text-white text-lg leading-relaxed max-w-[360px]">
              {slide.description}
            </p>
            <a
              href={slide.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-white text-[#00aeea] font-semibold text-base px-6 py-3 rounded-full hover:bg-[#f0f9ff] transition-colors"
            >
              Ver entrevista
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5.83334 14.1667L14.1667 5.83334M14.1667 5.83334H7.5M14.1667 5.83334V12.5" stroke="#00aeea" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>

          {/* Mic icon — top-left, outside clip */}
          <div ref={micRef} className="absolute top-0 left-0 z-10 bg-[#eeeeee] rounded-br-[40px] p-5">
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#00aeea]">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 1C10.34 1 9 2.34 9 4V12C9 13.66 10.34 15 12 15C13.66 15 15 13.66 15 12V4C15 2.34 13.66 1 12 1Z" fill="white" />
                <path d="M19 10V12C19 15.87 15.87 19 12 19C8.13 19 5 15.87 5 12V10H3V12C3 16.48 6.48 20.22 11 20.9V23H13V20.9C17.52 20.22 21 16.48 21 12V10H19Z" fill="white" />
              </svg>
            </div>
          </div>

          {/* Arrows — bottom-right, outside clip */}
          <div ref={arrowsRef} className="absolute bottom-0 right-0 z-10 bg-[#eeeeee] rounded-tl-[40px] p-5 flex items-center gap-3">
            <button
              onClick={prev}
              aria-label="Anterior"
              className="flex items-center justify-center w-10 h-10 rounded-full bg-[#00aeea] text-white hover:bg-[#0099d0] transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <span className="text-sm font-semibold text-[#01072a] min-w-[40px] text-center">
              {current + 1} / {slides.length}
            </span>
            <button
              onClick={next}
              aria-label="Siguiente"
              className="flex items-center justify-center w-10 h-10 rounded-full bg-[#00aeea] text-white hover:bg-[#0099d0] transition-colors"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mobile — simple stack */}
        <div className="md:hidden w-full flex flex-col gap-4">
          <div
            className="w-full rounded-[32px] flex flex-col items-center justify-center gap-5 px-8 py-10 text-center"
            style={{ background: "linear-gradient(135deg, #00aeea 0%, #014a7a 60%, #01072a 100%)", minHeight: 320 }}
          >
            <div className="h-12 w-[140px] flex items-center justify-center">
              <img
                src={slide.logo}
                alt="Medio de comunicación"
                className="max-h-full max-w-full object-contain brightness-0 invert"
              />
            </div>
            <p className="text-white text-base leading-relaxed">{slide.description}</p>
            <a
              href={slide.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-white text-[#00aeea] font-semibold text-sm px-5 py-3 rounded-full"
            >
              Ver entrevista
            </a>
          </div>

          {/* Mobile arrows */}
          <div className="flex justify-center items-center gap-3">
            <button onClick={prev} aria-label="Anterior" className="flex items-center justify-center w-10 h-10 rounded-full bg-[#00aeea] text-white">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <span className="text-sm font-semibold text-[#01072a]">{current + 1} / {slides.length}</span>
            <button onClick={next} aria-label="Siguiente" className="flex items-center justify-center w-10 h-10 rounded-full bg-[#00aeea] text-white">
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

      </div>
      </FadeIn>
    </section>
  );
}
