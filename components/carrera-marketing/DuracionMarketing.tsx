import { Sparkle } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";

export default function DuracionMarketing() {
  return (
    <section className="py-[100px] px-6 flex flex-col justify-center">
      <FadeIn>
        <div className="max-w-[1320px] mx-auto grid lg:grid-cols-2 gap-12 items-center">

          {/* Left — copy */}
          <div className="flex flex-col gap-5">
            <h2 className="text-2xl font-black text-[#01072a]">
              Duración: <span>4 años y 4 meses</span>
            </h2>
            <p className="text-[17px] text-[#212121] leading-relaxed text-justify">
              Conviértete en un{" "}
              <span className="text-[#00aeea] font-bold">
                profesional bilingüe, especializado, certificado y bien pagado en sólo 2 años,
              </span>{" "}
              a través de nuestro modelo educativo innovador y disruptivo, único en México que
              proporciona una formación integral, tanto profesional como humana, que atiende las
              competencias que requieren los profesionales de Tecnología, Innovación y Negocios
              Digitales en el mundo real, altamente cambiante, global y competitivo.
            </p>
          </div>

          {/* Right — visual card */}
          <div
            className="relative rounded-[32px] overflow-hidden min-h-[340px] flex items-end"
            style={{ background: "radial-gradient(circle at 70% 60%, #033568 0%, #01072a 75%)" }}
          >
            {/* Decorative sparkles */}
            <Sparkle className="absolute top-8 right-10 w-5 h-5 text-[#00aeea] fill-[#00aeea]" />
            <Sparkle className="absolute bottom-24 right-8 w-3 h-3 text-[#00aeea] fill-[#00aeea]" />
            <Sparkle className="absolute top-1/2 left-6 w-4 h-4 text-white/60 fill-white/60" />

            {/* Heading */}
            <div className="relative z-10 p-8 lg:p-10 flex flex-col gap-1 max-w-[280px]">
              <h3 className="text-[clamp(22px,2.4vw,28px)] font-black leading-[1.15]">
                <span className="text-white">Sé uno de los </span>
                <span className="text-[#ffc000]">profesionales mejor preparados</span>{" "}
                <span className="text-white">de la industria</span>
              </h3>
              <span className="mt-3 text-white/80 text-sm font-semibold">#SoyTecDeSoftware</span>
            </div>

            {/* Photo placeholder */}
            <div className="absolute right-0 bottom-0 w-[55%] h-[85%] flex items-center justify-center">
              <span className="text-white/20 text-sm">imagen</span>
            </div>

            {/* Isotype mark — bottom-left */}
            <div className="absolute bottom-6 left-8 z-10 flex">
              <span className="w-3.5 h-3.5 rounded-[4px] border-2 border-white" />
              <span className="w-3.5 h-3.5 rounded-[4px] bg-[#00aeea] -ml-1.5 mt-1.5" />
            </div>
          </div>

        </div>
      </FadeIn>
    </section>
  );
}
