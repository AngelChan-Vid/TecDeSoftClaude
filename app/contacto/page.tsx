"use client";

import Header from "@/components/layout/Header";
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

const contactInfo = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z"/><circle cx="12" cy="10" r="3"/>
      </svg>
    ),
    label: "Dirección",
    value: "Calle 18 #103 x 23 y 25 Col. México, Mérida, Yuc.",
    href: "https://maps.google.com/?q=Tecnologico+de+Software+Merida",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.6 3.42 2 2 0 0 1 3.55 1.26h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.8a16 16 0 0 0 6.29 6.29l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z"/>
      </svg>
    ),
    label: "Teléfono",
    value: "999 286 6905",
    href: "tel:+529992866905",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 30 30" fill="none">
        <path d="M15 2.5C8.096 2.5 2.5 8.096 2.5 15c0 2.29.627 4.432 1.716 6.27L2.5 27.5l6.395-1.686A12.435 12.435 0 0 0 15 27.5c6.904 0 12.5-5.596 12.5-12.5S21.904 2.5 15 2.5Z" fill="currentColor"/>
      </svg>
    ),
    label: "WhatsApp",
    value: "999 484 9242",
    href: "https://api.whatsapp.com/send/?phone=5219994849242",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
      </svg>
    ),
    label: "Correo",
    value: "contacto@tecdesoftware.edu.mx",
    href: "mailto:contacto@tecdesoftware.edu.mx",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
      </svg>
    ),
    label: "Horarios",
    value: "Lun – Vie de 8:00 am a 6:00pm",
    href: null,
  },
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

        {/* Left — rounded gradient card */}
        <div className="relative lg:w-[46%] shrink-0 min-h-[560px] rounded-[48px] flex flex-col justify-end overflow-hidden" style={{ background: "linear-gradient(135deg, #01072a 0%, #033568 50%, #01072a 100%)" }}>

          {/* Content pinned to bottom */}
          <div className="relative z-10 p-8 lg:p-12 flex flex-col gap-6 pb-10">
            {/* Logo */}
            <img
              src="/shared/TecDeSw_Logo_White.png"
              alt="Tecnológico de Software"
              className="h-10 w-auto self-start"
            />

            <div className="flex flex-col gap-3">
              <h1 className="text-[clamp(28px,3vw,44px)] font-black text-white leading-[1.1]">
                Habla con nuestro<br />
                <span className="text-[#00aeea]">equipo de asesores</span>
              </h1>
              <p className="text-white/70 text-[15px] leading-relaxed max-w-[360px]">
                Estudia las carreras más demandadas y mejor pagadas en el Tecnológico de Software y haz realidad{" "}
                <span className="text-[#ffc000] font-semibold">#ElFuturoQueSueñas.</span>
              </p>
            </div>

            {/* Contact info list */}
            <ul className="flex flex-col gap-3.5">
              {contactInfo.map((item) => (
                <li key={item.label} className="flex items-start gap-3">
                  <span className="shrink-0 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-[#00aeea]">
                    {item.icon}
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[#00aeea] text-[10px] font-semibold tracking-widest uppercase">{item.label}</span>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="text-white/80 text-sm hover:text-white transition-colors"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span className="text-white/80 text-sm">{item.value}</span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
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
                  <a href="#" className="underline hover:text-[#212121] transition-colors">aviso de privacidad</a>.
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
