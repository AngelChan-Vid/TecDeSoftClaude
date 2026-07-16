"use client";

import { useState } from "react";
import Modal from "@/components/ui/Modal";
import { submitHubspotForm, HUBSPOT_FORM_ID_GENERAL } from "@/lib/hubspot";

const aniosPrepa = [
  "1er año",
  "2do año",
  "3er año",
  "Ya terminé la preparatoria",
];

const inputClass =
  "h-10 px-3 py-2 border-2 border-[#e0e0e0] rounded-lg bg-[#fafafa] text-[#212121] focus:outline-none focus:border-[#00aeea] transition-colors";

export default function DescargaPlanModal({
  open,
  onClose,
  programa,
  pdfUrl,
  formId = HUBSPOT_FORM_ID_GENERAL,
}: {
  open: boolean;
  onClose: () => void;
  programa: string;
  pdfUrl: string;
  formId?: string;
}) {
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
          { name: "programa", value: programa },
          { name: "que_ano_de_preparatoria_estas_cursando_", value: form.anio_prepa },
          { name: "indica_cual_es_tu_escuela_de_procedencia", value: form.escuela },
        ],
        formId
      );

      if (ok) {
        setStatus("success");
        window.open(pdfUrl, "_blank", "noopener,noreferrer");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const handleClose = () => {
    onClose();
    setStatus("idle");
    setForm({ nombre: "", apellidos: "", telefono: "", email: "", anio_prepa: "", escuela: "" });
  };

  return (
    <Modal open={open} onClose={handleClose}>
      <div className="flex flex-col gap-6 p-8">
        <div className="flex flex-col gap-2">
          <span className="inline-flex self-start bg-[#ffc000] text-[#212121] text-sm font-semibold px-4 py-1.5 rounded-full">
            Plan de estudios
          </span>
          <h2 className="text-[clamp(24px,3vw,32px)] font-black text-[#01072a] leading-[1.1]">
            Descarga el plan de estudios
          </h2>
          <p className="text-[#616161] text-[15px] leading-relaxed">
            Completa tus datos y accede al plan de estudios completo de {programa}.
          </p>
        </div>

        {status === "success" ? (
          <div className="flex flex-col items-center gap-4 py-10 text-center">
            <div className="w-16 h-16 rounded-full bg-[#00aeea]/10 flex items-center justify-center">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#00aeea" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </div>
            <h3 className="text-xl font-black text-[#01072a]">¡Listo!</h3>
            <p className="text-[#616161] text-[15px] max-w-[320px]">
              Tu plan de estudios se abrió en una pestaña nueva. Si no se abrió automáticamente,{" "}
              <a href={pdfUrl} target="_blank" rel="noopener noreferrer" className="text-[#00aeea] font-semibold hover:underline">
                haz clic aquí
              </a>
              .
            </p>
            <button
              onClick={handleClose}
              className="text-[#00aeea] text-sm font-semibold hover:underline"
            >
              Cerrar
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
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
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-[#212121]">
                  Apellidos <span className="text-red-600">*</span>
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

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-[#212121]">
                  WhatsApp <span className="text-red-600">*</span>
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
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-[#212121]">
                  Email <span className="text-red-600">*</span>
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
                <svg className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#212121]" width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>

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

            {status === "error" && (
              <p className="text-red-500 text-sm text-center">Ocurrió un error. Por favor intenta de nuevo.</p>
            )}

            <button
              type="submit"
              disabled={status === "loading"}
              className="mt-2 w-full h-12 bg-[#00aeea] hover:bg-[#0099d0] text-white font-semibold text-[15px] rounded-full flex items-center justify-center gap-2 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === "loading" ? "Enviando..." : "Descargar plan de estudios"}
              {status !== "loading" && (
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                  <path d="M5.83 14.17L14.17 5.83M14.17 5.83H7.5M14.17 5.83V12.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </button>

            <p className="text-[#9e9e9e] text-xs text-center leading-relaxed">
              Al enviar este formulario aceptas nuestro{" "}
              <a href="/aviso-de-privacidad" className="underline hover:text-[#212121] transition-colors">aviso de privacidad</a>.
            </p>
          </form>
        )}
      </div>
    </Modal>
  );
}
