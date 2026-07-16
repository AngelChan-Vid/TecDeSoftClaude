import FadeIn from "@/components/ui/FadeIn";

const steps = [
  {
    paso: "Paso 1",
    tituloDestacado: "Técnico Superior Universitario",
    tituloResto: "en Creación de Contenidos y Campañas Digitales",
    duracion: [{ text: "2 años", strong: true }],
    image: "/landings/carrera-marketing-landing/ruta-titulacion-landing-paso1.webp",
  },
  {
    paso: "Paso 2",
    tituloDestacado: "Licenciatura",
    tituloResto: "en Marketing Digital, Comunicación y Diseño",
    duracion: [
      { text: "TSU (2 años) +", accent: true },
      { text: "1 año, 4 meses", strong: true },
    ],
    image: "/landings/carrera-marketing-landing/ruta-titulacion-landing-paso2.webp",
  },
  {
    paso: "Paso 3",
    tituloDestacado: "Especialidad",
    tituloResto: "en Pensamiento y Diseño Creativo para Negocios Digitales",
    duracion: [
      { text: "Licenciatura (3 años, 4 meses) +", accent: true },
      { text: "1 año, 4 meses", strong: true },
    ],
    image: "/landings/carrera-marketing-landing/ruta-titulacion-landing-paso3.webp",
  },
];

export default function RutaTitulacionMarketing() {
  return (
    <section className="py-[100px] px-6 flex flex-col justify-center">
      <FadeIn>
        <div className="max-w-[1320px] mx-auto flex flex-col gap-12">
          <div className="flex flex-col gap-2 items-center text-center">
            <span className="text-[#00aeea] font-semibold text-lg">Duración 4 años, 4 meses</span>
            <h2 className="text-[clamp(24px,3vw,36px)] font-black leading-tight text-[#01072a]">
              Carrera 3 en 1: Marketing Digital, Comunicación y Diseño
            </h2>
          </div>

          <div className="flex flex-col lg:flex-row items-stretch gap-4">
            {steps.map((step, i) => (
              <div key={step.paso} className="flex flex-col lg:flex-row items-center flex-1 gap-4">
                <div className="w-full flex flex-col rounded-[24px] overflow-hidden bg-[#01072a]">
                  <div className="relative h-[160px] w-full overflow-hidden">
                    <img
                      src={step.image}
                      alt={`${step.tituloDestacado} ${step.tituloResto}`}
                      className="w-full h-full object-cover object-center"
                    />
                    <span className="absolute top-4 left-4 bg-[#ffc000] text-[#212121] text-sm font-bold px-4 py-1.5 rounded-full">
                      {step.paso}
                    </span>
                  </div>
                  <div className="flex flex-col gap-4 p-6">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-[#ffc000] font-bold text-lg leading-snug">{step.tituloDestacado}</span>
                      <span className="text-white font-bold text-lg leading-snug">{step.tituloResto}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-white/50 text-xs font-semibold tracking-widest uppercase">Duración:</span>
                      {step.duracion.map((d, j) => (
                        <span
                          key={j}
                          className={`text-lg leading-snug ${
                            d.accent ? "text-[#ffc000] font-bold" : d.strong ? "text-white font-bold" : "text-white/70"
                          }`}
                        >
                          {d.text}
                        </span>
                      ))}
                    </div>
                    <span className="text-white/40 text-xs">RVOE en Trámite</span>
                  </div>
                </div>

                {i < steps.length - 1 && (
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
