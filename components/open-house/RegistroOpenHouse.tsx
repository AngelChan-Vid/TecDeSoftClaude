"use client";

import { useState } from "react";
import FadeIn from "@/components/ui/FadeIn";
import CountdownOpenHouse from "./CountdownOpenHouse";
import { EVENT } from "./eventConfig";

const programas = [
  "Desarrollo de Software y Negocios Digitales",
  "Marketing Digital, Comunicación y Diseño",
];

const inputClass =
  "w-full h-11 px-4 border border-[#e0e0e0] rounded-xl bg-white text-[#212121] text-[15px] placeholder:text-[#bdbdbd] focus:outline-none focus:border-[#00aeea] focus:ring-2 focus:ring-[#00aeea]/20 transition-all";

export default function RegistroOpenHouse() {
  const [form, setForm] = useState({
    nombre: "",
    apellidos: "",
    telefono: "",
    email: "",
    programa: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    const portalId = "23547754";
    const formId = "d520d19d-f54e-4178-a9ee-dde87176b744";

    const payload = {
      fields: [
        { name: "firstname", value: form.nombre },
        { name: "lastname", value: form.apellidos },
        { name: "phone", value: form.telefono },
        { name: "email", value: form.email },
        { name: "carrera_de_interes", value: form.programa },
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
        setForm({ nombre: "", apellidos: "", telefono: "", email: "", programa: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="registro" className="py-[100px] px-6 scroll-mt-24">
      <FadeIn>
        <div className="max-w-[1320px] mx-auto flex flex-col lg:flex-row items-stretch gap-10">

          {/* Left — heading + countdown + info card */}
          <div className="lg:w-[480px] shrink-0">
            <div
              className="relative rounded-[48px] flex flex-col justify-center overflow-hidden h-full"
              style={{ background: "linear-gradient(135deg, #01072a 0%, #033568 50%, #01072a 100%)" }}
            >
              <div className="relative z-10 p-8 lg:p-12 flex flex-col gap-6">
                <span className="inline-flex bg-[#ffc000] text-[#212121] text-sm font-medium px-4 py-2 rounded-full w-fit">
                  ¡Últimos lugares!
                </span>
                <div className="flex flex-col gap-3">
                  <h2 className="text-[clamp(28px,3vw,44px)] font-black text-white leading-[1.1]">
                    ¡Regístrate<br /><span className="text-[#00aeea]">ahora!</span>
                  </h2>
                  <p className="text-white/70 text-[15px] leading-relaxed max-w-[360px]">
                    Ven a conocer el campus, resuelve tus dudas y accede a becas y descuentos exclusivos
                    que solo se revelarán ese día. Cupo limitado.
                  </p>
                </div>

                <CountdownOpenHouse />

                <div className="flex flex-col gap-2 pt-2 border-t border-white/10">
                  <p className="text-white/80 text-sm">
                    {EVENT.dayLabel} {EVENT.dateLabel} · {EVENT.time}
                  </p>
                  <p className="text-white/60 text-sm">{EVENT.address}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right — form */}
          <div className="flex-1">
            {status === "success" ? (
              <div className="h-full flex flex-col items-center justify-center gap-4 py-16 text-center">
                <div className="w-16 h-16 rounded-full bg-[#00aeea]/10 flex items-center justify-center">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#00aeea" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </div>
                <h3 className="text-xl font-black text-[#01072a]">¡Registro recibido!</h3>
                <p className="text-[#616161] text-[15px] max-w-[300px]">
                  Gracias por registrarte al Open House. Te contactaremos con los detalles del evento.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="text-[#00aeea] text-sm font-semibold hover:underline"
                >
                  Registrar a alguien más
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <p className="text-[#212121] text-lg leading-relaxed">
                  Habrá becas y descuentos especiales para asistentes. <strong>Cupo limitado.</strong>
                </p>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-[#212121]">
                      Nombre <span className="text-red-500">*</span>
                    </label>
                    <input type="text" name="nombre" value={form.nombre} onChange={handleChange} placeholder="Juan" required className={inputClass} />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-[#212121]">
                      Apellido <span className="text-red-500">*</span>
                    </label>
                    <input type="text" name="apellidos" value={form.apellidos} onChange={handleChange} placeholder="García" required className={inputClass} />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-[#212121]">
                      WhatsApp <span className="text-red-500">*</span>
                    </label>
                    <input type="tel" name="telefono" value={form.telefono} onChange={handleChange} placeholder="999 000 0000" required className={inputClass} />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-[#212121]">
                      Email <span className="text-red-500">*</span>
                    </label>
                    <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="juan@email.com" required className={inputClass} />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-[#212121]">
                    Programa de interés <span className="text-red-500">*</span>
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

                {status === "error" && (
                  <p className="text-red-500 text-sm text-center">Ocurrió un error. Por favor intenta de nuevo.</p>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="mt-2 w-full h-12 bg-[#01072a] hover:bg-[#033568] text-white font-semibold text-[15px] rounded-xl flex items-center justify-center gap-2 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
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
                    <>
                      Aparta tu lugar, es gratis
                      <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                        <path d="M5.83 14.17L14.17 5.83M14.17 5.83H7.5M14.17 5.83V12.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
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
      </FadeIn>
    </section>
  );
}
