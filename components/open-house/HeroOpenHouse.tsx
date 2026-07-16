const imgLogo = "/shared/TecdeSoftLogoWhite.svg";
const imgHero = "/landings/open-house-base/hero-open-landing-image.webp";

const beneficios = [
  "Ven y resuelve todas tus dudas",
  "Conoce nuestra oferta educativa",
  "Accede a descuentos exclusivos",
];

export default function HeroOpenHouse() {
  return (
    <section className="relative overflow-hidden px-6 py-16 md:py-20 min-h-screen flex items-center">
      {/* Layer 1 — brand gradient background */}
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(135deg, #01072a 0%, #033568 55%, #01072a 100%)" }}
      />

      {/* Layer 2 — image, full height, pinned to the right edge, uncropped */}
      <div className="hidden lg:block absolute top-0 right-0 h-full">
        <img
          src={imgHero}
          alt=""
          aria-hidden="true"
          className="h-full w-auto object-contain object-right"
        />
      </div>

      <div className="relative z-10 w-full max-w-[1320px] mx-auto">
        <div className="flex flex-col gap-6 lg:max-w-[560px]">
          <a href="/">
            <img src={imgLogo} alt="Tecnológico de Software" className="h-12 w-auto object-contain" />
          </a>

          <span className="inline-flex items-center w-fit bg-[#ffc000] text-[#212121] text-sm font-medium px-4 py-2 rounded-full whitespace-nowrap">
            Open House
          </span>

          <div className="flex flex-col gap-3 max-w-[520px]">
            <p className="text-[#00aeea] font-semibold text-sm">¿Ya sabes qué carrera quieres estudiar?</p>
            <h1 className="text-[clamp(30px,4vw,48px)] font-black leading-[1.1] text-white">
              ¡Acompáñanos a nuestro Open House!
            </h1>
            <p className="text-white/85 text-[15px] font-semibold leading-snug">
              Desarrollo de Software y Negocios Digitales
              <br />
              Marketing Digital, Comunicación y Diseño
            </p>
          </div>

          <ul className="flex flex-col gap-2">
            {beneficios.map((b) => (
              <li key={b} className="flex items-center gap-2 text-white/85">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00aeea] shrink-0" />
                <span className="text-[15px]">{b}</span>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3 mt-2 flex-wrap">
            <a
              href="#registro"
              className="flex items-center justify-center bg-[#00aeea] text-white rounded-full px-6 h-12 text-base font-semibold hover:bg-[#009fd4] transition-colors whitespace-nowrap"
            >
              Inscribirse al evento
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
