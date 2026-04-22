"use client";

import { useState } from "react";
import FadeIn from "@/components/ui/FadeIn";

const programas = [
  "Desarrollo de Software y Negocios Digitales",
  "Marketing Digital, Comunicación y Diseño",
];

export default function FormTec() {
  const [form, setForm] = useState({
    nombre: "",
    apellidos: "",
    whatsapp: "",
    email: "",
    programa: "",
    escuela: "",
    mensaje: "",
  });

  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("FormTec submit:", form);
  };

  const inputClass =
    "w-full h-10 px-3 py-2 bg-[#fafafa] border-2 border-[#e0e0e0] rounded-lg text-sm text-[#212121] focus:outline-none focus:border-[#00aeea] transition-colors";
  const labelClass = "block text-sm font-semibold text-[#212121] mb-1";

  return (
    <section className="py-20 lg:min-h-screen px-4 sm:px-6 flex flex-col justify-center" id="solicita-info">
      <FadeIn>
      <div className="max-w-[1320px] mx-auto flex flex-col items-center gap-10">
        {/* Title */}
        <div className="flex flex-col items-center gap-4 text-center max-w-[874px]">
          <span className="inline-flex bg-[#ffc000] text-[#212121] text-base px-4 py-2 rounded-full">
            Conviértete en un líder digital
          </span>
          <h2 className="text-[clamp(36px,5vw,64px)] font-black leading-[1.1] text-[#00aeea]">
            Solicita información
          </h2>
          <p className="text-lg sm:text-xl text-[#212121] leading-relaxed">
            Compártenos tus datos para recibir información detallada sobre costos, fechas
            de inicio, modelo educativo y formas de pago.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="w-full max-w-[874px] flex flex-col gap-5">
          {/* Row 1 */}
          <div className="flex flex-col sm:flex-row gap-5">
            <div className="flex-1">
              <label className={labelClass}>
                Nombre <span className="text-red-600">*</span>
              </label>
              <input required className={inputClass} value={form.nombre} onChange={set("nombre")} />
            </div>
            <div className="flex-1">
              <label className={labelClass}>
                Apellidos <span className="text-red-600">*</span>
              </label>
              <input required className={inputClass} value={form.apellidos} onChange={set("apellidos")} />
            </div>
          </div>

          {/* Row 2 */}
          <div className="flex flex-col sm:flex-row gap-5">
            <div className="flex-1">
              <label className={labelClass}>
                Número de WhatsApp <span className="text-red-600">*</span>
              </label>
              <input required type="tel" className={inputClass} value={form.whatsapp} onChange={set("whatsapp")} />
            </div>
            <div className="flex-1">
              <label className={labelClass}>
                Email <span className="text-red-600">*</span>
              </label>
              <input required type="email" className={inputClass} value={form.email} onChange={set("email")} />
            </div>
          </div>

          {/* Programa */}
          <div>
            <label className={labelClass}>
              Programa <span className="text-red-600">*</span>
            </label>
            <select required className={`${inputClass} cursor-pointer`} value={form.programa} onChange={set("programa")}>
              <option value="">Selecciona un programa</option>
              {programas.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>

          {/* Escuela */}
          <div>
            <label className={labelClass}>
              Escuela de procedencia <span className="text-red-600">*</span>
            </label>
            <input required className={inputClass} value={form.escuela} onChange={set("escuela")} />
          </div>

          {/* Mensaje */}
          <div>
            <label className={labelClass}>Déjanos un mensaje</label>
            <textarea
              rows={5}
              className="w-full px-3 py-2 bg-[#fafafa] border-2 border-[#e0e0e0] rounded-lg text-sm text-[#212121] focus:outline-none focus:border-[#00aeea] transition-colors resize-none"
              value={form.mensaje}
              onChange={set("mensaje")}
            />
          </div>

          {/* Submit */}
          <div className="flex justify-end">
            <button
              type="submit"
              className="flex items-center gap-2 bg-[#00aeea] text-white font-semibold text-base px-6 h-12 rounded-full hover:bg-[#0099d0] transition-colors"
            >
              Enviar
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5.83334 14.1667L14.1667 5.83334M14.1667 5.83334H7.5M14.1667 5.83334V12.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </form>
      </div>
      </FadeIn>
    </section>
  );
}
