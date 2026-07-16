import FadeIn from "@/components/ui/FadeIn";
import CountdownOpenHouse from "./CountdownOpenHouse";
import { EVENT } from "./eventConfig";

export default function RegistroOpenHouse() {
  return (
    <section id="registro" className="py-[100px] px-6 scroll-mt-24">
      <FadeIn>
        <div
          className="max-w-[1320px] mx-auto relative rounded-[48px] overflow-hidden flex flex-col lg:flex-row items-stretch bg-[#18295e]"
        >
          {/* Left — heading + countdown */}
          <div className="lg:w-[480px] shrink-0 relative z-10 p-8 lg:p-12 flex flex-col justify-center gap-6">
            <span className="inline-flex bg-[#ffc000] text-[#212121] text-sm font-medium px-4 py-2 rounded-full w-fit">
              ¡Últimos lugares!
            </span>
            <div className="flex flex-col gap-3">
              <h2 className="text-[clamp(28px,3vw,44px)] font-black text-white leading-[1.1]">
                ¡Regístrate<br /><span className="text-[#00aeea]">ahora!</span>
              </h2>
              <p className="text-white/70 text-[15px] leading-relaxed max-w-[360px]">
                Ven a conocer el campus, resuelve tus dudas y accede a becas y descuentos exclusivos
                que solo se revelarán ese día. Cupo limitado.
              </p>
            </div>

            <CountdownOpenHouse />

            <div className="flex flex-col gap-2 pt-2 border-t border-white/10">
              <p className="text-white/80 text-sm">
                {EVENT.dayLabel} {EVENT.dateLabel} · {EVENT.time}
              </p>
              <p className="text-white/60 text-sm">{EVENT.address}</p>
            </div>
          </div>

          {/* Right — Luma embed */}
          <div className="flex-1 flex items-stretch justify-center p-4 lg:p-6">
            <iframe
              src="https://luma.com/embed/event/evt-npQWst6nDJjBDG6/simple"
              frameBorder="0"
              allow="fullscreen; payment"
              aria-hidden="false"
              tabIndex={0}
              className="w-full max-w-[600px] mx-auto h-full min-h-[800px]"
            />
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
