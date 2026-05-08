import FadeIn from "@/components/ui/FadeIn";

export default function BecasCTAAdmisiones() {
  return (
    <section className="py-[100px] px-6">
      <FadeIn>
        <div className="max-w-[1320px] mx-auto">
          <div
            className="relative rounded-[40px] overflow-hidden flex flex-col md:flex-row items-center gap-8 p-10 md:p-16"
            style={{ background: "linear-gradient(135deg, #01072a 0%, #033568 50%, #01072a 100%)" }}
          >
            {/* Left — text + CTA */}
            <div className="flex flex-col gap-5 z-10 flex-1">
              <span className="inline-flex bg-[#ffc000] text-[#212121] text-base px-4 py-2 rounded-full w-fit">
                Programa de Becas
              </span>
              <h2 className="text-[clamp(28px,4vw,52px)] font-black leading-[1.1] text-white">
                PROGRAMA DE BECAS ACADÉMICAS Y SOCIOECONÓMICAS
              </h2>
              <p className="text-white/80 text-lg leading-relaxed">
                ¡Sé parte de la comunidad del <strong className="text-white">#TecDeSoftware</strong>!
                Aprovecha nuestras becas Académicas y Socioeconómicas y da un gran paso hacia tu
                futuro. ¡Aplica ahora y asegura tu camino hacia el éxito!
              </p>
              <a
                href="/becas"
                className="flex items-center justify-center bg-[#00aeea] text-white font-semibold text-base px-8 h-14 rounded-full hover:bg-[#009fd4] transition-colors w-fit whitespace-nowrap"
              >
                Conoce nuestro programa de becas
              </a>
            </div>

            {/* Right — image placeholder */}
            <div className="z-10 shrink-0 w-full md:w-[340px] lg:w-[420px] self-stretch rounded-[24px] overflow-hidden bg-[#ffffff10] flex items-center justify-center">
              <span className="text-white/20 text-sm">imagen</span>
            </div>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
