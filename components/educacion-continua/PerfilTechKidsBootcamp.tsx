const basePath = "/educacion-continua/courses/2026/tech-kids-bootcamp";

const cards = [
  {
    img: `${basePath}/summer-tech-card-1.webp`,
    title: "Niñas y niños curiosos por la tecnología",
    body: "Estudiantes que disfrutan explorar, imaginar, construir, jugar y descubrir cómo funcionan las cosas.",
  },
  {
    img: `${basePath}/summer-tech-card-2.webp`,
    title: "Pequeños creadores digitales",
    body: "Participantes interesados en videojuegos, animaciones, historias interactivas, personajes y proyectos visuales.",
  },
  {
    img: `${basePath}/summer-tech-card-3.webp`,
    title: "Futuros programadores",
    body: "Niñas, niños y preadolescentes que quieren aprender a programar desde cero mediante actividades prácticas y fáciles de entender.",
  },
  {
    img: `${basePath}/summer-tech-card-4.webp`,
    title: "Fans de los robots y los retos",
    body: "Estudiantes que disfrutan resolver misiones, trabajar en equipo y ver cómo sus instrucciones hacen que un robot se mueva en el mundo real.",
  },
];

import FadeIn from "@/components/ui/FadeIn";

export default function PerfilTechKidsBootcamp() {
  return (
    <section className="py-[100px] px-4 sm:px-6 flex flex-col justify-center">
      <FadeIn>
      <div className="max-w-[1320px] mx-auto flex flex-col gap-8">
        {/* Title */}
        <h2 className="text-[clamp(36px,5vw,64px)] font-black text-[#00aeea] text-center leading-tight">
          Este curso es ideal para:
        </h2>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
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
