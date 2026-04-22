const cards = [
  { img: "/el-tecnologico/1-problem.png", label: "Egresados sin experiencia profesional" },
  { img: "/el-tecnologico/2-problem.png", label: "Programas desactualizados" },
  { img: "/el-tecnologico/3-problem.png", label: "Desconexión con la industria" },
  { img: "/el-tecnologico/4-problem.png", label: "Falta de habilidades prácticas y de negocio" },
];

import FadeIn from "@/components/ui/FadeIn";

export default function ProblemaTec() {
  return (
    <section className="py-20 lg:min-h-screen px-4 sm:px-6 flex flex-col justify-center">
      <FadeIn>
      <div className="max-w-[1320px] mx-auto flex flex-col items-center gap-12">

        {/* Title */}
        <div className="flex flex-col gap-4 items-center text-center max-w-[900px]">
          <h2 className="text-[clamp(36px,5vw,64px)] font-black leading-[1.05] text-[#00aeea]">
            Hoy, estudiar una carrera en tecnología no garantiza estar listo para trabajar
          </h2>
          <p className="text-lg text-[#212121]">
            Estos son los principales problemas a los que se enfrentan los estudiantes
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 w-full">
          {cards.map((c) => (
            <div
              key={c.label}
              className="flex flex-col items-center rounded-[20px] overflow-hidden"
            >
              <div className="w-full flex justify-center pt-6 pb-2 px-4">
                <img
                  src={c.img}
                  alt={c.label}
                  className="h-[160px] w-auto object-contain"
                />
              </div>
              <div className="px-5 pb-6 pt-2 text-center">
                <p className="text-[18px] font-black text-[#00aeea] leading-tight">
                  {c.label}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
      </FadeIn>
    </section>
  );
}
