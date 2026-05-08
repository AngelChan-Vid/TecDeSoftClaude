"use client";

import Header from "@/components/layout/Header";
import ContactInfoCard from "@/components/ui/ContactInfoCard";
import { useState } from "react";

const programas = [
  "Desarrollo de Software y Negocios Digitales",
  "Marketing Digital, Comunicación y Diseño",
];

const aniosPrepa = [
  "1er año",
  "2do año",
  "3er año",
  "Ya terminé la preparatoria",
];


export default function ContactoPage() {
  const [form, setForm] = useState({
    nombre: "",
    apellidos: "",
    telefono: "",
    email: "",
    programa: "",
    anio_prepa: "",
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
        setForm({ nombre: "", apellidos: "", telefono: "", email: "", programa: "", anio_prepa: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const inputClass =
    "w-full h-11 px-4 border border-[#e0e0e0] rounded-xl bg-white text-[#212121] text-[15px] placeholder:text-[#bdbdbd] focus:outline-none focus:border-[#00aeea] focus:ring-2 focus:ring-[#00aeea]/20 transition-all";

  return (
    <main className="min-h-screen bg-[#f0f0f0]">
      <Header />

      {/* Centered card layout */}
      <div className="flex items-center justify-center min-h-screen px-6 py-10" style={{ paddingTop: "136px" }}>
        <div className="flex flex-col lg:flex-row gap-5 w-full max-w-[1360px] items-stretch">

        {/* Left — contact info card */}
        <div className="lg:w-[46%] shrink-0 min-h-[560px]">
          <ContactInfoCard />
        </div>

        {/* Right — rounded form card */}
        <div className="flex-1 flex items-center justify-center px-10 py-10 bg-[#f0f0f0] rounded-[48px] overflow-y-auto">
          <div className="w-full max-w-[480px] flex flex-col gap-7">

            {/* Header */}
            <div className="flex flex-col gap-3">
              <span className="inline-flex self-start bg-[#ffc000] text-[#212121] text-sm font-semibold px-4 py-1.5 rounded-full">
                Conviértete en un líder digital
              </span>
              <h2 className="text-[clamp(28px,3vw,40px)] font-black text-[#01072a] leading-[1.1]">
                Solicita información
              </h2>
              <p className="text-[#616161] text-[15px] leading-relaxed">
                Compártenos tus datos y a la brevedad uno de nuestros asesores educativos se pondrá en contacto contigo.
              </p>
            </div>

            {/* Form */}
            {status === "success" ? (
              <div className="flex flex-col items-center gap-4 py-16 text-center">
                <div className="w-16 h-16 rounded-full bg-[#00aeea]/10 flex items-center justify-center">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#00aeea" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5"/>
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
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">

                {/* Row: Nombre / Apellido */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-[#212121]">
                      Nombre <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="nombre"
                      value={form.nombre}
                      onChange={handleChange}
                      placeholder="Juan"
                      required
                      className={inputClass}
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-[#212121]">
                      Apellido <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="apellidos"
                      value={form.apellidos}
                      onChange={handleChange}
                      placeholder="García"
                      required
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Row: Teléfono / Email */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-[#212121]">
                      WhatsApp <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      name="telefono"
                      value={form.telefono}
                      onChange={handleChange}
                      placeholder="999 000 0000"
                      required
                      className={inputClass}
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-[#212121]">
                      Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="juan@email.com"
                      required
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Programa */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-[#212121]">
                    Programa de interés <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <select
                      name="programa"
                      value={form.programa}
                      onChange={handleChange}
                      required
                      className={`${inputClass} appearance-none pr-10`}
                    >
                      <option value="">Selecciona un programa</option>
                      {programas.map((p) => (
                        <option key={p} value={p}>{p}</option>
                      ))}
                    </select>
                    <svg className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#9e9e9e]" width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>

                {/* Año prepa */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-[#212121]">
                    ¿Qué año de preparatoria estás cursando? <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <select
                      name="anio_prepa"
                      value={form.anio_prepa}
                      onChange={handleChange}
                      required
                      className={`${inputClass} appearance-none pr-10`}
                    >
                      <option value="">Selecciona</option>
                      {aniosPrepa.map((a) => (
                        <option key={a} value={a}>{a}</option>
                      ))}
                    </select>
                    <svg className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#9e9e9e]" width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>

                {status === "error" && (
                  <p className="text-red-500 text-sm text-center">
                    Ocurrió un error. Por favor intenta de nuevo.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="mt-2 w-full h-12 bg-[#01072a] hover:bg-[#033568] text-white font-semibold text-[15px] rounded-xl flex items-center justify-center gap-2 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === "loading" ? (
                    <>
                      <svg className="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3"/>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/>
                      </svg>
                      Enviando...
                    </>
                  ) : (
                    <>
                      Enviar solicitud
                      <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                        <path d="M5.83 14.17L14.17 5.83M14.17 5.83H7.5M14.17 5.83V12.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </>
                  )}
                </button>

                <p className="text-[#9e9e9e] text-xs text-center leading-relaxed">
                  Al enviar este formulario aceptas nuestro{" "}
                  <a href="/aviso-de-privacidad" className="underline hover:text-[#212121] transition-colors">aviso de privacidad</a>.
                </p>
              </form>
            )}
          </div>
        </div>

        </div>
      </div>
    </main>
  );
}
