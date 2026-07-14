"use client";

import { useState } from "react";
import FadeIn from "@/components/ui/FadeIn";

const programas = ["Desarrollo de Software y Negocios Digitales", "Marketing Digital, Comunicación y Diseño"];
const aniosPrepa = ["1er año", "2do año", "3er año", "Ya terminé la preparatoria"];

const inputClass =
  "w-full h-11 px-4 border border-[#e0e0e0] rounded-xl bg-white text-[#212121] text-[15px] placeholder:text-[#bdbdbd] focus:outline-none focus:border-[#00aeea] focus:ring-2 focus:ring-[#00aeea]/20 transition-all";

export default function RegistroFinalMarketing() {
  const [form, setForm] = useState({
    nombre: "",
    apellidos: "",
    telefono: "",
    email: "",
    programa: "",
    anio_prepa: "",
    escuela: "",
    mensaje: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    const portalId = "23547754";
    const formId = "16cf9c42-c6cd-4bc0-a070-06ae989a7202";

    const payload = {
      fields: [
        { name: "firstname", value: form.nombre },
        { name: "lastname", value: form.apellidos },
        { name: "phone", value: form.telefono },
        { name: "email", value: form.email },
        { name: "carrera_de_interes", value: form.programa },
        { name: "que_ano_de_preparatoria_estas_cursando_", value: form.anio_prepa },
        // TODO: confirmar el nombre interno de esta propiedad en HubSpot antes de publicar.
        { name: "escuela_de_procedencia", value: form.escuela },
        { name: "message", value: form.mensaje },
      ],
      context: { pageUri: window.location.href, pageName: document.title },
    };

    try {
      const res = await fetch(
        `https://api.hsforms.com/submissions/v3/integration/submit/${portalId}/${formId}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      if (res.ok) {
        setStatus("success");
        setForm({
          nombre: "",
          apellidos: "",
          telefono: "",
          email: "",
          programa: "",
          anio_prepa: "",
          escuela: "",
          mensaje: "",
        });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="py-[100px] px-6 flex flex-col justify-center">
      <FadeIn>
        <div className="max-w-[1320px] mx-auto grid lg:grid-cols-2 gap-12 items-start">

          {/* Left — heading + form */}
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <h2 className="text-3xl font-black text-[#01072a]">¡Regístrate ahora!</h2>
              <p className="text-[#01072a]/80 text-base">
                Habrá becas y descuentos especiales para asistentes.
              </p>
              <p className="text-[#01072a] font-bold text-base">Cupo limitado.</p>
            </div>

            {status === "success" ? (
              <div className="flex flex-col items-center gap-4 py-16 text-center">
                <div className="w-16 h-16 rounded-full bg-[#00aeea]/10 flex items-center justify-center">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#00aeea" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </div>
                <h3 className="text-xl font-black text-[#01072a]">¡Registro recibido!</h3>
                <p className="text-[#616161] text-[15px] max-w-[300px]">
                  Gracias por registrarte. Uno de nuestros asesores se comunicará contigo pronto.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="text-[#00aeea] text-sm font-semibold hover:underline"
                >
                  Enviar otro registro
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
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
                      Número de teléfono de WhatsApp <span className="text-red-500">*</span>
                    </label>
                    <input type="tel" name="telefono" value={form.telefono} onChange={handleChange} required className={inputClass} />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-[#212121]">
                      Correo <span className="text-red-500">*</span>
                    </label>
                    <input type="email" name="email" value={form.email} onChange={handleChange} required className={inputClass} />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-[#212121]">
                    Programa <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <select name="programa" value={form.programa} onChange={handleChange} required className={`${inputClass} appearance-none pr-10`}>
                      <option value="">Selecciona un programa</option>
                      {programas.map((p) => <option key={p} value={p}>{p}</option>)}
                    </select>
                    <svg className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#9e9e9e]" width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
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

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-[#212121]">
                    Mensaje <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    name="mensaje"
                    value={form.mensaje}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full px-4 py-2.5 border border-[#e0e0e0] rounded-xl bg-white text-[#212121] text-[15px] placeholder:text-[#bdbdbd] focus:outline-none focus:border-[#00aeea] focus:ring-2 focus:ring-[#00aeea]/20 transition-all resize-none"
                  />
                </div>

                {status === "error" && (
                  <p className="text-red-500 text-sm text-center">Ocurrió un error. Por favor intenta de nuevo.</p>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="mt-2 w-fit px-8 h-12 bg-[#00aeea] hover:bg-[#009fd4] text-white font-semibold text-[15px] rounded-xl flex items-center justify-center gap-2 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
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
              </form>
            )}
          </div>

          {/* Right — photo */}
          <div className="hidden lg:flex w-full h-full min-h-[400px] rounded-[24px] overflow-hidden bg-[#f0f0f0] items-center justify-center">
            <span className="text-[#212121]/20 text-sm">imagen</span>
          </div>

        </div>
      </FadeIn>
    </section>
  );
}
