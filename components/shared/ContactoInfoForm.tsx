"use client";

import { useState } from "react";
import { submitHubspotForm } from "@/lib/hubspot";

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

const HOME_FORM_ID = "3d83b9e5-dc4f-4340-83c7-f3b81a8e66ce";

const inputClass =
  "h-10 px-3 py-2 border-2 border-[#e0e0e0] rounded-lg bg-[#fafafa] text-[#212121] focus:outline-none focus:border-[#00aeea] transition-colors";

export default function ContactoInfoForm() {
  const [form, setForm] = useState({
    nombre: "",
    apellidos: "",
    telefono: "",
    email: "",
    programa: "",
    anio_prepa: "",
    escuela: "",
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

    try {
      const ok = await submitHubspotForm(
        [
          { name: "firstname", value: form.nombre },
          { name: "lastname", value: form.apellidos },
          { name: "hs_whatsapp_phone_number", value: form.telefono },
          { name: "email", value: form.email },
          { name: "programa", value: form.programa },
          { name: "que_ano_de_preparatoria_estas_cursando_", value: form.anio_prepa },
          { name: "indica_cual_es_tu_escuela_de_procedencia", value: form.escuela },
        ],
        HOME_FORM_ID
      );

      if (ok) {
        setStatus("success");
        setForm({ nombre: "", apellidos: "", telefono: "", email: "", programa: "", anio_prepa: "", escuela: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="flex flex-col items-center gap-4 py-16 text-center">
        <div className="w-16 h-16 rounded-full bg-[#00aeea]/10 flex items-center justify-center">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#00aeea" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </div>
        <h3 className="text-xl font-black text-[#01072a]">¡Gracias!</h3>
        <p className="text-[#616161] text-[15px] max-w-[300px]">
          Nos pondremos en contacto contigo pronto.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="text-[#00aeea] text-sm font-semibold hover:underline"
        >
          Enviar otro mensaje
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-5 w-full"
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
            className={inputClass}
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
            className={inputClass}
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
            className={inputClass}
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
            className={inputClass}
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
            className={`w-full appearance-none pr-10 ${inputClass}`}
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

      {/* Año de preparatoria */}
      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-[#212121]">
          ¿Qué año de preparatoria estás cursando? <span className="text-red-600">*</span>
        </label>
        <div className="relative">
          <select
            name="anio_prepa"
            value={form.anio_prepa}
            onChange={handleChange}
            required
            className={`w-full appearance-none pr-10 ${inputClass}`}
          >
            <option value="">Selecciona</option>
            {aniosPrepa.map((a) => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>
          <svg className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#212121]" width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>

      {/* Escuela de procedencia */}
      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-[#212121]">
          Indica cuál es tu escuela de procedencia <span className="text-red-600">*</span>
        </label>
        <input
          type="text"
          name="escuela"
          value={form.escuela}
          onChange={handleChange}
          required
          className={inputClass}
        />
      </div>

      {/* Submit */}
      <div className="flex flex-col gap-3">
        {status === "error" && (
          <p className="text-red-500 font-semibold text-base text-center">
            Ocurrió un error. Por favor intenta de nuevo.
          </p>
        )}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={status === "loading"}
            className="flex items-center gap-2 bg-[#00aeea] text-white font-semibold text-base px-6 py-3 rounded-full hover:bg-[#0099d0] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {status === "loading" ? "Enviando..." : "Enviar"}
            {status !== "loading" && (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path
                  d="M5.83334 14.1667L14.1667 5.83334M14.1667 5.83334H7.5M14.1667 5.83334V12.5"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </button>
        </div>
        <p className="text-[#9e9e9e] text-xs text-center leading-relaxed">
          Al enviar este formulario aceptas nuestro{" "}
          <a href="/aviso-de-privacidad" className="underline hover:text-[#212121] transition-colors">aviso de privacidad</a>.
        </p>
      </div>
    </form>
  );
}
