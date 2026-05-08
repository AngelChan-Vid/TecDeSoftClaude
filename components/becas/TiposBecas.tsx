import FadeIn from "@/components/ui/FadeIn";

const becas = [
  {
    tipo: "Académica",
    color: "#00aeea",
    requisito: "Promedio mínimo de 8.0 en tu último nivel de estudios.",
    descripcion:
      "Los alumnos de nuevo ingreso pueden solicitar esta beca si el promedio general de su último nivel de estudios es de 8.0 (o su equivalente). Para mantener esta beca deberán tener un promedio mínimo cuatrimestral de 8.0, ser estudiantes ejemplares y fungir como embajadores del Tecnológico de Software.",
  },
  {
    tipo: "Socioeconómica",
    color: "#ffc000",
    requisito: "Comprueba condición socioeconómica adversa.",
    descripcion:
      "Esta beca está disponible para quienes comprueben estar en una condición socioeconómica adversa que les limite o impida cursar sus estudios de educación superior. Para mantener esta beca deberán tener un promedio mínimo cuatrimestral de 8.0, ser estudiantes ejemplares y fungir como embajadores del Tecnológico de Software.",
  },
];

export default function TiposBecas() {
  return (
    <section className="py-[100px] px-6">
      <FadeIn>
        <div className="max-w-[1320px] mx-auto flex flex-col gap-16">

          {/* Intro */}
          <div className="flex flex-col gap-5 max-w-[760px]">
            <span className="inline-flex self-start bg-[#ffc000] text-[#212121] text-sm font-semibold px-4 py-1.5 rounded-full">
              ¡NO PIERDAS TU LUGAR!
            </span>
            <h2 className="text-[clamp(32px,4vw,52px)] font-black leading-[1.1] text-[#01072a]">
              Becas que te permiten{" "}
              <span className="text-[#00aeea]">dar continuidad a tus estudios</span>
            </h2>
            <p className="text-lg text-[#212121] leading-relaxed">
              Sabemos que las condiciones del entorno económico actual ejercen una presión significativa sobre la
              sociedad, limitando el acceso o la continuidad de estudios de nivel superior. Por ello, brindamos la
              oportunidad de estudiar las carreras más demandadas y mejor pagadas, otorgando becas para el
              financiamiento de tu carrera.
            </p>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {becas.map((b) => (
              <div
                key={b.tipo}
                className="flex flex-col gap-5 bg-white rounded-[32px] p-8 lg:p-10"
              >
                <div className="flex flex-col gap-2">
                  <span
                    className="text-xs font-bold tracking-widest uppercase"
                    style={{ color: b.color }}
                  >
                    Beca
                  </span>
                  <h3 className="text-[clamp(22px,2.5vw,32px)] font-black text-[#01072a] leading-tight">
                    {b.tipo}
                  </h3>
                </div>
                <p className="text-[#424242] text-base leading-relaxed">{b.descripcion}</p>
                <div className="mt-auto pt-4 border-t border-[#eeeeee] flex items-center gap-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00aeea" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
                  </svg>
                  <span className="text-sm text-[#616161]">{b.requisito}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Conditions */}
          <div className="bg-white rounded-[32px] p-8 lg:p-10 flex flex-col gap-6">
            <h3 className="text-[clamp(20px,2vw,28px)] font-black text-[#01072a]">
              Condiciones para solicitar una beca
            </h3>
            <ul className="flex flex-col gap-4">
              {[
                "Contar con el proceso de admisión completo y tener el dictamen de ingreso al ciclo escolar respectivo.",
                "Las becas mencionadas son exclusivas para estudiantes de nuevo ingreso.",
                "El porcentaje de beca lo determinará el comité respectivo, considerando diferentes elementos según la beca correspondiente.",
                "El porcentaje asignado y el número de becas brindadas dependerá de la disponibilidad presupuestaria del fondo de becas del Tecnológico de Software.",
              ].map((cond, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="shrink-0 w-6 h-6 rounded-full bg-[#00aeea]/10 text-[#00aeea] flex items-center justify-center text-xs font-bold mt-0.5">
                    {i + 1}
                  </span>
                  <span className="text-[#424242] text-base leading-relaxed">{cond}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </FadeIn>
    </section>
  );
}
