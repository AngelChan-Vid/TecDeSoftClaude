const imgWorkspacePremium = "https://www.figma.com/api/mcp/asset/2399f0ac-94c2-4273-a849-551c539cd257";
const imgRobot2 = "https://www.figma.com/api/mcp/asset/adb350c0-5322-4552-b664-33e6e7eb0dc2";
const imgGTranslate = "https://www.figma.com/api/mcp/asset/b0fb7041-5131-4739-98c9-fa9ae7fdc745";
const imgDomain = "https://www.figma.com/api/mcp/asset/88e0920e-f8a8-4e5e-9e09-1d59620d684d";

const cards = [
  {
    icon: imgWorkspacePremium,
    iconAlt: "Triple titulación",
    title: "Triple titulación",
    description:
      "Obtén tres certificaciones reconocidas internacionalmente que potencian tu perfil profesional y te abren puertas en el mercado global.",
    wide: true,
  },
  {
    icon: imgRobot2,
    iconAlt: "IA Transversal",
    title: "IA Transversal",
    description:
      "Inteligencia artificial integrada en todas las materias. Aprende a usar herramientas de IA como motor de productividad desde el primer día.",
    wide: false,
  },
  {
    icon: imgGTranslate,
    iconAlt: "Tech English",
    title: "Tech English",
    description:
      "Domina el inglés técnico que necesitas para trabajar en equipos internacionales y acceder a documentación y recursos globales.",
    wide: false,
  },
  {
    icon: imgDomain,
    iconAlt: "Habilidades de negocio",
    title: "Habilidades de negocio",
    description:
      "Complementa tu formación técnica con competencias de gestión, liderazgo y emprendimiento para destacar en cualquier entorno.",
    wide: true,
  },
];

export default function WhyUs() {
  return (
    <section id="oferta" className="py-20 px-6">
      <div className="max-w-[1320px] mx-auto flex flex-col gap-10 items-center">
        {/* Title block */}
        <div className="flex flex-col gap-5 items-center text-center max-w-[874px]">
          <span className="inline-flex bg-[#ffc000] text-[#212121] text-base px-4 py-2 rounded-full">
            Tu carrera diseñada para el futuro
          </span>
          <h2 className="text-[clamp(40px,5vw,64px)] font-black leading-[1.1] text-[#00aeea]">
            ¿Por qué elegirnos?
          </h2>
          <p className="text-xl text-[#212121] max-w-[650px] leading-relaxed">
            Nuestro modelo educativo combina lo mejor de la tecnología, los idiomas y los
            negocios en un programa único.
          </p>
        </div>

        {/* 2x2 grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 w-full">
          {cards.map((card) => (
            <div
              key={card.title}
              className="flex flex-col gap-4 justify-end p-6 rounded-[20px] bg-[#f5f5f5] shadow-[10px_10px_30px_0px_rgba(189,189,189,0.4),-10px_-10px_30px_0px_#f5f5f5]"
            >
              <img src={card.icon} alt={card.iconAlt} className="w-16 h-16 object-contain" />
              <h3 className="text-xl font-black text-[#00aeea] leading-tight">{card.title}</h3>
              <p className="text-base text-[#212121] leading-7">{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
