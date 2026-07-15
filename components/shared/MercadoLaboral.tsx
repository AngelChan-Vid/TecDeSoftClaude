import FadeIn from "@/components/ui/FadeIn";

export type TagItem = { label: string; color: string };

function TagCloud({ items }: { items: TagItem[] }) {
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

export default function MercadoLaboral({
  puestos,
  sectores,
  puestosImg,
  puestosImgAlt,
  sectoresImg,
  sectoresImgAlt,
}: {
  puestos: TagItem[];
  sectores: TagItem[];
  puestosImg: string;
  puestosImgAlt: string;
  sectoresImg: string;
  sectoresImgAlt: string;
}) {
  return (
    <section className="py-[100px] px-6 flex flex-col justify-center">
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
                src={puestosImg}
                alt={puestosImgAlt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Row 2: image left, tags right */}
          <div className="flex flex-col-reverse md:flex-row gap-10 items-center">
            <div className="w-full md:w-[420px] shrink-0 h-[300px] rounded-[48px] overflow-hidden">
              <img
                src={sectoresImg}
                alt={sectoresImgAlt}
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
