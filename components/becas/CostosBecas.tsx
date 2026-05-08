import FadeIn from "@/components/ui/FadeIn";

export default function CostosBecas() {
  return (
    <section id="costos" className="py-[100px] px-6">
      <FadeIn>
        <div className="max-w-[1320px] mx-auto flex flex-col gap-12">

          <div className="flex flex-col gap-4">
            <span className="inline-flex self-start bg-[#ffc000] text-[#212121] text-sm font-semibold px-4 py-1.5 rounded-full">
              Costos 2025
            </span>
            <h2 className="text-[clamp(32px,4vw,52px)] font-black leading-[1.1] text-[#01072a]">
              Carreras con{" "}
              <span className="text-[#00aeea]">Triple Titulación</span>
            </h2>
            <p className="text-lg text-[#424242] leading-relaxed max-w-[640px]">
              Invierte en tu futuro con una de las propuestas educativas más innovadoras del sureste de México.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* Colegiatura Presencial */}
            <div className="flex flex-col gap-4 bg-white rounded-[32px] p-8">
              <div className="flex flex-col gap-1">
                <span className="text-[#00aeea] text-xs font-bold tracking-widest uppercase">Colegiatura</span>
                <h3 className="text-xl font-black text-[#01072a]">Modalidad Presencial</h3>
              </div>
              <div className="mt-auto">
                <span className="text-[clamp(32px,3vw,44px)] font-black text-[#01072a] leading-none">$5,850</span>
                <span className="text-[#616161] text-sm ml-2">MXN / mes</span>
                <p className="text-[#9e9e9e] text-xs mt-2">Pago mensual (12 mensualidades)</p>
              </div>
            </div>

            {/* Colegiatura Virtual */}
            <div className="flex flex-col gap-4 bg-white rounded-[32px] p-8">
              <div className="flex flex-col gap-1">
                <span className="text-[#ffc000] text-xs font-bold tracking-widest uppercase">Colegiatura</span>
                <h3 className="text-xl font-black text-[#01072a]">Modalidad Virtual</h3>
              </div>
              <div className="mt-auto">
                <span className="text-[clamp(32px,3vw,44px)] font-black text-[#01072a] leading-none">$4,680</span>
                <span className="text-[#616161] text-sm ml-2">MXN / mes</span>
                <p className="text-[#9e9e9e] text-xs mt-2">Pago mensual (12 mensualidades)</p>
              </div>
            </div>

            {/* Otros pagos */}
            <div className="flex flex-col gap-5 bg-[#01072a] rounded-[32px] p-8">
              <div className="flex flex-col gap-1">
                <span className="text-[#00aeea] text-xs font-bold tracking-widest uppercase">Pagos anuales</span>
                <h3 className="text-xl font-black text-white">Inscripción y Seguro</h3>
              </div>
              <div className="flex flex-col gap-4 mt-auto">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="text-white/70 text-sm">Inscripción</span>
                  <span className="text-white font-black text-lg">$6,850 <span className="text-white/50 text-xs font-normal">MXN</span></span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/70 text-sm">Seguro estudiantil</span>
                  <span className="text-white font-black text-lg">$700 <span className="text-white/50 text-xs font-normal">MXN</span></span>
                </div>
                <p className="text-white/40 text-xs mt-1">Ambos pagos son anuales.</p>
              </div>
            </div>

          </div>

        </div>
      </FadeIn>
    </section>
  );
}
