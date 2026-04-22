import FadeIn from "@/components/ui/FadeIn";

export default function CulturaTec() {
  return (
    <section className="py-[100px] px-4 sm:px-6">
      <FadeIn>
      <div className="max-w-[1320px] mx-auto flex flex-col items-center gap-5 text-center max-w-[1096px]">
        <span className="inline-flex bg-[#ffc000] text-[#212121] text-base px-4 py-2 rounded-full">
          Nuestra cultura
        </span>
        <h2 className="text-[clamp(36px,5vw,64px)] font-black leading-[1.1] text-[#00aeea] max-w-[874px]">
          Creemos en el poder transformador de la educación en la tecnología
        </h2>
        <p className="text-lg sm:text-xl text-[#212121] leading-relaxed max-w-[874px]">
          Nos dedicamos a formar líderes innovadores, emprendedores y técnicamente
          competentes que puedan cambiar el mundo con sus ideas y soluciones tecnológicas.
        </p>
      </div>
      </FadeIn>
    </section>
  );
}
