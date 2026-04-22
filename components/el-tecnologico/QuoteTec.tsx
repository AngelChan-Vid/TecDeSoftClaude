import ScrollReveal from "@/components/ui/ScrollReveal";

export default function QuoteTec() {
  return (
    <section className="py-24 lg:min-h-screen px-6 sm:px-10 flex flex-col items-center justify-center gap-10">
      <img
        src="/el-tecnologico/logo-color.png"
        alt="Tecnológico de Software"
        className="h-14 w-auto object-contain"
      />

      <div className="max-w-[860px] w-full text-center">
        <ScrollReveal
          baseOpacity={0}
          enableBlur={true}
          baseRotation={4}
          blurStrength={8}
          containerClassName="text-[#00aeea]"
          textClassName="text-[clamp(28px,3.5vw,48px)]"
          wordAnimationEnd="bottom center"
        >
          "Formamos profesionales en tecnología y negocios digitales con experiencia profesional, visión de negocio y habilidades para integrarse al mercado laboral desde etapas tempranas."
        </ScrollReveal>
      </div>
    </section>
  );
}
