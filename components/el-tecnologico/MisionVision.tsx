import FadeIn from "@/components/ui/FadeIn";

export default function MisionVision() {
  return (
    <section className="py-10 px-4 sm:px-6 flex flex-col gap-10">

      {/* Misión — image left, text right on md+ */}
      <FadeIn>
      <div className="max-w-[1320px] mx-auto flex flex-col md:flex-row gap-8 lg:gap-12 items-center">
        <div className="w-full md:w-[48%] rounded-[24px] overflow-hidden aspect-[16/10]">
          <img
            src="/el-tecnologico/mision.webp"
            alt="Nuestra misión"
            className="w-full h-full object-cover object-center"
          />
        </div>
        <div className="flex flex-col gap-5 md:w-[52%]">
          <h2 className="text-[clamp(36px,4vw,64px)] font-black leading-[1.1] text-[#00aeea]">
            Nuestra misión
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-[#212121] leading-relaxed">
            Transformar el futuro de las personas a través de la formación integral de
            profesionales bilingües, especializados y certificados en las carreras más
            demandadas y mejor pagadas. Bajo un modelo teórico–práctico orientado a la
            innovación, negocios, emprendimiento y desarrollo de habilidades sociales e
            intrapersonales, que les permitirá desarrollar todo su potencial y tener éxito
            tanto en su vida profesional como personal.
          </p>
        </div>
      </div>
      </FadeIn>

      {/* Visión — text left, image right on md+ */}
      <FadeIn>
      <div className="max-w-[1320px] mx-auto flex flex-col-reverse md:flex-row gap-8 lg:gap-12 items-center">
        <div className="flex flex-col gap-5 md:w-[52%]">
          <h2 className="text-[clamp(36px,4vw,64px)] font-black leading-[1.1] text-[#00aeea]">
            Nuestra visión
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-[#212121] leading-relaxed">
            Ser una comunidad intelectual reconocida como el referente en educación superior
            especializada en innovación, tecnología y negocios digitales. Por nuestra
            contribución al desarrollo del talento tecnológico en la sociedad, comprometida
            con una cultura de innovación, emprendimiento y crecimiento sostenible. Así como
            formadora de profesionales líderes capaces de transformar su entorno
            económico-social y que contribuyan a la regeneración del tejido social dentro de
            nuestra sociedad.
          </p>
        </div>
        <div className="w-full md:w-[48%] rounded-[24px] overflow-hidden aspect-[16/10] md:scale-x-[-1]">
          <img
            src="/el-tecnologico/vision.webp"
            alt="Nuestra visión"
            className="w-full h-full object-cover object-center"
          />
        </div>
      </div>
      </FadeIn>

    </section>
  );
}
