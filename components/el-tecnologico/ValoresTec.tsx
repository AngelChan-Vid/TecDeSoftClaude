import { ArrowLeft, ArrowRight } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";

export default function ValoresTec() {
  return (
    <section className="px-4 sm:px-6 py-6">
      <FadeIn>
      <div
        className="max-w-[1320px] mx-auto rounded-[32px] sm:rounded-[48px] relative overflow-hidden"
        style={{
          background:
            "linear-gradient(180.54deg, rgba(0,174,234,0.25) 0%, rgba(1,7,42,1) 60%), #01072a",
        }}
      >
        <div className="flex flex-col items-center gap-6 px-6 sm:px-16 lg:px-24 py-16 sm:py-20 text-center">
          <h2 className="text-[clamp(32px,4.5vw,64px)] font-black leading-[1.1] text-white max-w-[874px]">
            Excelencia, inclusión y la sostenibilidad
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-white/80 leading-relaxed max-w-[874px]">
            No solo compitas, domina el mercado global. Te damos las herramientas para que
            dejes de soñar con el éxito y empieces a construirlo en un entorno diseñado
            para maximizar tu potencial.
          </p>

          {/* Navigation arrows — decorative */}
          <div className="flex items-center gap-4 mt-4">
            <button
              aria-label="Anterior"
              className="flex items-center justify-center w-12 h-12 rounded-full bg-[#00aeea] text-white hover:bg-[#0099d0] transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              aria-label="Siguiente"
              className="flex items-center justify-center w-12 h-12 rounded-full bg-[#00aeea] text-white hover:bg-[#0099d0] transition-colors"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
      </FadeIn>
    </section>
  );
}
