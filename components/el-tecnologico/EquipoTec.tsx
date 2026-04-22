const adminTeam = [
  { name: "Dr. Eduardo Espadas", role: "Director General", img: "/el-tecnologico/equipo-espadas.webp" },
  { name: "Dr. Paulina Carrillo", role: "Dirección Académica", img: "/el-tecnologico/equipo-carrillo.webp" },
  { name: "Ing. Laura Flores", role: "Dirección Administrativa", img: "/el-tecnologico/equipo-flores.webp" },
  { name: "Lic. Viviana Jiménez", role: "Jefa Depto. Control Escolar", img: "/el-tecnologico/equipo-jimenez.webp" },
];

const docenteTeam = [
  { name: "Dr. Julio Magaña", role: "Probabilidad y Estadística", img: "/el-tecnologico/equipo-magana.webp" },
  { name: "Mtro. Martínez Fernando", role: "Arquitectura de Software", img: "/el-tecnologico/equipo-martinez.webp" },
  { name: "Lic. Didier Gamboa", role: "Bases de Datos", img: "/el-tecnologico/equipo-gamboa.webp" },
  { name: "Mtra. Yuly Denis", role: "Ética Profesional y Tutora", img: "/el-tecnologico/equipo-denis.webp" },
];

import FadeIn from "@/components/ui/FadeIn";

function PersonCard({ name, role, img }: { name: string; role: string; img: string }) {
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <div className="w-[160px] h-[160px] sm:w-[200px] sm:h-[200px] rounded-full overflow-hidden shrink-0">
        <img src={img} alt={name} className="w-full h-full object-cover object-center" />
      </div>
      <div className="flex flex-col gap-1">
        <p className="text-[18px] sm:text-[22px] font-black text-[#01072a] leading-tight">{name}</p>
        <p className="text-[14px] sm:text-[16px] text-[#616161]">{role}</p>
      </div>
    </div>
  );
}

export default function EquipoTec() {
  return (
    <section className="py-20 lg:min-h-screen px-4 sm:px-6 flex flex-col gap-16 justify-center">

      {/* Equipo Administrativo */}
      <FadeIn>
      <div className="max-w-[1320px] mx-auto flex flex-col items-center gap-10">
        <div className="flex flex-col items-center gap-4 text-center">
          <h2 className="text-[clamp(36px,4vw,64px)] font-black text-[#00aeea] leading-tight">
            Profesionales que guían tu futuro
          </h2>
          <span className="inline-flex bg-[#ffc000] text-[#212121] text-base px-4 py-2 rounded-full">
            Equipo administrativo
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 w-full">
          {adminTeam.map((p) => (
            <PersonCard key={p.name} {...p} />
          ))}
        </div>
      </div>
      </FadeIn>

      {/* Equipo Docente */}
      <FadeIn>
      <div className="max-w-[1320px] mx-auto flex flex-col items-center gap-10">
        <span className="inline-flex bg-[#ffc000] text-[#212121] text-base px-4 py-2 rounded-full">
          Equipo docente
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 w-full">
          {docenteTeam.map((p) => (
            <PersonCard key={p.name} {...p} />
          ))}
        </div>
      </div>
      </FadeIn>

    </section>
  );
}
