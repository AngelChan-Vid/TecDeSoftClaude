"use client";

import { useState, useEffect } from "react";
import FadeIn from "@/components/ui/FadeIn";

const valores = [
  { label: "Colaboración", hashtag: "#SomosUno" },
  { label: "Confianza", hashtag: "#CreoEnTi" },
  { label: "Compromiso", hashtag: "#ElCómoSí" },
  { label: "Integridad", hashtag: "#LoQueEsEs" },
  { label: "Idealismo", hashtag: "#ElQueCreeCrea" },
  { label: "Lealtad", hashtag: "#SomosTecDeSoftware" },
  { label: "Resiliencia", hashtag: "#SiempreNosLevantamos" },
  { label: "Pasión", hashtag: "#ConTodasNuestrasFuerzas" },
  { label: "Comunicación con respeto", hashtag: "#LoCortésNoQuitaLoValiente" },
  { label: "Liderazgo", hashtag: "#SomosGanadores" },
  { label: "Alto desempeño", hashtag: "#HagámosloExtraordinario" },
  { label: "Equilibrio", hashtag: "#HayTiempoParaTodo" },
];

const INTERVAL = 4000;

function SplitAnimated({ text, className }: { text: string; className?: string }) {
  return (
    <span className={className}>
      {text.split("").map((ch, i) => (
        <span key={i} className="split-char" style={{ animationDelay: `${i * 35}ms` }}>
          {ch === " " ? "\u00a0" : ch}
        </span>
      ))}
    </span>
  );
}

function ValorColumn({ colIndex, className }: { colIndex: number; className?: string }) {
  const [tick, setTick] = useState(0);
  const idx = (colIndex * 3 + tick) % valores.length;

  useEffect(() => {
    const t = setInterval(() => setTick((p) => p + 1), INTERVAL + colIndex * 150);
    return () => clearInterval(t);
  }, [colIndex]);

  const valor = valores[idx];
  return (
    <div className={`flex-1 flex flex-col items-center gap-[10px] text-center min-w-0 overflow-hidden ${className ?? ""}`}>
      <SplitAnimated
        key={`l-${tick}-${colIndex}`}
        text={valor.label}
        className="block text-[20px] text-[#212121] leading-[22px]"
      />
      <SplitAnimated
        key={`h-${tick}-${colIndex}`}
        text={valor.hashtag}
        className="block text-[clamp(14px,1.75vw,28px)] font-bold text-[#00aeea] leading-[1]"
      />
    </div>
  );
}

export default function MisionVisionValores() {
  return (
    <section className="py-20 lg:min-h-screen px-6 sm:px-24 flex flex-col justify-center">
      <div className="max-w-[1320px] mx-auto flex flex-col gap-20">

        {/* Misión + Visión — two equal cards side by side */}
        <FadeIn>
          <div className="flex flex-col md:flex-row gap-10 lg:gap-20">

            {/* Misión card */}
            <div className="flex-1 flex flex-col gap-10">
              <div className="w-full rounded-[32px] sm:rounded-[48px] overflow-hidden aspect-[5/3]">
                <img
                  src="/el-tecnologico/mision-image.png"
                  alt="Nuestra misión"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="flex flex-col gap-5">
                <h2 className="text-[clamp(36px,4vw,64px)] font-black leading-[70px] text-[#00aeea]">
                  Nuestra misión
                </h2>
                <p className="text-[20px] text-[#212121] leading-[22px]">
                  Formar profesionales en tecnología y negocios digitales con visión global, experiencia práctica y desarrollo integral.
                </p>
              </div>
            </div>

            {/* Visión card */}
            <div className="flex-1 flex flex-col gap-10">
              <div className="w-full rounded-[32px] sm:rounded-[48px] overflow-hidden aspect-[5/3]">
                <img
                  src="/el-tecnologico/vision-image.png"
                  alt="Nuestra visión"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="flex flex-col gap-5">
                <h2 className="text-[clamp(36px,4vw,64px)] font-black leading-[70px] text-[#00aeea]">
                  Nuestra visión
                </h2>
                <p className="text-[20px] text-[#212121] leading-[22px]">
                  Ser referente en educación tecnológica por nuestra vinculación con la industria y la formación de talento que impacta el desarrollo económico y social.
                </p>
              </div>
            </div>

          </div>
        </FadeIn>

        {/* Valores */}
        <FadeIn>
          <div className="flex flex-col gap-10">
            <h2 className="text-[clamp(36px,4vw,64px)] font-black leading-[70px] text-[#00aeea] text-center">
              Nuestros valores
            </h2>
            <div className="w-full flex flex-row gap-[10px]">
              <ValorColumn colIndex={0} />
              <ValorColumn colIndex={1} />
              <ValorColumn colIndex={2} className="hidden sm:flex" />
              <ValorColumn colIndex={3} className="hidden sm:flex" />
            </div>
          </div>
        </FadeIn>

      </div>
    </section>
  );
}
