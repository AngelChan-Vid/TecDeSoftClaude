const costos = [
  { label: "Por semana", price: "$1,500 MXN" },
  { label: "2 semanas", price: "$2,800 MXN" },
  { label: "3 semanas (campamento completo)", price: "$3,900 MXN" },
];

import FadeIn from "@/components/ui/FadeIn";

export default function CostosTechKidsBootcamp() {
  return (
    <section className="py-[100px] px-4 sm:px-6 flex flex-col justify-center">
      <FadeIn>
      <div
        className="max-w-[1320px] mx-auto rounded-[32px] sm:rounded-[48px] p-8 sm:p-10 flex flex-col md:flex-row items-center gap-10 lg:gap-16"
        style={{
          background:
            "linear-gradient(180deg, rgba(0,174,234,0.3) 23%, rgba(1,7,42,0.3) 99%), #01072a",
        }}
      >
        {/* Text — left */}
        <div className="flex flex-col gap-6 w-full md:w-[47%] shrink-0">
          <h2 className="text-[clamp(32px,4vw,48px)] font-black leading-[1.1] text-white">
            No se requiere experiencia previa en programación o robótica
          </h2>

          <div className="flex flex-col gap-3">
            {costos.map((c) => (
              <div
                key={c.label}
                className="flex items-center justify-between gap-4 bg-white/10 rounded-2xl px-5 py-4"
              >
                <span className="text-white text-base sm:text-lg leading-snug">{c.label}</span>
                <span className="text-[#ffc000] font-black text-lg sm:text-xl whitespace-nowrap">{c.price}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Image — right */}
        <div className="w-full md:flex-1 rounded-[24px] overflow-hidden aspect-[4/3]">
          <img
            src="/educacion-continua/courses/2026/tech-kids-bootcamp/costos-summer-tech.webp"
            alt="Costos Tech Kids Bootcamp"
            className="w-full h-full object-cover object-center"
          />
        </div>
      </div>
      </FadeIn>
    </section>
  );
}
