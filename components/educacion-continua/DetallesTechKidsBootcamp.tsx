import FadeIn from "@/components/ui/FadeIn";

const detalles = [
  {
    emoji: "⏰",
    label: "Duración: 3 semanas",
    sublabel: "Lunes a Viernes 9 am a 1 pm",
  },
  {
    emoji: "📅",
    label: "Fecha de inicio: 27 de julio",
  },
  {
    emoji: "🙌",
    label: "Modalidad: Presencial",
  },
];

export default function DetallesTechKidsBootcamp() {
  return (
    <section className="py-[100px] px-6">
      <FadeIn>
        <div className="max-w-[1320px] mx-auto flex flex-col lg:flex-row items-stretch gap-10">

          {/* Left — image */}
          <div className="lg:w-[55%] rounded-[32px] overflow-hidden min-h-[320px] lg:min-h-[420px] bg-[#01072a]">
            <img
              src="/educacion-continua/courses/2026/tech-kids-bootcamp/info-tech-kids-bootcamp.webp"
              alt="Tech Kids Bootcamp — Tecnológico de Software"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right — course details */}
          <div className="flex flex-col gap-6 lg:w-[480px] shrink-0 justify-center">
            <div className="flex flex-col gap-3">
              <span className="inline-flex self-start bg-[#ffc000] text-[#212121] text-sm font-semibold px-4 py-2 rounded-full">
                ¡Cupo limitado!
              </span>
              <h2 className="text-[clamp(28px,3.5vw,44px)] font-black leading-[1.1] text-[#01072a]">
                Aprovecha descuentos exclusivos para asistentes
              </h2>
            </div>

            <div className="flex flex-col gap-3">
              {detalles.map((d, i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-white border-l-4 border-[#00aeea] shadow-[0_4px_20px_rgba(189,189,189,0.25)]">
                  <span className="shrink-0 w-11 h-11 rounded-full bg-[#00aeea]/10 flex items-center justify-center text-xl">
                    {d.emoji}
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[#01072a] text-base font-bold leading-snug">{d.label}</span>
                    {d.sublabel && (
                      <span className="text-[#616161] text-sm leading-snug">{d.sublabel}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </FadeIn>
    </section>
  );
}
