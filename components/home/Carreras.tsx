const imgImageContainer = "/home/carreras1.png";
const imgImageContainer1 = "/home/carreras2.png";

const carreras = [
  {
    title: "Desarrollo de Software y Negocios Digitales",
    description: "Domina los lenguajes y frameworks más demandados del mercado.",
    duration: "4 años y 4 meses",
    rvoe: "RVOE 299, 339, 340, 341 y 300",
    image: imgImageContainer,
  },
  {
    title: "Marketing Digital, Comunicación y Diseño",
    description: "Marketing basado en datos, automatización e inteligencia artificial.",
    duration: "4 años y 4 meses",
    rvoe: "RVOE ESY250004, ESY250005, ESY250006",
    image: imgImageContainer1,
  },
];

import FadeIn from "@/components/ui/FadeIn";

export default function Carreras() {
  return (
    <section className="py-20 lg:min-h-screen px-4 sm:px-6 flex flex-col justify-center">
      <FadeIn>
      <div
        className="max-w-[1320px] mx-auto rounded-[32px] sm:rounded-[48px] p-6 sm:p-8 lg:p-10 flex flex-col gap-8 lg:gap-10 items-center"
        style={{
          background:
            "linear-gradient(180.54deg, rgba(0,174,234,0.3) 23.18%, rgba(1,7,42,0.3) 99.11%), linear-gradient(90deg, #01072a 0%, #01072a 100%)",
        }}
      >
        {/* Title block */}
        <div className="flex flex-col gap-5 items-center text-center max-w-[874px]">
          <span className="inline-flex bg-[#ffc000] text-[#212121] text-base px-4 py-2 rounded-full">
            Nuestra oferta educativa
          </span>
          <h2 className="text-[clamp(36px,5vw,64px)] font-black leading-[1.1] text-white">
            Elige tu camino profesional
          </h2>
          <p className="text-lg sm:text-xl text-white leading-relaxed">
            Dos carreras diseñadas para los perfiles tech más demandados del mercado.
          </p>
        </div>

        {/* Career cards
            Mobile         → stacked (flex-col), each card vertical: image on top, info below
            Tablet portrait (md) → stacked (flex-col), each card horizontal: info left, image right
            Tablet landscape / Desktop (lg) → side by side (flex-row), horizontal cards
        */}
        <div className="flex flex-col lg:flex-row gap-5 w-full">
          {carreras.map((carrera) => (
            <div
              key={carrera.title}
              className="flex-1 flex flex-col-reverse md:flex-row rounded-[20px] overflow-hidden border border-[#00aeea] shadow-[0px_34px_90px_-28px_rgba(0,174,234,0.4)]"
              style={{
                background:
                  "linear-gradient(0.61deg, rgba(1,7,42,0.2) 0.88%, rgba(0,174,234,0.2) 99.12%), linear-gradient(90deg, #033568 0%, #033568 100%)",
              }}
            >
              {/* Info — bottom on mobile, left on tablet/desktop */}
              <div className="flex flex-col gap-4 sm:gap-5 p-6 sm:p-7 w-full md:w-[300px] md:shrink-0 lg:w-[320px]">
                <h3 className="text-[26px] sm:text-[28px] lg:text-[32px] font-black text-white leading-tight">
                  {carrera.title}
                </h3>
                <p className="text-base sm:text-lg text-white leading-relaxed">{carrera.description}</p>
                <span className="self-start border border-[#ffc000] text-[#ffc000] text-sm sm:text-base px-4 py-2 rounded-full">
                  {carrera.duration}
                </span>
                <p className="text-[12px] text-[#00aeea] font-light">{carrera.rvoe}</p>
                <a
                  href="#contacto"
                  className="self-start flex items-center gap-2 bg-[#00aeea] text-white font-semibold text-base px-5 py-3 rounded-full hover:bg-[#0099d0] transition-colors"
                >
                  Más información
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M5.83334 14.1667L14.1667 5.83334M14.1667 5.83334H7.5M14.1667 5.83334V12.5"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </div>

              {/* Image — top on mobile, right on tablet/desktop */}
              <div className="w-full aspect-[16/9] md:aspect-auto md:flex-1 md:min-h-[300px] relative overflow-hidden">
                <img
                  src={carrera.image}
                  alt={carrera.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      </FadeIn>
    </section>
  );
}
