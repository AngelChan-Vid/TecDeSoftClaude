"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    text: "Nuestros alumnos disfrutan de exquisitos desayunos gourmet a precios accesibles.",
    hashtag: "#SomosUno",
    image: "",
  },
];

export default function ComunidadCarouselMarketing() {
  const [current, setCurrent] = useState(0);
  const prev = () => setCurrent((c) => (c - 1 + slides.length) % slides.length);
  const next = () => setCurrent((c) => (c + 1) % slides.length);
  const slide = slides[current];

  return (
    <section className="py-[100px] px-6 flex flex-col justify-center">
      <div className="max-w-[1320px] mx-auto flex flex-col gap-12">
        <h2 className="text-[clamp(22px,2.6vw,32px)] font-black leading-tight text-center text-[#01072a] max-w-[760px] mx-auto">
          Somos la nueva escuela especializada en Innovación, Tecnología y Negocios Digitales
        </h2>

        <div className="flex items-center gap-4 sm:gap-8">
          <button
            onClick={prev}
            aria-label="Anterior"
            className="hidden md:flex shrink-0 items-center justify-center w-10 h-10 text-[#00aeea] hover:text-[#009fd4] transition-colors"
          >
            <ChevronLeft className="w-8 h-8" strokeWidth={2} />
          </button>

          <div className="flex-1 flex flex-col md:flex-row items-center gap-8 md:gap-14">
            <div className="flex flex-col gap-4 flex-1">
              <p className="text-[#01072a] font-bold text-[clamp(22px,2.4vw,30px)] leading-snug">{slide.text}</p>
              <span
                className="text-[#00aeea] text-[clamp(34px,4vw,52px)]"
                style={{ fontFamily: "cursive", fontStyle: "italic" }}
              >
                {slide.hashtag}
              </span>
            </div>

            <div className="relative shrink-0 w-full md:w-[420px]">
              {/* Decorative dot grid — top-right accent */}
              <div className="hidden sm:grid grid-cols-6 gap-2 absolute -top-6 -right-4 z-0">
                {Array.from({ length: 18 }).map((_, i) => (
                  <span key={i} className="w-1.5 h-1.5 rounded-full bg-[#e0e0e0]" />
                ))}
              </div>
              <div className="relative z-10 w-full h-[320px] rounded-[24px] overflow-hidden bg-[#f0f0f0] flex items-center justify-center">
                <span className="text-[#212121]/20 text-sm">imagen</span>
              </div>
            </div>
          </div>

          <button
            onClick={next}
            aria-label="Siguiente"
            className="hidden md:flex shrink-0 items-center justify-center w-10 h-10 text-[#00aeea] hover:text-[#009fd4] transition-colors"
          >
            <ChevronRight className="w-8 h-8" strokeWidth={2} />
          </button>
        </div>
      </div>
    </section>
  );
}
