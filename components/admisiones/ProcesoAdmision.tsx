"use client";

import { useState } from "react";
import FadeIn from "@/components/ui/FadeIn";

const etapas = [
  {
    number: "01",
    title: "Asegura tu lugar",
    subtitle: "ETAPA 1",
    summary: "Inscríbete ahora y aparta tu lugar en el Tecnológico de Software.",
    detail: (
      <p>
        Debido a nuestro Modelo Educativo Innovador y Disruptivo, único en su tipo en México,
        nuestro cupo es limitado. <strong>Inscríbete ahora y aparta tu lugar.</strong>
      </p>
    ),
  },
  {
    number: "02",
    title: "Regístrate al Examen de Diagnóstico",
    subtitle: "ETAPA 2",
    summary: "Del 6 de enero al 25 de mayo. No se requiere puntaje mínimo.",
    detail: (
      <div className="flex flex-col gap-4 text-[#212121] leading-relaxed">
        <p>
          <strong>¡No se requiere puntaje mínimo!</strong> Su propósito es realizar un diagnóstico
          de los conocimientos en matemáticas e informática de los aspirantes.
        </p>
        <p><strong>Periodo de registro:</strong> Del 6 de enero al 25 de mayo.</p>
        <p className="font-semibold mt-2">Documentación requerida:</p>
        <ol className="list-decimal pl-5 flex flex-col gap-2">
          <li>
            Comprobante de depósito de derecho al examen de diagnóstico y proceso de
            matriculación por <strong>$700.00 MXN</strong>. Banco BANORTE, cuenta 1201021719,
            Clabe 072 910 012010217193 a nombre de CAPACITI SCP. (PDF, máx. 1MB)
          </li>
          <li>
            Certificado de estudios completos de bachillerato, o constancia de estudios con
            fotografía, firmada y sellada, con promedio general. (PDF, máx. 1MB)
          </li>
          <li>
            Fotografía a color con fondo blanco, acabado mate. Reciente, solo rostro de frente,
            cabeza descubierta, sin accesorios. Formato JPEG, 480×640 px, máx. 200 KB.
          </li>
        </ol>
        <p className="text-sm text-[#212121]/60 mt-2">
          Recibirás la validación de documentos vía correo electrónico en un máximo de 3 días hábiles.
          Después de la validación, deberás ingresar al sistema para llenar el cuestionario
          socioeconómico y generar tu Ficha de Registro y Pase de acceso al examen.
        </p>
      </div>
    ),
  },
  {
    number: "03",
    title: "Presenta el Examen de Diagnóstico",
    subtitle: "ETAPA 3",
    summary: "Sábado 30 de mayo. Registrados del 6 de enero al 25 de mayo.",
    detail: (
      <div className="flex flex-col gap-4 text-[#212121] leading-relaxed">
        <p>
          Deberás presentar el examen en la fecha que corresponde al periodo de registro
          seleccionado en la Etapa 2.
        </p>
        <p><strong>Fecha:</strong> Sábado 30 de mayo (registrados del 6 de enero al 25 de mayo).</p>
        <p className="font-semibold mt-2">Documentos que deberás llevar el día del examen:</p>
        <ul className="list-disc pl-5 flex flex-col gap-2">
          <li>Ficha de registro (generada por el sistema)</li>
          <li>Recibo de pago de derecho a examen de diagnóstico y proceso de matriculación</li>
          <li>Pase al examen de diagnóstico (generado por el sistema)</li>
          <li>Identificación oficial con fotografía: INE/IFE, Cartilla Militar, Pasaporte o credencial escolar</li>
          <li>Lápiz del número 2 o 2½, borrador blanco y sacapuntas</li>
        </ul>
      </div>
    ),
  },
  {
    number: "04",
    title: "Proceso de matriculación",
    subtitle: "ETAPA 4",
    summary: "Nuestro Departamento de Admisiones te guiará para finalizar el proceso de ingreso.",
    detail: (
      <div className="flex flex-col gap-4 text-[#212121] leading-relaxed">
        <p>
          Nuestro Departamento de Admisiones y Control Escolar está listo para guiarte para
          finalizar el proceso de ingreso y te conviertas en estudiante del Tecnológico de Software.
        </p>
        <p className="font-semibold mt-2">Documentación requerida (original y 2 copias):</p>
        <ul className="list-disc pl-5 flex flex-col gap-2">
          <li>Certificado completo de bachillerato con legalización de firmas (o constancia si está en trámite)</li>
          <li>Comprobante de depósito de inscripción anual — Banco BANORTE, cuenta 1201021719, Clabe 072 910 012010217193 a nombre de CAPACITI SCP</li>
          <li>Comprobante de depósito por concepto de Seguro, pago anual de <strong>$400.00 MXN</strong></li>
          <li>Acta de nacimiento</li>
          <li>CURP (descarga en consultas.curp.gob.mx)</li>
          <li>Ficha de registro (generada por el sistema)</li>
          <li>Copia de identificación oficial (INE/IFE, Pasaporte o Cartilla de Servicio Militar)</li>
          <li>Formato de código de ética firmado</li>
          <li>Formato de autorización para uso de imagen personal</li>
        </ul>
        <p className="text-sm text-[#212121]/60 mt-2">
          Nota: En caso de cancelación, la cuota pagada por inscripción es devolutiva: íntegra si
          se cancela con 2 meses de anticipación; menos el 30% por gastos administrativos si se
          cancela después.
        </p>
      </div>
    ),
  },
  {
    number: "05",
    title: "¡Ya eres parte del Tecnológico de Software!",
    subtitle: "ETAPA 5",
    summary: "Iniciamos ciclo escolar el 2 de septiembre 2024.",
    detail: (
      <div className="flex flex-col gap-4 text-[#212121] leading-relaxed">
        <p className="text-lg font-black text-[#00aeea]">
          ¡Felicidades! Ya eres parte del Tecnológico de Software.
        </p>
        <p>Iniciamos ciclo escolar el <strong>2 de septiembre 2024</strong>.</p>
        <p>
          Dudas sobre el proceso de admisión al correo:{" "}
          <a href="mailto:admisiones@tecdesoftware.edu.mx" className="text-[#00aeea] hover:underline">
            admisiones@tecdesoftware.edu.mx
          </a>
        </p>
      </div>
    ),
  },
];

export default function ProcesoAdmision() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="proceso" className="py-[100px] px-6">
      <FadeIn>
        <div className="max-w-[1320px] mx-auto flex flex-col gap-10">

          {/* Header */}
          <div className="flex flex-col gap-5 items-start max-w-[760px]">
            <span className="inline-flex bg-[#ffc000] text-[#212121] text-base px-4 py-2 rounded-full">
              Proceso de admisión
            </span>
            <h2 className="text-[clamp(40px,5vw,64px)] font-black leading-[1.1] text-[#01072a]">
              Tu camino para{" "}
              <span className="text-[#00aeea]">ingresar al TecDeSw</span>
            </h2>
            <p className="text-xl text-[#212121] leading-relaxed">
              Sigue estos 5 pasos para asegurar tu lugar en nuestra comunidad.
            </p>
          </div>

          {/* Steps accordion */}
          <div className="flex flex-col gap-4">
            {etapas.map((e, i) => {
              const isOpen = open === i;
              return (
                <div
                  key={i}
                  className="rounded-[20px] overflow-hidden bg-[#f5f5f5] shadow-[10px_10px_30px_0px_rgba(189,189,189,0.4),-10px_-10px_30px_0px_#f5f5f5]"
                >
                  <button
                    className="w-full flex items-center gap-5 p-6 text-left"
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    <span className="text-[clamp(32px,4vw,56px)] font-black text-[#00aeea]/20 leading-none shrink-0 w-[60px]">
                      {e.number}
                    </span>
                    <div className="flex flex-col gap-1 flex-1">
                      <span className="text-xs font-semibold text-[#00aeea] uppercase tracking-widest">
                        {e.subtitle}
                      </span>
                      <span className="text-[clamp(16px,2vw,20px)] font-black text-[#01072a] leading-tight">
                        {e.title}
                      </span>
                      {!isOpen && (
                        <span className="text-sm text-[#212121]/60 mt-1">{e.summary}</span>
                      )}
                    </div>
                    <svg
                      width="24" height="24" viewBox="0 0 24 24" fill="none"
                      className={`shrink-0 text-[#00aeea] transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                    >
                      <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>

                  {/* Expandable content */}
                  <div
                    className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-6 pb-6 pl-[calc(60px+20px+24px)] text-base">
                        {e.detail}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </FadeIn>
    </section>
  );
}
