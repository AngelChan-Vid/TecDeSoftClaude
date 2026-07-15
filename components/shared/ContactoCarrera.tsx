"use client";

import { useState } from "react";
import FadeIn from "@/components/ui/FadeIn";
import { submitHubspotForm } from "@/lib/hubspot";

const aniosPrepa = ["1er año", "2do año", "3er año", "Ya terminé la preparatoria"];

const inputClass =
  "w-full h-11 px-4 border border-[#e0e0e0] rounded-xl bg-white text-[#212121] text-[15px] placeholder:text-[#bdbdbd] focus:outline-none focus:border-[#00aeea] focus:ring-2 focus:ring-[#00aeea]/20 transition-all";

export default function ContactoCarrera({ formId }: { formId: string }) {
  const [form, setForm] = useState({
    nombre: "",
    apellidos: "",
    telefono: "",
    email: "",
    anio_prepa: "",
    escuela: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const ok = await submitHubspotForm(
        [
          { name: "firstname", value: form.nombre },
          { name: "lastname", value: form.apellidos },
          { name: "hs_whatsapp_phone_number", value: form.telefono },
          { name: "email", value: form.email },
          { name: "que_ano_de_preparatoria_estas_cursando_", value: form.anio_prepa },
          { name: "indica_cual_es_tu_escuela_de_procedencia", value: form.escuela },
        ],
        formId
      );
      if (ok) {
        setStatus("success");
        setForm({ nombre: "", apellidos: "", telefono: "", email: "", anio_prepa: "", escuela: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contacto" className="py-[100px] px-6 flex flex-col justify-center">
      <FadeIn>
        <div className="max-w-[874px] mx-auto flex flex-col gap-10 items-center">
          <div className="flex flex-col gap-3 items-center text-center">
            <h2 className="text-[clamp(28px,3.5vw,44px)] font-black text-[#01072a] leading-[1.1]">
              ¡Sé parte de la Comunidad <span className="text-[#00aeea]">#TecDeSoftware</span>!
            </h2>
            <p className="text-[#616161] text-lg leading-relaxed max-w-[650px]">
              Si tienes dudas sobre nuestra oferta educativa, ¡escríbenos! Estamos para ayudarte a
              tomar la decisión más importante de tu vida.
            </p>
          </div>

          {status === "success" ? (
            <div className="flex flex-col items-center gap-4 py-16 text-center">
              <div className="w-16 h-16 rounded-full bg-[#00aeea]/10 flex items-center justify-center">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#00aeea" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </div>
              <h3 className="text-xl font-black text-[#01072a]">¡Mensaje recibido!</h3>
              <p className="text-[#616161] text-[15px] max-w-[300px]">
                Gracias por contactarnos. Uno de nuestros asesores se comunicará contigo pronto.
              </p>
              <button
                onClick={() => setStatus("idle")}
                className="text-[#00aeea] text-sm font-semibold hover:underline"
              >
                Enviar otro mensaje
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-[#212121]">
                    Nombre <span className="text-red-500">*</span>
                  </label>
                  <input type="text" name="nombre" value={form.nombre} onChange={handleChange} required className={inputClass} />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-[#212121]">
                    Apellido <span className="text-red-500">*</span>
                  </label>
                  <input type="text" name="apellidos" value={form.apellidos} onChange={handleChange} required className={inputClass} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-[#212121]">
                    WhatsApp <span className="text-red-500">*</span>
                  </label>
                  <input type="tel" name="telefono" value={form.telefono} onChange={handleChange} required className={inputClass} />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-[#212121]">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input type="email" name="email" value={form.email} onChange={handleChange} required className={inputClass} />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-[#212121]">
                  ¿Qué año de preparatoria estás cursando? <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select name="anio_prepa" value={form.anio_prepa} onChange={handleChange} required className={`${inputClass} appearance-none pr-10`}>
                    <option value="">Selecciona</option>
                    {aniosPrepa.map((a) => <option key={a} value={a}>{a}</option>)}
                  </select>
                  <svg className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#9e9e9e]" width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-[#212121]">
                  Indica cuál es tu escuela de procedencia <span className="text-red-500">*</span>
                </label>
                <input type="text" name="escuela" value={form.escuela} onChange={handleChange} required className={inputClass} />
              </div>

              {status === "error" && (
                <p className="text-red-500 text-sm text-center">Ocurrió un error. Por favor intenta de nuevo.</p>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="mt-2 w-full h-12 bg-[#00aeea] hover:bg-[#009fd4] text-white font-semibold text-[15px] rounded-xl flex items-center justify-center gap-2 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === "loading" ? (
                  <>
                    <svg className="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                    </svg>
                    Enviando...
                  </>
                ) : (
                  "Enviar"
                )}
              </button>

              <p className="text-[#9e9e9e] text-xs text-center leading-relaxed">
                Al enviar este formulario aceptas nuestro{" "}
                <a href="/aviso-de-privacidad" className="underline hover:text-[#212121] transition-colors">aviso de privacidad</a>.
              </p>
            </form>
          )}
        </div>
      </FadeIn>
    </section>
  );
}
