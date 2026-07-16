import FadeIn from "@/components/ui/FadeIn";
import TestimoniosHeader from "@/components/shared/TestimoniosHeader";
import TestimonioCard from "@/components/shared/TestimonioCard";

export type Testimonio = {
  name: string;
  role: string;
  quote: string;
  photo: string;
};

export default function Testimonios({ testimonios }: { testimonios: Testimonio[] }) {
  return (
    <section className="relative py-[100px] px-6 flex flex-col justify-center overflow-hidden">
      <FadeIn>
        <div className="relative z-10 max-w-[1320px] mx-auto flex flex-col gap-14">
          <TestimoniosHeader />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center mt-4">
            {testimonios.map((t, i) => (
              <TestimonioCard key={t.name} t={t} highlighted={i === 1} />
            ))}
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
