"use client";

import React from "react";
import FadeIn from "@/components/ui/FadeIn";

type TestimonialT = {
  name: string;
  carrera: string;
  quote: string;
};

const row1: TestimonialT[] = [
  {
    name: "Andrea M.",
    carrera: "Desarrollo de Software y Negocios Digitales",
    quote:
      "Yo buscaba una carrera donde pudiera aprender en serio y no esperar hasta el final para tener experiencia. Aquí entendí cómo convertir lo que me gusta en una ruta profesional real.",
  },
  {
    name: "Carlos R.",
    carrera: "Desarrollo de Software y Negocios Digitales",
    quote:
      "Lo que más valoro es que no solo aprendí programación. También entendí cómo funciona la tecnología dentro de los negocios y eso me abrió otra visión de mi futuro.",
  },
  {
    name: "Sofía L.",
    carrera: "Marketing Digital, Comunicación y Diseño",
    quote:
      "Nunca pensé que iba a entender de datos y automatización tan rápido. El modelo del Tec me hizo ver el marketing desde una perspectiva completamente diferente.",
  },
  {
    name: "Diego T.",
    carrera: "Desarrollo de Software y Negocios Digitales",
    quote:
      "Desde el primer semestre empecé a trabajar en proyectos reales. Eso marca una diferencia enorme cuando buscas trabajo: ya tienes portfolio antes de egresar.",
  },
];

const row2: TestimonialT[] = [
  {
    name: "Valeria G.",
    carrera: "Marketing Digital, Comunicación y Diseño",
    quote:
      "Lo que me sorprendió fue lo práctico que es todo. No solo teoría: aprendemos herramientas que las empresas realmente usan y eso se nota cuando hablas con reclutadores.",
  },
  {
    name: "Miguel A.",
    carrera: "Desarrollo de Software y Negocios Digitales",
    quote:
      "El inglés técnico integrado fue clave para mí. Hoy puedo leer documentación, participar en reuniones con clientes internacionales y eso ya me abrió puertas que antes ni consideraba.",
  },
  {
    name: "Fernanda C.",
    carrera: "Marketing Digital, Comunicación y Diseño",
    quote:
      "Aquí aprendes a usar inteligencia artificial como parte de tu trabajo diario, no como algo del futuro. Eso me dio una ventaja enorme frente a egresados de otras universidades.",
  },
  {
    name: "Rodrigo P.",
    carrera: "Desarrollo de Software y Negocios Digitales",
    quote:
      "El modelo dual hace que combines clases con práctica profesional real. Cuando llegué a mi primera entrevista, ya tenía experiencia que mostrar y eso hizo toda la diferencia.",
  },
];

const Card = ({ t }: { t: TestimonialT }) => (
  <div className="mx-3 p-5 rounded-[20px] w-[240px] sm:w-[320px] sm:p-6 shrink-0 bg-white shadow-[10px_10px_30px_0px_rgba(189,189,189,0.3),-10px_-10px_30px_0px_#f5f5f5] flex flex-col gap-4">
    <p className="text-[15px] text-[#212121] leading-relaxed flex-1">
      "{t.quote}"
    </p>
    <div className="flex flex-col gap-[2px] border-t border-[#eeeeee] pt-4">
      <p className="text-[15px] font-bold text-[#01072a]">{t.name}</p>
      <p className="text-[13px] text-[#00aeea]">{t.carrera}</p>
    </div>
  </div>
);

function MarqueeRow({
  data,
  reverse = false,
  speed = 30,
}: {
  data: TestimonialT[];
  reverse?: boolean;
  speed?: number;
}) {
  const doubled = React.useMemo(() => [...data, ...data], [data]);
  return (
    <div className="relative w-full overflow-hidden">
      <div className="pointer-events-none absolute left-0 top-0 h-full w-24 z-10 bg-gradient-to-r from-[#eeeeee] to-transparent" />
      <div
        className="flex min-w-[200%]"
        style={{
          animation: `marqueeScroll ${speed}s linear infinite`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        {doubled.map((t, i) => (
          <Card key={i} t={t} />
        ))}
      </div>
      <div className="pointer-events-none absolute right-0 top-0 h-full w-24 z-10 bg-gradient-to-l from-[#eeeeee] to-transparent" />
    </div>
  );
}

export default function Testimoniales() {
  return (
    <section className="py-[100px] flex flex-col justify-center gap-12 overflow-hidden">
      <style>{`
        @keyframes marqueeScroll {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
      `}</style>

      <FadeIn>
        <div className="px-6 flex flex-col gap-5 items-center text-center max-w-[874px] mx-auto">
          <span className="inline-flex bg-[#ffc000] text-[#212121] text-base px-4 py-2 rounded-full">
            Lo que dicen nuestros estudiantes
          </span>
          <h2 className="text-[clamp(36px,5vw,64px)] font-black leading-[1.1] text-[#00aeea]">
            Historias reales del Tec
          </h2>
        </div>
      </FadeIn>

      <div className="flex flex-col gap-5">
        <MarqueeRow data={row1} reverse={false} speed={35} />
        <MarqueeRow data={row2} reverse={true} speed={35} />
      </div>
    </section>
  );
}
