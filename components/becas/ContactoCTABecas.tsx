"use client";

import FadeIn from "@/components/ui/FadeIn";
import ContactoInfoForm from "@/components/shared/ContactoInfoForm";

export default function ContactoCTABecas() {
  return (
    <section className="py-[100px] px-6 flex flex-col justify-center">
      <FadeIn>
        <div className="max-w-[874px] mx-auto flex flex-col gap-10 items-center">
          <div className="flex flex-col gap-3 items-center text-center">
            <h2 className="text-[clamp(32px,4vw,52px)] font-black leading-[1.1] text-[#01072a]">
              ¡Solicita una{" "}
              <span className="text-[#00aeea]">beca ahora!</span>
            </h2>
            <p className="text-lg text-[#212121] leading-relaxed max-w-[650px]">
              Completa el formulario y a la brevedad uno de nuestros asesores educativos se pondrá en contacto contigo.
            </p>
          </div>

          <div className="w-full">
            <ContactoInfoForm />
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
