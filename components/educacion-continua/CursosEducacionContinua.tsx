import FadeIn from "@/components/ui/FadeIn";
import CursoCard from "./CursoCard";
import { cursos } from "./cursosData";

export default function CursosEducacionContinua() {
  return (
    <section className="py-[100px] px-6">
      <div className="max-w-[1320px] mx-auto flex flex-col gap-10">
        <FadeIn>
          <div className="flex flex-col gap-4 text-center max-w-[720px] mx-auto">
            <h2 className="text-[clamp(32px,4vw,48px)] font-black leading-[1.1] text-[#212121]">
              Nuestros cursos y diplomados
            </h2>
            <p className="text-lg text-[#616161] leading-relaxed">
              Elige el curso que impulsará tu carrera profesional.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cursos.map((curso) => (
            <FadeIn key={curso.slug} className="h-full">
              <CursoCard curso={curso} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
