import FadeIn from "@/components/ui/FadeIn";
import { EVENT } from "./eventConfig";

const detalles = [
  {
    label: `${EVENT.dayLabel} ${EVENT.dateLabel}`,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect width="18" height="18" x="3" y="4" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" />
      </svg>
    ),
  },
  {
    label: EVENT.time,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" />
      </svg>
    ),
  },
  {
    label: EVENT.venue,
    sublabel: EVENT.address,
    href: EVENT.mapsUrl,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z" /><circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
];

export default function DetallesEventoOpenHouse() {
  return (
    <section className="py-[100px] px-6">
      <FadeIn>
        <div className="max-w-[1320px] mx-auto flex flex-col lg:flex-row items-stretch gap-10">

          {/* Left — image */}
          <div className="lg:w-[55%] rounded-[32px] overflow-hidden min-h-[320px] lg:min-h-[420px] bg-[#01072a]">
            <img
              src="/landings/open-house-base/data-open-house.webp"
              alt="Open House Tecnológico de Software"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right — event details */}
          <div className="flex flex-col gap-6 lg:w-[480px] shrink-0 justify-center">
            <div className="flex flex-col gap-3">
              <span className="inline-flex self-start bg-[#ffc000] text-[#212121] text-sm font-semibold px-4 py-2 rounded-full">
                ¡Cupo limitado!
              </span>
              <h2 className="text-[clamp(28px,3.5vw,44px)] font-black leading-[1.1] text-[#01072a]">
                Aprovecha descuentos exclusivos para asistentes
              </h2>
            </div>

            <div className="flex flex-col gap-3">
              {detalles.map((d, i) => {
                const content = (
                  <div className="flex items-center gap-4 p-4 rounded-2xl bg-white border-l-4 border-[#00aeea] shadow-[0_4px_20px_rgba(189,189,189,0.25)]">
                    <span className="shrink-0 w-11 h-11 rounded-full bg-[#00aeea]/10 text-[#00aeea] flex items-center justify-center">
                      {d.icon}
                    </span>
                    <div className="flex flex-col gap-0.5">
                      <span className="text-[#01072a] text-base font-bold leading-snug">{d.label}</span>
                      {d.sublabel && (
                        <span className="text-[#616161] text-sm leading-snug">{d.sublabel}</span>
                      )}
                    </div>
                  </div>
                );
                return d.href ? (
                  <a key={i} href={d.href} target="_blank" rel="noopener noreferrer" className="hover:-translate-y-0.5 transition-transform">
                    {content}
                  </a>
                ) : (
                  <div key={i}>{content}</div>
                );
              })}
            </div>
          </div>

        </div>
      </FadeIn>
    </section>
  );
}
