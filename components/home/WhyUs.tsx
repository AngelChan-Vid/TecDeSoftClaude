"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import FadeIn from "@/components/ui/FadeIn";

const cards = [
  {
    image: "/home/Triple-titulación.webp",
    title: "Triple titulación",
    description:
      "Obtén tres grados académicos a lo largo de tu formación, diseñados para desarrollar tus habilidades en tecnología y negocios digitales, acelerando tu inserción en el mundo profesional.",
  },
  {
    image: "/home/IA-Transversal.webp",
    title: "IA Transversal",
    description:
      "Aprende a usar Inteligencia Artificial de alto nivel como herramienta clave para resolver problemas, automatizar procesos y mejorar tu desempeño desde el primer día.",
  },
  {
    image: "/home/Tech-English.webp",
    title: "Inglés para tecnología",
    description:
      "Domina el inglés técnico que necesitas para trabajar en equipos internacionales y acceder a documentación y recursos globales.",
  },
  {
    image: "/home/Habilidades-de-negocio.webp",
    title: "Negocios & innovación Tecnológica",
    description:
      "Combina negocio, emprendimiento e innovación tecnológica para crear soluciones, identificar oportunidades y desarrollar proyectos con impacto real en la industria.",
  },
  {
    image: "/home/habilidades-personales.webp",
    title: "Habilidades personales de alto desempeño",
    description:
      "Fortalece habilidades como comunicación, liderazgo y trabajo en equipo, fundamentales para destacar en entornos profesionales y adaptarte a los retos de la industria.",
  },
];

export default function WhyUs() {
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  useEffect(() => {
    if (!carouselApi) return;
    const updateState = () => {
      setCanScrollPrev(carouselApi.canScrollPrev());
      setCanScrollNext(carouselApi.canScrollNext());
    };
    updateState();
    carouselApi.on("select", updateState);
    return () => {
      carouselApi.off("select", updateState);
    };
  }, [carouselApi]);

  return (
    <section id="oferta" className="py-[100px] px-6 flex flex-col justify-center">
      <FadeIn>
      <div className="max-w-[1320px] mx-auto flex flex-col gap-10">
        {/* Header row */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          {/* Title block */}
          <div className="flex flex-col gap-5 items-start max-w-[874px]">
            <span className="inline-flex bg-[#ffc000] text-[#212121] text-base px-4 py-2 rounded-full">
              Tu carrera diseñada para el futuro
            </span>
            <h2 className="text-[clamp(40px,5vw,64px)] font-black leading-[1.1] text-[#00aeea]">
              ¿Por qué elegirnos?
            </h2>
            <p className="text-xl text-[#212121] max-w-[650px] leading-relaxed">
              Nuestro modelo educativo combina lo mejor de la tecnología, los idiomas y los
              negocios en un programa único.
            </p>
          </div>

          {/* Arrow buttons — desktop only */}
          <div className="hidden md:flex shrink-0 items-center gap-2">
            <button
              onClick={() => carouselApi?.scrollPrev()}
              disabled={!canScrollPrev}
              aria-label="Anterior"
              className="flex items-center justify-center w-10 h-10 rounded-full bg-[#00aeea] text-white transition-opacity disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#0099d0]"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => carouselApi?.scrollNext()}
              disabled={!canScrollNext}
              aria-label="Siguiente"
              className="flex items-center justify-center w-10 h-10 rounded-full bg-[#00aeea] text-white transition-opacity disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#0099d0]"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Carousel */}
        <Carousel
          setApi={setCarouselApi}
          opts={{
            breakpoints: {
              "(max-width: 768px)": { dragFree: true },
            },
          }}
        >
          <CarouselContent className="-ml-4">
            {cards.map((card) => (
              <CarouselItem key={card.title} className="pl-4 md:max-w-[380px]">
                <div className="flex flex-col h-full rounded-[20px] overflow-hidden bg-[#f5f5f5] shadow-[10px_10px_30px_0px_rgba(189,189,189,0.4),-10px_-10px_30px_0px_#f5f5f5]">
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#e8e8e8]">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col gap-3 p-6">
                    <h3 className="text-xl font-black text-[#00aeea] leading-tight">
                      {card.title}
                    </h3>
                    <p className="text-base text-[#212121] leading-7">
                      {card.description}
                    </p>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>

        {/* Arrow buttons — mobile only, below carousel */}
        <div className="flex md:hidden justify-center items-center gap-2">
          <button
            onClick={() => carouselApi?.scrollPrev()}
            disabled={!canScrollPrev}
            aria-label="Anterior"
            className="flex items-center justify-center w-10 h-10 rounded-full bg-[#00aeea] text-white transition-opacity disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#0099d0]"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => carouselApi?.scrollNext()}
            disabled={!canScrollNext}
            aria-label="Siguiente"
            className="flex items-center justify-center w-10 h-10 rounded-full bg-[#00aeea] text-white transition-opacity disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#0099d0]"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
      </FadeIn>
    </section>
  );
}
