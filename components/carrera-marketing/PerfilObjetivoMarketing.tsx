import { IdCard, Target, Briefcase } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";

const cards = [
  {
    icon: IdCard,
    title: "Perfil de ingreso",
    type: "list" as const,
    items: [
      "Conocimientos de comunicación, lectura y redacción, operaciones matemáticas básicas, ciencias básicas e inglés.",
      "Habilidades para el uso de las TIC en diversos contextos, aprendizaje autónomo, formulación de proyectos académicos, comprensión lectora, razonamiento lógico matemático y gestión de información.",
      "Actitudes de responsabilidad, emprendimiento, pensamiento crítico y reflexivo, iniciativa y respeto.",
    ],
  },
  {
    icon: Target,
    title: "Objetivo de la carrera",
    type: "paragraph" as const,
    text: "Formar profesionales en la administración, dirección y gobernanza de proyectos de innovación tecnológica, apegados a los estándares globales de mejores prácticas, procesos y metodologías de la gestión de proyectos, para garantizar la eficiencia de la operación, el control de calidad, la minimización de riesgos, así como el aumento de la tasa de éxito empresarial y la toma de decisiones acertadas; bajo una actitud ética, líder, innovadora y de alto desempeño ante el contexto nacional e internacional.",
  },
  {
    icon: Briefcase,
    title: "Puestos de trabajo",
    type: "list" as const,
    items: [
      "Community manager o social media manager (gestor de comunidades/gestor de redes)",
      "Director de contenido (Copywriter)",
      "Director de mercadotecnia digital",
      "Director de proyectos creativos o de contenidos",
      "Director de planeación estratégica digital Gestor de entornos de social media",
      "Líder de proyectos de publicidad y mercadotecnia",
      "Gerente de marketing",
    ],
  },
];

export default function PerfilObjetivoMarketing() {
  return (
    <section className="py-[100px] px-6 flex flex-col justify-center">
      <FadeIn>
        <div className="max-w-[1320px] mx-auto flex flex-col gap-12">
          <h2 className="text-[clamp(24px,3vw,36px)] font-black leading-tight text-center max-w-[900px] mx-auto">
            <span className="text-[#01072a]">Lidera el futuro digital con la </span>
            <span className="text-[#00aeea]">Carrera de Marketing Digital, Comunicación y Diseño</span>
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

                    {card.type === "paragraph" ? (
                      <p className="text-[15px] text-[#212121] leading-relaxed">{card.text}</p>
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
