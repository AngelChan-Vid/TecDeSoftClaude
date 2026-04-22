import FadeIn from "@/components/ui/FadeIn";

export default function Quote() {
  return (
    <section className="py-16 lg:min-h-screen px-6 flex flex-col justify-center">
      <FadeIn>
      <div className="max-w-[1320px] mx-auto flex flex-col gap-5 items-center text-center font-black">
        <p className="text-[clamp(48px,5vw,64px)] text-[#01072a] leading-[1.1] w-full">
          Haz realidad
        </p>
        <p className="animated-gradient-text text-[clamp(60px,8vw,120px)] leading-[1.1] w-full">
          #ElFuturoQueSueñas
        </p>
      </div>
      </FadeIn>
    </section>
  );
}
