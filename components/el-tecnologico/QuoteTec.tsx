import FadeIn from "@/components/ui/FadeIn";

export default function QuoteTec() {
  return (
    <section className="py-20 px-4 sm:px-6">
      <FadeIn>
      <div className="max-w-[1320px] mx-auto flex flex-col items-center gap-8 text-center">

        <img
          src="/el-tecnologico/logo-color.png"
          alt="Tecnológico de Software"
          className="h-14 w-auto object-contain"
        />

        {/* Quote */}
        <p className="text-[clamp(28px,3.5vw,40px)] font-black text-[#00aeea] leading-[1.2] max-w-[856px]">
          "Formamos profesionales en tecnología y negocios digitales con experiencia profesional,
          visión de negocio y habilidades para integrarse al mercado laboral desde etapas tempranas."
        </p>

      </div>
      </FadeIn>
    </section>
  );
}
