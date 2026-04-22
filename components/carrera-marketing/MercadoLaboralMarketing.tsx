import FadeIn from "@/components/ui/FadeIn";

const puestos = [
  { label: "Especialista en marketing digital", color: "#00aeea" },
  { label: "Social media manager", color: "#033568" },
  { label: "Content creator", color: "#01072a" },
  { label: "Trafficker digital (Ads)", color: "#00aeea" },
  { label: "Diseñador digital", color: "#033568" },
  { label: "Estratega de marketing", color: "#01072a" },
  { label: "Brand manager", color: "#00aeea" },
  { label: "Consultor en marketing digital", color: "#033568" },
];

const sectores = [
  { label: "Agencias de marketing", color: "#00aeea" },
  { label: "Empresas digitales", color: "#033568" },
  { label: "Startups", color: "#01072a" },
  { label: "Equipos de marketing internos", color: "#00aeea" },
  { label: "Proyectos propios o emprendimientos", color: "#033568" },
];

function TagCloud({ items }: { items: { label: string; color: string }[] }) {
  return (
    <div className="flex flex-wrap gap-[10px]">
      {items.map((item) => (
        <span
          key={item.label}
          className="text-white text-lg px-[18px] py-[10px] rounded-full"
          style={{ backgroundColor: item.color }}
        >
          {item.label}
        </span>
      ))}
    </div>
  );
}

export default function MercadoLaboralMarketing() {
  return (
    <section className="py-20 lg:min-h-screen px-6 flex flex-col justify-center">
      <FadeIn>
        <div className="max-w-[1320px] mx-auto flex flex-col gap-10">
          <h2 className="text-[clamp(40px,5vw,64px)] font-black leading-[1.1] text-[#00aeea] text-center">
            ¿En qué puedes trabajar?
          </h2>

          <div className="flex flex-col md:flex-row gap-10 items-center">
            <div className="flex flex-col gap-5 flex-1">
              <p className="text-[20px] font-black text-[#00aeea]">Puestos clave</p>
              <TagCloud items={puestos} />
            </div>
            <div className="w-full md:w-[420px] shrink-0 h-[300px] rounded-[48px] overflow-hidden">
              <img
                src="/carrera-marketing/puestos-image.png"
                alt="Puestos de trabajo en marketing"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col-reverse md:flex-row gap-10 items-center">
            <div className="w-full md:w-[420px] shrink-0 h-[300px] rounded-[48px] overflow-hidden">
              <img
                src="/carrera-marketing/sectores-image.png"
                alt="Sectores que contratan"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col gap-5 flex-1">
              <p className="text-[20px] font-black text-[#00aeea]">Sectores en los que te contratan</p>
              <TagCloud items={sectores} />
            </div>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
