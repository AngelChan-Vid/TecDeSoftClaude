import FadeIn from "@/components/ui/FadeIn";
import { EVENT } from "./eventConfig";

const detalles = [
  {
    label: "Fecha",
    value: `${EVENT.dayLabel} ${EVENT.dateLabel}`,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect width="18" height="18" x="3" y="4" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" />
      </svg>
    ),
  },
  {
    label: "Hora",
    value: EVENT.time,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" />
      </svg>
    ),
  },
  {
    label: "Lugar",
    value: EVENT.venue,
    href: EVENT.mapsUrl,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z" /><circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
  {
    label: "Cupo",
    value: "¡Limitado!",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
];

export default function DetallesEventoOpenHouse() {
  return (
    <section className="py-[100px] px-6">
      <FadeIn>
        <div className="max-w-[1320px] mx-auto flex flex-col gap-10 items-center">
          <div className="flex flex-col gap-5 items-center text-center max-w-[874px]">
            <span className="inline-flex bg-[#ffc000] text-[#212121] text-base px-4 py-2 rounded-full">
              ¡Cupo limitado!
            </span>
            <h2 className="text-[clamp(32px,4vw,52px)] font-black leading-[1.1] text-[#01072a]">
              Aprovecha descuentos exclusivos para asistentes
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 w-full">
            {detalles.map((d) => {
              const content = (
                <div className="h-full flex flex-col gap-4 p-6 rounded-[24px] bg-white shadow-[10px_10px_30px_0px_rgba(189,189,189,0.3),-10px_-10px_30px_0px_#f5f5f5]">
                  <span className="w-11 h-11 rounded-full bg-[#00aeea]/10 text-[#00aeea] flex items-center justify-center">
                    {d.icon}
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[#616161] text-xs font-semibold tracking-widest uppercase">{d.label}</span>
                    <span className="text-[#01072a] text-base font-bold leading-snug">{d.value}</span>
                  </div>
                </div>
              );
              return d.href ? (
                <a key={d.label} href={d.href} target="_blank" rel="noopener noreferrer" className="hover:-translate-y-1 transition-transform">
                  {content}
                </a>
              ) : (
                <div key={d.label}>{content}</div>
              );
            })}
          </div>

          <p className="text-[#616161] text-[15px] text-center max-w-[560px]">
            {EVENT.address}
          </p>
        </div>
      </FadeIn>
    </section>
  );
}
