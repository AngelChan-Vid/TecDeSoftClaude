import FadeIn from "@/components/ui/FadeIn";

export default function EnfoqueTec() {
  return (
    <section id="enfoque" className="py-20 lg:min-h-screen px-4 sm:px-6 flex flex-col justify-center">
      <FadeIn>
      <div className="max-w-[1320px] mx-auto flex flex-col md:flex-row items-center gap-10 lg:gap-16">

        {/* Text — left */}
        <div className="flex flex-col gap-5 w-full md:w-[47%] shrink-0">
          <h2 className="text-[clamp(40px,5vw,64px)] font-black leading-[1.05] text-[#00aeea]">
            ¿Quiénes somos?
          </h2>
          <div className="flex flex-col gap-4 text-[#212121] text-lg leading-relaxed">
            <p>
              Somos una institución privada de educación superior especializada en innovación,
              tecnología y negocios digitales que forma profesionales altamente especializados
              y alineados a las necesidades reales de la industria.
            </p>
            <p>
              Integramos formación académica, experiencia profesional y desarrollo de habilidades
              clave con un Modelo Educativo único en su tipo para que nuestros estudiantes puedan
              integrarse al mundo laboral desde etapas tempranas.
            </p>
          </div>
        </div>

        {/* Image — right */}
        <div className="w-full md:flex-1 rounded-[32px] sm:rounded-[48px] overflow-hidden aspect-[4/3]">
          <img
            src="/el-tecnologico/quienes-somos.webp"
            alt="Comunidad Tecnológico de Software"
            className="w-full h-full object-cover object-center"
          />
        </div>

      </div>
      </FadeIn>
    </section>
  );
}
