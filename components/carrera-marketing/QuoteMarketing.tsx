import FadeIn from "@/components/ui/FadeIn";

export default function QuoteMarketing() {
  return (
    <section className="py-20 lg:min-h-screen px-6 flex flex-col items-center justify-center overflow-hidden">
      <FadeIn>
        <div className="max-w-[1215px] w-full text-center flex flex-col gap-5">
          <p className="text-[clamp(24px,5vw,64px)] font-black leading-[1.1] text-[#01072a]">
            Esto no es solo creatividad.
          </p>
          <p
            className="text-[clamp(28px,7vw,120px)] font-black leading-[1.1] break-words"
            style={{
              backgroundImage:
                "linear-gradient(268deg, rgba(0,174,234,0.5) 22%, rgba(1,7,42,0.5) 100%), linear-gradient(90deg, #00aeea 0%, #00aeea 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Es una carrera para generar resultados reales
          </p>
        </div>
      </FadeIn>
    </section>
  );
}
