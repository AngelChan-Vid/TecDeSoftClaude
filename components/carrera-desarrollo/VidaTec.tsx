import FadeIn from "@/components/ui/FadeIn";

const features = [
  {
    title: "Modelo Dual",
    description: "Combinas estudio con experiencia profesional real",
  },
  {
    title: "Bilingüe",
    description: "Inglés técnico integrado en tu formación",
  },
  {
    title: "Aliados empresariales",
    description: "Cisco, AWS, Accenture, Deloitte y más...",
  },
];

export default function VidaTec() {
  return (
    <section className="py-20 lg:min-h-screen px-4 sm:px-6 flex flex-col justify-center">
      <FadeIn>
        <div className="max-w-[1320px] mx-auto flex flex-col md:flex-row items-center gap-10 lg:gap-16">

          {/* Image — left, stretches to match text height */}
          <div className="w-full md:flex-1 self-stretch rounded-[32px] sm:rounded-[48px] overflow-hidden min-h-[300px]">
            <img
              src="/carrera-desarrollo/vida-tec.png"
              alt="Comunidad Tec de Software"
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Text — right */}
          <div className="flex flex-col gap-5 w-full md:w-[47%] shrink-0">
            <span className="inline-flex self-start bg-[#ffc000] text-[#212121] text-base px-4 py-2 rounded-full">
              Comunidad y modelo
            </span>
            <h2 className="text-[clamp(36px,4.5vw,64px)] font-black leading-[1.1] text-[#00aeea]">
              Vida en el Tec de Software
            </h2>
            <p className="text-[20px] text-[#212121] leading-relaxed">
              Aquí no solo estudias una carrera: te integras a una comunidad enfocada en tecnología, innovación y crecimiento profesional. Aprendes en un entorno bilingüe, con modelo dual y cercanía con empresas aliadas, para que tu formación no se quede en la teoría. Empiezas a construir el perfil profesional que hoy sí necesita la industria.
            </p>

            <div className="flex flex-col gap-5 mt-2">
              {features.map((f) => (
                <div key={f.title} className="flex items-start gap-4">
                  <div className="shrink-0 w-10 h-10 flex items-center justify-center">
                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M8 20L16 28L32 12" stroke="#00aeea" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div className="flex flex-col gap-1">
                    <p className="text-[24px] font-bold text-[#00aeea] leading-[1.2]">{f.title}</p>
                    <p className="text-[20px] text-[#212121] leading-relaxed">{f.description}</p>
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
