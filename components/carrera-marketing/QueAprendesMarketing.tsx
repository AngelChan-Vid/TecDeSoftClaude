import FadeIn from "@/components/ui/FadeIn";

const materias = [
  "Estrategia de marketing digital",
  "Creación de contenido y campañas",
  "Publicidad digital (Ads)",
  "Diseño y comunicación visual",
  "Analítica y datos",
  "Negocios digitales",
  "Habilidades profesionales",
];

export default function QueAprendesMarketing() {
  return (
    <section className="py-20 lg:min-h-screen px-6 flex flex-col justify-center">
      <FadeIn>
        <div className="max-w-[1320px] mx-auto flex flex-col lg:flex-row items-stretch gap-16">

          {/* Left — text + tags */}
          <div className="flex flex-col gap-8 w-full lg:w-[45%] shrink-0">
            <div className="flex flex-col gap-3">
              <h2 className="text-[clamp(36px,4.5vw,64px)] font-black leading-[1.1] text-[#01072a]">
                ¿Qué vas a aprender?
              </h2>
              <p className="text-[18px] text-[#212121] leading-relaxed max-w-[480px]">
                Un programa diseñado para el mercado actual, que combina creatividad, estrategia y tecnología para generar resultados medibles.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {materias.map((m) => (
                <span
                  key={m}
                  className="inline-flex items-center gap-2 border border-[#01072a] text-[#01072a] rounded-full px-4 py-2 text-[15px] font-medium"
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M6 0L7.34 4.66L12 6L7.34 7.34L6 12L4.66 7.34L0 6L4.66 4.66L6 0Z" fill="#033568"/>
                  </svg>
                  {m}
                </span>
              ))}
            </div>
          </div>

          {/* Right — image */}
          <div className="flex-1 self-stretch rounded-[32px] overflow-hidden min-h-[300px]">
            <img
              src="/carrera-marketing/que-aprendes.png"
              alt="Plan académico marketing"
              className="w-full h-full object-cover object-center"
            />
          </div>

        </div>
      </FadeIn>
    </section>
  );
}
