const cards = [
  {
    img: "/el-tecnologico/solucion 3.png",
    title: "Modelo dual",
    body: "Aprendes mientras participas en proyectos reales con empresas.",
  },
  {
    img: "/el-tecnologico/solucion 2.png",
    title: "Formación integral",
    body: "Tecnología + negocios digitales + habilidades profesionales.",
  },
  {
    img: "/el-tecnologico/solucion 1.png",
    title: "Enfoque global",
    body: "Programas bilingües alineados a la industria internacional.",
  },
];

import FadeIn from "@/components/ui/FadeIn";

export default function SolucionTec() {
  return (
    <section className="py-20 lg:min-h-screen px-4 sm:px-6 flex flex-col justify-center">
      <FadeIn>
      <div
        className="max-w-[1320px] mx-auto rounded-[32px] sm:rounded-[48px] p-8 sm:p-10 flex flex-col gap-8"
        style={{
          background:
            "linear-gradient(180deg, rgba(0,174,234,0.3) 23%, rgba(1,7,42,0.3) 99%), #01072a",
        }}
      >
        {/* Title */}
        <h2 className="text-[clamp(36px,5vw,64px)] font-black text-white text-center leading-tight">
          Nuestra solución
        </h2>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {cards.map((c) => (
            <div key={c.title} className="bg-[#f5f5f5] rounded-[20px] overflow-hidden flex flex-col">
              <div className="w-full h-[220px] sm:h-[250px] overflow-hidden shrink-0">
                <img
                  src={c.img}
                  alt={c.title}
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="flex flex-col gap-3 p-5">
                <p className="text-[20px] font-black text-[#00aeea] leading-tight">{c.title}</p>
                <p className="text-[18px] text-[#212121] leading-relaxed">{c.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      </FadeIn>
    </section>
  );
}
