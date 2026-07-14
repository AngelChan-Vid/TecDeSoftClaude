import { ChevronLeft, ChevronRight } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";

const logos = [
  { src: "/home/aliados-egob.png", alt: "eGob" },
  { src: "/home/aliados-hayasoft.png", alt: "MayanSoft" },
  { src: "/home/aliados-jalti.png", alt: "IEEE" },
  { src: "/home/aliados-texas.png", alt: "IJALTI Cluster Manager" },
  { src: "/home/aliados-accenture.png", alt: "Accenture" },
];

export default function AliadosCarouselMarketing() {
  return (
    <section className="py-16 px-6 flex flex-col justify-center">
      <FadeIn>
        <div className="max-w-[1320px] mx-auto flex flex-col gap-8">
          <h2 className="text-2xl font-black text-[#01072a] text-center">
            Convenios y alianzas estratégicas
          </h2>

          <div className="flex items-center gap-4 sm:gap-8">
            <ChevronLeft className="shrink-0 w-5 h-5 text-[#bdbdbd]" />
            <div className="flex-1 flex items-center justify-between gap-8 flex-wrap">
              {logos.map((logo) => (
                <div key={logo.alt} className="h-8 flex-1 min-w-[100px] max-w-[160px] relative">
                  <img src={logo.src} alt={logo.alt} className="w-full h-full object-contain" />
                </div>
              ))}
            </div>
            <ChevronRight className="shrink-0 w-5 h-5 text-[#bdbdbd]" />
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
