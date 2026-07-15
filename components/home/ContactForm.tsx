"use client";

import FadeIn from "@/components/ui/FadeIn";
import ContactoInfoForm from "@/components/shared/ContactoInfoForm";

export default function ContactForm() {
  return (
    <section id="contacto" className="py-[100px] px-6 flex flex-col justify-center">
      <FadeIn>
      <div className="max-w-[1320px] mx-auto flex flex-col gap-10 items-center">
        {/* Title block */}
        <div className="flex flex-col gap-5 items-center text-center max-w-[874px]">
          <span className="inline-flex bg-[#ffc000] text-[#212121] text-base px-4 py-2 rounded-full">
            Conviértete en un líder digital
          </span>
          <h2 className="text-[clamp(40px,5vw,64px)] font-black leading-[1.1] text-[#00aeea]">
            Solicita información
          </h2>
          <p className="text-xl text-[#212121] leading-relaxed max-w-[650px]">
            Compártenos tus datos para recibir información detallada sobre costos, fechas de
            inicio, modelo educativo y formas de pago
          </p>
        </div>

        {/* Form */}
        <div className="w-full max-w-[874px]">
          <ContactoInfoForm />
        </div>
      </div>
      </FadeIn>
    </section>
  );
}
