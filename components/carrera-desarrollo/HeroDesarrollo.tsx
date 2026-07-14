"use client";

import { useState } from "react";
import { Award, GraduationCap, Star } from "lucide-react";

const badges = [
  {
    title: "TRIPLE TITULACIÓN",
    description: (
      <>
        TSU
        <br />+<br />
        Licenciatura y Especialidad
      </>
    ),
  },
  {
    title: "MODELO DUAL",
    description: "Obtén experiencia profesional mientras estudias",
  },
  {
    title: "MODALIDAD",
    description: (
      <>
        Presencial
        <br />y Virtual
      </>
    ),
  },
];

const programas = ["Desarrollo de Software y Negocios Digitales", "Marketing Digital, Comunicación y Diseño"];
const aniosPrepa = ["1er año", "2do año", "3er año", "Ya terminé la preparatoria"];

const inputClass =
  "w-full h-11 px-4 border border-[#e0e0e0] rounded-xl bg-white text-[#212121] text-[15px] placeholder:text-[#bdbdbd] focus:outline-none focus:border-[#00aeea] focus:ring-2 focus:ring-[#00aeea]/20 transition-all";

function Ribbon({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`inline-flex items-center bg-[#00aeea] text-white font-semibold text-sm pl-5 pr-8 py-2.5 w-fit ${className}`}
      style={{ clipPath: "polygon(0 0, 88% 0, 100% 50%, 88% 100%, 0 100%)" }}
    >
      {children}
    </div>
  );
}

export default function HeroDesarrollo() {
  const [form, setForm] = useState({
    nombre: "",
    apellidos: "",
    telefono: "",
    email: "",
    programa: "Desarrollo de Software y Negocios Digitales",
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
          programa: "Desarrollo de Software y Negocios Digitales",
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
    <section className="relative overflow-hidden pt-[150px] pb-20 px-6">
      {/* Fondo navy con textura placeholder — TODO: sustituir por el asset de fondo definitivo */}
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(135deg, #01072a 0%, #033568 55%, #01072a 100%)" }}
      />
      <div
        className="absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative z-10 max-w-[1320px] mx-auto grid lg:grid-cols-2 gap-14 items-center">

        {/* Left — copy */}
        <div className="flex flex-col gap-6">
          <Ribbon>Carrera Triple Titulación en</Ribbon>

          <h1 className="text-[clamp(32px,4vw,52px)] font-black leading-[1.1] text-[#ffc000]">
            Desarrollo de Software y Negocios Digitales
          </h1>

          <div className="flex flex-col gap-4 max-w-[520px]">
            <p className="text-white/85 text-lg leading-relaxed">
              Conviértete en un profesional del desarrollo de software, la innovación y los
              negocios digitales, dominando el análisis, diseño y creación de proyectos
              tecnológicos de alto impacto.
            </p>
            <p className="text-white/85 text-lg leading-relaxed">
              Prepárate para transformar el mundo con soluciones digitales inteligentes.
            </p>
            <p className="text-white/60 text-sm">RVOE 299, 339, 340, 341, 300</p>
          </div>

          <Ribbon>Inicio: Septiembre 2026</Ribbon>

          <div className="grid grid-cols-3 gap-4 mt-4">
            {badges.map((b) => (
              <div key={b.title} className="flex flex-col items-center text-center gap-2">
                <span className="relative w-16 h-16 shrink-0 text-[#00aeea]">
                  <Award className="w-16 h-16" strokeWidth={1.5} fill="#01072a" fillOpacity={0.35} />
                  <GraduationCap
                    className="absolute w-6 h-6 text-white"
                    style={{ left: "50%", top: "33%", transform: "translate(-50%, -50%)" }}
                  />
                </span>
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-[#ffc000] text-[#ffc000]" />
                  ))}
                </div>
                <p className="text-white font-black text-xs tracking-wide">{b.title}</p>
                <p className="text-white/70 text-xs leading-snug">{b.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right — floating form card */}
        <div className="bg-white rounded-[32px] shadow-[0_30px_80px_-20px_rgba(1,7,42,0.5)] p-8 lg:p-10 flex flex-col gap-5">
          <span className="self-center flex items-center justify-center w-16 h-16 rounded-2xl bg-[#00aeea]">
            <GraduationCap className="w-8 h-8 text-white" />
          </span>

          <p className="text-center text-[#212121] text-[15px]">
            Últimas becas disponibles hasta del <span className="text-[#00aeea] font-bold">60%</span>
          </p>
          <h2 className="text-center text-[#01072a] text-2xl font-black leading-tight">
            ¡Descarga nuestro plan de estudios!
          </h2>

          {status === "success" ? (
            <div className="flex flex-col items-center gap-3 py-6 text-center">
              <div className="w-14 h-14 rounded-full bg-[#00aeea]/10 flex items-center justify-center">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#00aeea" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </div>
              <h3 className="text-lg font-black text-[#01072a]">¡Solicitud recibida!</h3>
              <p className="text-[#616161] text-sm max-w-[280px]">
                En breve te contactaremos con el plan de estudios y la información de becas.
              </p>
              <button
                onClick={() => setStatus("idle")}
                className="text-[#00aeea] text-sm font-semibold hover:underline"
              >
                Enviar otra solicitud
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
              <div className="grid grid-cols-2 gap-3.5">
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

              <div className="grid grid-cols-2 gap-3.5">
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
                  rows={3}
                  className="w-full px-4 py-2.5 border border-[#e0e0e0] rounded-xl bg-white text-[#212121] text-[15px] placeholder:text-[#bdbdbd] focus:outline-none focus:border-[#00aeea] focus:ring-2 focus:ring-[#00aeea]/20 transition-all resize-none"
                />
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
            </form>
          )}
        </div>

      </div>
    </section>
  );
}
