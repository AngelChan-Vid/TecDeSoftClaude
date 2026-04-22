import FadeIn from "@/components/ui/FadeIn";

export default function CTADesarrollo() {
  return (
    <section className="min-h-screen px-6 flex flex-col items-center justify-center">
      <FadeIn>
        <div className="max-w-[1215px] w-full text-center flex flex-col gap-6 items-center">
          <p className="text-[clamp(32px,5vw,64px)] font-black leading-[1.1] text-[#01072a]">
            Haz que tu perfil destaque desde ahora
          </p>
          <p className="text-[clamp(28px,4.5vw,64px)] font-black leading-[1.1] text-[#00aeea]">
            Triple titulación, formación bilingüe y experiencia real en una sola trayectoria
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 mt-2">
            <a
              href="#contacto"
              className="flex items-center justify-center bg-[#00aeea] text-white rounded-full px-6 h-12 text-base font-semibold hover:bg-[#009fd4] transition-colors whitespace-nowrap"
            >
              Quiero inscribirme
            </a>
            <a
              href="#contacto"
              className="flex items-center justify-center border-2 border-[#033568] text-[#033568] bg-transparent rounded-full px-6 h-12 text-base font-semibold hover:bg-[#033568]/5 transition-colors whitespace-nowrap"
            >
              Hablar con un asesor
            </a>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
