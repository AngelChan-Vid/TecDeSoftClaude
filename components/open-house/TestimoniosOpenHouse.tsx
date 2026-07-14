import FadeIn from "@/components/ui/FadeIn";

const testimonios = [
  {
    name: "Gianina Casanova",
    carrera: "Desarrollo de Software y Negocios Digitales",
    quote:
      "Su plan de estudios es muy avanzado por el hecho de que sales con un año de experiencia y te brindan muchas oportunidades dentro y fuera del instituto. Es un ambiente agradable y de confianza y sabemos que si necesitamos ayuda podemos contar con todos.",
  },
  {
    name: "Brianna Matus",
    carrera: "Desarrollo de Software y Negocios Digitales",
    quote:
      "La experiencia que te brinda el modelo dual es bastante completa, ya que empiezas a trabajar en proyectos reales con las empresas. Son cosas que no te dan en cualquier universidad dónde solo estudias y no te preparan para la vida laboral.",
  },
  {
    name: "Ángel May",
    carrera: "Desarrollo de Software y Negocios Digitales",
    quote:
      "La experiencia que nos otorga el modelo dual es una herramienta importante para nosotros, ya que contaremos con esa experiencia previa que nos piden las grandes empresas para poder laborar en ellas.",
  },
];

export default function TestimoniosOpenHouse() {
  return (
    <section className="py-[100px] px-6 flex flex-col justify-center">
      <FadeIn>
        <div className="max-w-[1320px] mx-auto flex flex-col gap-12">
          <div className="flex flex-col gap-5 items-center text-center max-w-[874px] mx-auto">
            <span className="inline-flex bg-[#ffc000] text-[#212121] text-base px-4 py-2 rounded-full">
              Lo que dicen nuestros estudiantes
            </span>
            <h2 className="text-[clamp(32px,4vw,52px)] font-black leading-[1.1] text-[#00aeea] text-center">
              Conoce lo que opinan de estudiar en el Tecnológico de Software
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonios.map((t) => (
              <div
                key={t.name}
                className="p-6 rounded-[20px] bg-white shadow-[10px_10px_30px_0px_rgba(189,189,189,0.3),-10px_-10px_30px_0px_#f5f5f5] flex flex-col gap-4"
              >
                <p className="text-[15px] text-[#212121] leading-relaxed flex-1">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex flex-col gap-[2px] border-t border-[#eeeeee] pt-4">
                  <p className="text-[15px] font-bold text-[#01072a]">{t.name}</p>
                  <p className="text-[13px] text-[#00aeea]">{t.carrera}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
