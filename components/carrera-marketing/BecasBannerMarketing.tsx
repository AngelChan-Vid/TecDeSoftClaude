import FadeIn from "@/components/ui/FadeIn";

export default function BecasBannerMarketing() {
  return (
    <section className="pb-[100px] px-6 flex flex-col justify-center">
      <FadeIn>
        <div className="max-w-[1320px] mx-auto relative pr-14 sm:pr-0">
          <div
            className="relative rounded-[28px] overflow-hidden flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pl-8 pr-8 sm:pr-16 py-8 min-h-[150px]"
            style={{ background: "linear-gradient(90deg, #ffc000 0%, #ff9800 100%)" }}
          >
            <div className="flex flex-col gap-1 shrink-0 max-w-[300px]">
              <h3 className="text-[#01072a] font-black text-2xl leading-tight">¡Pregunta por nuestras becas!</h3>
              <p className="text-[#01072a] text-sm font-medium">Regístrate y solicita más información</p>
            </div>

            <div className="hidden md:flex flex-1 justify-center">
              <div className="w-[220px] h-[130px] rounded-2xl bg-white/20 flex items-center justify-center">
                <span className="text-[#01072a]/40 text-sm">imagen</span>
              </div>
            </div>
          </div>

          {/* Seal badge — overlapping the right edge on desktop, tucked at top-right on mobile */}
          <div className="absolute top-4 right-2 sm:top-1/2 sm:-translate-y-1/2 sm:right-0 md:right-6 w-[84px] h-[84px] sm:w-[110px] sm:h-[110px]">
            <span className="absolute inset-0 rounded-2xl bg-[#d0103a] rotate-[15deg]" />
            <span className="absolute inset-0 rounded-2xl bg-[#d0103a] -rotate-[15deg]" />
            <span className="absolute inset-0 flex items-center justify-center text-center px-2">
              <span className="text-white font-black text-[10px] sm:text-xs leading-tight uppercase">
                Inscripciones<br />Abiertas
              </span>
            </span>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
