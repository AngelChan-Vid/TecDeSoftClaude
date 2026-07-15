import { Quote } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";

const testimonios = [
  {
    name: "Gianina Casanova",
    role: "Estudiante de la Carrera de Desarrollo de Software y Negocios Digitales",
    quote:
      "Su plan de estudios es muy avanzado por el hecho de que sales con un año de experiencia y te brindan muchas oportunidades dentro y fuera del instituto. Es un ambiente agradable y de confianza y sabemos que si necesitamos ayuda podemos contar con todos.",
    photo: "/landings/carrera-desarrollo-landing/giana-casanova.png",
  },
  {
    name: "Brianna Matus",
    role: "Estudiante de la Carrera de Desarrollo de Software y Negocios Digitales",
    quote:
      "La experiencia que te brinda el modelo dual es bastante completa, ya que empiezas a trabajar en proyectos reales con las empresas. Son cosas que no te dan en cualquier universidad dónde solo estudias y no te preparan para la vida laboral.",
    photo: "/landings/carrera-desarrollo-landing/brianna-matus.png",
  },
  {
    name: "Ángel May",
    role: "Estudiante de la Carrera de Desarrollo de Software y Negocios Digitales",
    quote:
      "La experiencia que nos otorga el modelo dual es una herramienta importante para nosotros, ya que contaremos con esa experiencia previa que nos piden las grandes empresas para poder laborar en ellas.",
    photo: "/landings/carrera-desarrollo-landing/angel-may.png",
  },
];

export default function TestimoniosCarousel() {
  return (
    <section className="relative py-[100px] px-6 flex flex-col justify-center overflow-hidden">
      <FadeIn>
        <div className="relative z-10 max-w-[1320px] mx-auto flex flex-col gap-14">
          <h2 className="text-[clamp(24px,3vw,36px)] font-black leading-tight text-center">
            <span className="text-[#01072a]">Conoce lo que nuestros alumnos opinan de estudiar en el </span>
            <span className="text-[#00aeea]">Tecnológico de Software</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            {testimonios.map((t, i) => {
              const highlighted = i === 1;
              return (
                <div
                  key={t.name}
                  className={`relative flex flex-col items-center text-center rounded-[24px] pt-14 pb-8 px-6 ${
                    highlighted
                      ? "bg-[#01072a] md:scale-110 z-10 shadow-[0_20px_50px_-12px_rgba(1,7,42,0.4)]"
                      : "bg-white shadow-[10px_10px_30px_0px_rgba(189,189,189,0.3),-10px_-10px_30px_0px_#f5f5f5]"
                  }`}
                >
                  <div
                    className={`absolute -top-10 w-20 h-20 rounded-full overflow-hidden border-4 ${
                      highlighted ? "border-[#01072a]" : "border-white"
                    }`}
                  >
                    <img src={t.photo} alt={t.name} className="w-full h-full object-cover" />
                  </div>

                  <p className={`font-bold text-lg ${highlighted ? "text-white" : "text-[#00aeea]"}`}>{t.name}</p>
                  <p className={`text-xs font-semibold mt-0.5 ${highlighted ? "text-white/70" : "text-[#01072a]"}`}>
                    {t.role}
                  </p>

                  <Quote className={`w-6 h-6 mt-4 ${highlighted ? "text-white/30" : "text-[#00aeea]/40"}`} fill="currentColor" />

                  <p className={`mt-2 text-[15px] leading-relaxed ${highlighted ? "text-white/85" : "text-[#212121]"}`}>
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
