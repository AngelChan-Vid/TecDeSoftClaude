import { IdCard, Target, Briefcase } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";

const cards = [
  {
    icon: IdCard,
    title: "Perfil de Ingreso",
    subheading: "Esta carrera es para ti si:",
    type: "list" as const,
    items: [
      "Te gustaría crear tecnología para el mundo de los negocios.",
      "Te apasiona la tecnología.",
      "Tienes interés en el desarrollo de software, la inteligencia artificial y la innovación.",
      "Te gusta manipular objetos tecnológicos, saber cómo funcionan las cosas, analizar datos y desarrollar proyectos.",
      "Te gustaría dominar herramientas tecnológicas que cambien la vida de las personas y que tengan un impacto positivo en la sociedad.",
    ],
  },
  {
    icon: Target,
    title: "Objetivo de la carrera",
    subheading: "¿Cuál es la finalidad del plan de estudios?",
    type: "paragraph" as const,
    paragraphs: [
      "Aquí aprenderás a desarrollar software de alta calidad gestionando procesos, modelos, herramientas y estándares de seguridad.",
      "Además, dominarás las tecnologías del futuro, como el análisis de datos, la inteligencia artificial, tecnologías en la nube y la ciberseguridad, las cuales te permitirán generar soluciones tecnológicas que mejoren el entorno en el que vivimos y siempre con una actitud ética, responsable, líder y de alto desempeño.",
    ],
  },
  {
    icon: Briefcase,
    title: "Puestos de trabajo",
    subheading: "Podrás trabajar como:",
    type: "list" as const,
    items: [
      "Desarrollador de Aplicaciones",
      "Desarrollador Web",
      "Desarrollador Jr back-end, front-end o full stack",
      "Programador Full-Stack, Front End, o Back end",
      "Business Analyst",
      "Ingeniero DevOps",
      "Desarrollador de Software en la Nube",
      "Arquitecto de Desarrollo de Software",
    ],
  },
];

export default function PerfilObjetivo() {
  return (
    <section className="py-[100px] px-6 flex flex-col justify-center">
      <FadeIn>
        <div className="max-w-[1320px] mx-auto flex flex-col gap-12">
          <h2 className="text-[clamp(24px,3vw,36px)] font-black leading-tight text-center max-w-[900px] mx-auto">
            <span className="text-[#01072a]">Lidera el futuro digital con la </span>
            <span className="text-[#00aeea]">Carrera de Desarrollo de Software y Negocios Digitales</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {cards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="flex flex-col rounded-[20px] overflow-hidden bg-white shadow-[10px_10px_30px_0px_rgba(189,189,189,0.3),-10px_-10px_30px_0px_#f5f5f5]"
                >
                  <div
                    className="h-[100px] flex items-center justify-center"
                    style={{ background: "linear-gradient(135deg, #01072a 0%, #00aeea 100%)" }}
                  >
                    <span className="w-16 h-16 rounded-full bg-white flex items-center justify-center">
                      <Icon className="w-7 h-7 text-[#00aeea]" strokeWidth={1.75} />
                    </span>
                  </div>

                  <div className="flex flex-col gap-4 p-6">
                    <h3 className="text-[#01072a] font-black text-lg text-center">{card.title}</h3>
                    <p className="text-[#00aeea] font-bold text-[15px]">{card.subheading}</p>

                    {card.type === "paragraph" ? (
                      <div className="flex flex-col gap-3">
                        {card.paragraphs.map((p, i) => (
                          <p key={i} className="text-[15px] text-[#212121] leading-relaxed">{p}</p>
                        ))}
                      </div>
                    ) : (
                      <ul className="flex flex-col gap-3">
                        {card.items.map((item, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#00aeea] shrink-0 mt-2" />
                            <span className="text-[15px] text-[#212121] leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
