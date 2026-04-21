"use client";

import { useState } from "react";
import FadeIn from "@/components/ui/FadeIn";

const programas = [
  "Desarrollo de Software y Negocios Digitales",
  "Marketing Digital, Comunicación y Diseño",
];

export default function ContactForm() {
  const [form, setForm] = useState({
    nombre: "",
    apellidos: "",
    telefono: "",
    email: "",
    programa: "",
    escuela: "",
    mensaje: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log(form);
  };

  return (
    <section id="contacto" className="py-20 px-6">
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
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-5 w-full max-w-[874px]"
        >
          {/* Row 1: Nombre / Apellidos */}
          <div className="flex gap-5 flex-wrap">
            <div className="flex flex-col gap-1.5 flex-1 min-w-[200px]">
              <label className="text-sm font-medium text-[#212121]">
                Nombre <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                name="nombre"
                value={form.nombre}
                onChange={handleChange}
                required
                className="h-10 px-3 py-2 border-2 border-[#e0e0e0] rounded-lg bg-[#fafafa] text-[#212121] focus:outline-none focus:border-[#00aeea] transition-colors"
              />
            </div>
            <div className="flex flex-col gap-1.5 flex-1 min-w-[200px]">
              <label className="text-sm font-medium text-[#212121]">
                Apellidos <span className="text-[#212121]">*</span>
              </label>
              <input
                type="text"
                name="apellidos"
                value={form.apellidos}
                onChange={handleChange}
                required
                className="h-10 px-3 py-2 border-2 border-[#e0e0e0] rounded-lg bg-[#fafafa] text-[#212121] focus:outline-none focus:border-[#00aeea] transition-colors"
              />
            </div>
          </div>

          {/* Row 2: Teléfono / Email */}
          <div className="flex gap-5 flex-wrap">
            <div className="flex flex-col gap-1.5 flex-1 min-w-[200px]">
              <label className="text-sm font-medium text-[#212121]">
                Número de teléfono de WhatsApp <span className="text-[#212121]">*</span>
              </label>
              <input
                type="tel"
                name="telefono"
                value={form.telefono}
                onChange={handleChange}
                required
                className="h-10 px-3 py-2 border-2 border-[#e0e0e0] rounded-lg bg-[#fafafa] text-[#212121] focus:outline-none focus:border-[#00aeea] transition-colors"
              />
            </div>
            <div className="flex flex-col gap-1.5 flex-1 min-w-[200px]">
              <label className="text-sm font-medium text-[#212121]">
                Email <span className="text-[#212121]">*</span>
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                className="h-10 px-3 py-2 border-2 border-[#e0e0e0] rounded-lg bg-[#fafafa] text-[#212121] focus:outline-none focus:border-[#00aeea] transition-colors"
              />
            </div>
          </div>

          {/* Programa select */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-[#212121]">
              Programa <span className="text-red-600">*</span>
            </label>
            <div className="relative">
              <select
                name="programa"
                value={form.programa}
                onChange={handleChange}
                required
                className="w-full h-10 px-3 py-2 border-2 border-[#e0e0e0] rounded-lg bg-[#fafafa] text-[#212121] appearance-none focus:outline-none focus:border-[#00aeea] transition-colors pr-10"
              >
                <option value="">Selecciona un programa</option>
                {programas.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
              <svg
                className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#212121]"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6 9L12 15L18 9"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          {/* Escuela */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-[#212121]">
              Indica cuál es tu escuela de procedencia <span className="text-[#212121]">*</span>
            </label>
            <input
              type="text"
              name="escuela"
              value={form.escuela}
              onChange={handleChange}
              required
              className="h-10 px-3 py-2 border-2 border-[#e0e0e0] rounded-lg bg-[#fafafa] text-[#212121] focus:outline-none focus:border-[#00aeea] transition-colors"
            />
          </div>

          {/* Mensaje */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-[#212121]">Déjanos un mensaje</label>
            <textarea
              name="mensaje"
              value={form.mensaje}
              onChange={handleChange}
              rows={6}
              className="px-3 py-2 border-2 border-[#e0e0e0] rounded-lg bg-[#fafafa] text-[#212121] resize-none focus:outline-none focus:border-[#00aeea] transition-colors"
            />
          </div>

          {/* Submit */}
          <div className="flex justify-end">
            <button
              type="submit"
              className="flex items-center gap-2 bg-[#00aeea] text-white font-semibold text-base px-6 py-3 rounded-full hover:bg-[#0099d0] transition-colors"
            >
              Enviar
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M5.83334 14.1667L14.1667 5.83334M14.1667 5.83334H7.5M14.1667 5.83334V12.5"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </form>
      </div>
      </FadeIn>
    </section>
  );
}
