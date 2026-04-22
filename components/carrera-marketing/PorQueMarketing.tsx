import FadeIn from "@/components/ui/FadeIn";

const cards = [
  {
    image: "/carrera-marketing/estudias-image.png",
    title: "Aprendes haciendo, no solo viendo teoría",
    description:
      "Desde el inicio trabajas en proyectos reales de marketing, contenido y campañas digitales.",
  },
  {
    image: "/carrera-marketing/triple-titulacion-image.png",
    title: "Combinas creatividad + negocio + tecnología",
    description:
      "No solo diseñas: entiendes cómo vender, posicionar marcas y generar resultados.",
  },
  {
    image: "/carrera-marketing/mercado-actual-image.png",
    title: "Sales con una ruta profesional clara",
    description:
      "Te preparas para roles concretos dentro del marketing digital, con experiencia desde tu formación.",
  },
];

export default function PorQueMarketing() {
  return (
    <section className="py-20 lg:min-h-screen px-6 flex flex-col justify-center">
      <FadeIn>
        <div className="max-w-[1320px] mx-auto flex flex-col gap-10">
          <div className="flex flex-col gap-5 items-center text-center">
            <span className="inline-flex bg-[#ffc000] text-[#212121] text-base px-4 py-2 rounded-full">
              Tu carrera diseñada para el futuro
            </span>
            <h2 className="text-[clamp(40px,5vw,64px)] font-black leading-[1.1] text-[#00aeea]">
              ¿Por qué esta carrera?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {cards.map((card) => (
              <div
                key={card.title}
                className="flex flex-col rounded-[20px] overflow-hidden bg-[#f5f5f5] shadow-[10px_10px_30px_0px_rgba(189,189,189,0.4),-10px_-10px_30px_0px_#f5f5f5]"
              >
                <div className="h-[250px] w-full overflow-hidden">
                  <img src={card.image} alt={card.title} className="w-full h-full object-cover" />
                </div>
                <div className="flex flex-col gap-[18px] p-5">
                  <h3 className="text-[20px] font-black text-[#00aeea] leading-tight">{card.title}</h3>
                  <p className="text-[18px] text-[#212121] leading-relaxed">{card.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
