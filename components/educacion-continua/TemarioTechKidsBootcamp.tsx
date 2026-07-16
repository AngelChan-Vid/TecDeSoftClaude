import FadeIn from "@/components/ui/FadeIn";

const basePath = "/educacion-continua/courses/2026/tech-kids-bootcamp";

const semanas = [
  {
    chip: "Semana 1",
    titulo: "Programación Creativa con Scratch",
    descripcion:
      "Los participantes aprenderán lógica de programación creando personajes, historias interactivas, animaciones y videojuegos sencillos mediante bloques visuales.",
    image: `${basePath}/semana-1.webp`,
  },
  {
    chip: "Semana 2",
    titulo: "Primeros pasos con Robots",
    descripcion:
      "Conocerán la programación por texto de forma lúdica, resolviendo mini retos, creando respuestas interactivas y pequeños programas.",
    image: `${basePath}/semana-2.webp`,
  },
  {
    chip: "Semana 3",
    titulo: "Robótica y misiones con Nética",
    descripcion:
      "Aplicarán la lógica aprendida para programar robots, resolver laberintos, usar sensores y completar misiones colaborativas por equipos.",
    image: `${basePath}/semana-3.webp`,
  },
];

export default function TemarioTechKidsBootcamp() {
  return (
    <section className="py-[100px] px-6 flex flex-col justify-center">
      <FadeIn>
        <div className="max-w-[1320px] mx-auto flex flex-col gap-12">
          <div className="flex flex-col gap-2 items-center text-center">
            <span className="text-[#00aeea] font-semibold text-lg">Duración 3 semanas (60 horas)</span>
            <h2 className="text-[clamp(24px,3vw,36px)] font-black leading-tight text-[#01072a]">
              Temario del Tech Kids Bootcamp
            </h2>
          </div>

          <div className="flex flex-col lg:flex-row items-stretch gap-4">
            {semanas.map((semana, i) => (
              <div key={semana.chip} className="flex flex-col lg:flex-row items-center flex-1 gap-4">
                <div className="w-full flex flex-col rounded-[24px] overflow-hidden bg-[#01072a]">
                  <div className="relative h-[160px] w-full overflow-hidden">
                    <img
                      src={semana.image}
                      alt={semana.titulo}
                      className="w-full h-full object-cover object-center"
                    />
                    <span className="absolute top-4 left-4 bg-[#ffc000] text-[#212121] text-sm font-bold px-4 py-1.5 rounded-full">
                      {semana.chip}
                    </span>
                  </div>
                  <div className="flex flex-col gap-4 p-6">
                    <span className="text-[#ffc000] font-bold text-lg leading-snug">{semana.titulo}</span>
                    <p className="text-white/80 text-base leading-relaxed">{semana.descripcion}</p>
                  </div>
                </div>

                {i < semanas.length - 1 && (
                  <span className="hidden lg:flex text-[#00aeea] shrink-0" aria-hidden>
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                      <path d="M6 5l6 7-6 7M12 5l6 7-6 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
