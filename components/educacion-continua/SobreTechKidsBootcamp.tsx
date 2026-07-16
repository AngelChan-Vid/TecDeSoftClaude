import FadeIn from "@/components/ui/FadeIn";

export default function SobreTechKidsBootcamp() {
  return (
    <section className="py-[100px] px-4 sm:px-6 flex flex-col justify-center">
      <FadeIn>
      <div className="max-w-[1320px] mx-auto flex flex-col md:flex-row items-center gap-10 lg:gap-16">

        {/* Text — left */}
        <div className="flex flex-col gap-5 w-full md:w-[47%] shrink-0">
          <h2 className="text-[clamp(40px,5vw,64px)] font-black leading-[1.05] text-[#00aeea]">
            Un verano para crear tecnología, no sólo consumirla.
          </h2>
          <div className="flex flex-col gap-4 text-[#212121] text-lg leading-relaxed">
            <p>
              Tech Kids Bootcamp es una experiencia diseñada para que niñas y niños de cuarto
              de primaria a primero de secundaria aprendan tecnología de forma práctica, visual
              y divertida.
            </p>
            <p>
              Durante tres semanas, los participantes crearán historias interactivas y
              videojuegos con Scratch, darán sus primeros pasos en Python y aplicarán la
              lógica de programación para controlar robots educativos de{" "}
              <a
                href="https://www.neticaweb.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#00aeea] font-semibold hover:underline"
              >
                Nética
              </a>
              .
            </p>
          </div>
          <a
            href="#registro"
            className="self-start flex items-center justify-center bg-[#00aeea] text-white rounded-full px-6 h-12 text-base font-semibold hover:bg-[#009fd4] transition-colors whitespace-nowrap"
          >
            ¡Aparta tu lugar con $500 MXN!
          </a>
        </div>

        {/* Image — right */}
        <div className="w-full md:flex-1 rounded-[32px] sm:rounded-[48px] overflow-hidden aspect-[4/3]">
          <img
            src="/educacion-continua/courses/2026/tech-kids-bootcamp/summer-tech-kids-bootcamp.webp"
            alt="Tech Kids Bootcamp — Tecnológico de Software"
            className="w-full h-full object-cover object-center"
          />
        </div>

      </div>
      </FadeIn>
    </section>
  );
}
