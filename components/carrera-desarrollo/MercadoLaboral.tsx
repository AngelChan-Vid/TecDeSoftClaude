import FadeIn from "@/components/ui/FadeIn";

const puestos = [
  { label: "Desarrollador de software", color: "#00aeea" },
  { label: "Desarrollador web", color: "#033568" },
  { label: "Desarrollador front-end", color: "#01072a" },
  { label: "Desarrollador back-end", color: "#00aeea" },
  { label: "Desarrollador full stack", color: "#033568" },
  { label: "Business analyst", color: "#01072a" },
  { label: "Ingeniero DevOps", color: "#00aeea" },
  { label: "Desarrollador de software en la nube", color: "#033568" },
];

const sectores = [
  { label: "Empresas de tecnología", color: "#00aeea" },
  { label: "Startups y negocios digitales", color: "#033568" },
  { label: "Áreas de innovación y transformación digital", color: "#01072a" },
  { label: "Empresas de servicios y consultoría tecnológica", color: "#00aeea" },
  { label: "Organizaciones que desarrollan productos o plataformas digitales", color: "#033568" },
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

export default function MercadoLaboral() {
  return (
    <section className="py-20 lg:min-h-screen px-6 flex flex-col justify-center">
      <FadeIn>
        <div className="max-w-[1320px] mx-auto flex flex-col gap-10">
          {/* Title */}
          <h2 className="text-[clamp(40px,5vw,64px)] font-black leading-[1.1] text-[#00aeea] text-center">
            ¿En qué puedes trabajar?
          </h2>

          {/* Row 1: tags left, image right */}
          <div className="flex flex-col md:flex-row gap-10 items-center">
            <div className="flex flex-col gap-5 flex-1">
              <p className="text-[20px] font-black text-[#00aeea]">Puestos clave</p>
              <TagCloud items={puestos} />
            </div>
            <div className="w-full md:w-[420px] shrink-0 h-[300px] rounded-[48px] overflow-hidden">
              <img
                src="/carrera-desarrollo/puestos-image.png"
                alt="Puestos de trabajo en tecnología"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Row 2: image left, tags right */}
          <div className="flex flex-col-reverse md:flex-row gap-10 items-center">
            <div className="w-full md:w-[420px] shrink-0 h-[300px] rounded-[48px] overflow-hidden">
              <img
                src="/carrera-desarrollo/sectores-image.png"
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
