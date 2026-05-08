"use client";

import { useState } from "react";
import FadeIn from "@/components/ui/FadeIn";

const pasos = [
  {
    num: "01",
    titulo: "Pago de inscripción",
    resumen: "Completa el pago de inscripción y solicita el formato de beca.",
    detalle: (
      <p className="text-[#424242] text-[15px] leading-relaxed">
        Una vez que hayas realizado el pago de tu inscripción, asegúrate de completar la solicitud
        de beca con nuestro departamento de Control Escolar.
      </p>
    ),
  },
  {
    num: "02",
    titulo: "Entrega de documentación",
    resumen: "Entrega tu solicitud junto con todos los documentos requeridos.",
  },
  {
    num: "03",
    titulo: "Evaluación del Comité",
    resumen: "El Comité evalúa tu solicitud en un plazo de 5 días hábiles.",
    detalle: (
      <p className="text-[#424242] text-[15px] leading-relaxed">
        Los resultados a las solicitudes se darán a conocer <strong>5 días hábiles</strong> después
        de cada sesión del Comité, según la fecha en que entregaste la solicitud completa.
      </p>
    ),
  },
  {
    num: "04",
    titulo: "¡Inicia con tu beca!",
    resumen: "Recibe el resultado y comienza tu ciclo escolar con apoyo económico.",
    detalle: (
      <p className="text-[#424242] text-[15px] leading-relaxed">
        ¡Inicia tu ciclo escolar con una beca! Aprovecha la oportunidad de estudiar las Carreras
        más demandadas y mejor pagadas en el Tecnológico de Software.
      </p>
    ),
  },
];

function DocumentacionModal({ onClose }: { onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4 py-8 bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative bg-white rounded-[32px] w-full max-w-[720px] max-h-[85vh] overflow-y-auto p-8 lg:p-10 flex flex-col gap-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#f5f5f5] flex items-center justify-center hover:bg-[#e0e0e0] transition-colors"
          aria-label="Cerrar"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M18 6L6 18M6 6L18 18" stroke="#424242" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>

        <h3 className="text-[clamp(18px,2vw,24px)] font-black text-[#01072a] pr-8">
          Documentación para solicitud de Beca
        </h3>

        {/* Académica */}
        <div className="flex flex-col gap-4">
          <h4 className="text-base font-black text-[#01072a]">En caso de aplicar a Beca Académica:</h4>
          <ul className="flex flex-col gap-3">
            <li className="flex flex-col gap-1.5">
              <span className="flex items-start gap-2 text-sm text-[#424242] leading-relaxed">
                <span className="shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-[#00aeea]" />
                Certificado de estudios:
              </span>
              <ul className="pl-5 flex flex-col gap-1.5">
                {[
                  "Certificado completo de estudios de bachillerato/licenciatura según sea el caso (para nuevo ingreso).",
                  "Certificado parcial de estudios del cuatrimestre anterior cursado del Tecnológico de Software (alumnos regulares del TSW).",
                ].map((d, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-[#616161] leading-relaxed">
                    <span className="shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full border border-[#00aeea]" />
                    {d}
                  </li>
                ))}
              </ul>
            </li>
            <li className="flex flex-col gap-1.5">
              <span className="flex items-start gap-2 text-sm text-[#424242] leading-relaxed">
                <span className="shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-[#00aeea]" />
                En caso de no haber concluido aún los estudios:
              </span>
              <ul className="pl-5 flex flex-col gap-1.5">
                <li className="flex items-start gap-2 text-sm text-[#616161] leading-relaxed">
                  <span className="shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full border border-[#00aeea]" />
                  Constancia de estudios de bachillerato/licenciatura según sea el caso, con el promedio general acumulado (para nuevo ingreso).
                </li>
              </ul>
            </li>
            {[
              "Comprobante de domicilio (recibo de luz o agua no mayor a tres meses).",
              "Copia de identificación oficial vigente con fotografía.",
            ].map((d, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-[#424242] leading-relaxed">
                <span className="shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-[#00aeea]" />
                {d}
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-[#eeeeee]" />

        {/* Socioeconómica */}
        <div className="flex flex-col gap-4">
          <h4 className="text-base font-black text-[#01072a]">En caso de aplicar a Beca Socioeconómica:</h4>
          <ul className="flex flex-col gap-3">
            {[
              "Comprobante de domicilio (recibo de luz o agua no mayor a tres meses).",
              "Copia de identificación oficial vigente con fotografía.",
            ].map((d, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-[#424242] leading-relaxed">
                <span className="shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-[#ffc000]" />
                {d}
              </li>
            ))}
            <li className="flex flex-col gap-1.5">
              <span className="flex items-start gap-2 text-sm text-[#424242] leading-relaxed">
                <span className="shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-[#ffc000]" />
                Comprobante de ingresos de todos los que aportan al ingreso familiar, considerando:
              </span>
              <ul className="pl-5 flex flex-col gap-1.5">
                {[
                  "Últimos tres recibos de nómina o;",
                  "Constancia laboral de ingresos mensuales membretada, firmada y sellada por la empresa.",
                  "Para el caso de trabajadores por cuenta propia, entregar un escrito libre, mínimo con los siguientes datos: fecha, nombre completo, parentesco con el solicitante de la beca, dirección, teléfono, correo personal, actividad, lugar donde realiza el trabajo e ingreso mensual aproximado, el escrito deberá firmarse bajo protesta de decir verdad.",
                ].map((d, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-[#616161] leading-relaxed">
                    <span className="shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full border border-[#ffc000]" />
                    {d}
                  </li>
                ))}
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function ProcesoBeca() {
  const [open, setOpen] = useState<number | null>(0);
  const [modalOpen, setModalOpen] = useState(false);

  const paso02Detalle = (
    <div className="flex flex-col gap-4">
      <p className="text-[#424242] text-[15px] leading-relaxed">
        Entrega la solicitud de beca junto con la documentación necesaria en el Tecnológico de Software.{" "}
        <button
          onClick={() => setModalOpen(true)}
          className="text-[#00aeea] font-semibold hover:underline underline-offset-2"
        >
          Revisa las especificaciones de la documentación aquí.
        </button>
      </p>
    </div>
  );

  return (
    <section id="solicitar" className="py-[100px] px-6 bg-white">
      <FadeIn>
        <div className="max-w-[1320px] mx-auto flex flex-col gap-12">

          <div className="flex flex-col gap-4">
            <span className="inline-flex self-start bg-[#01072a] text-white text-sm font-semibold px-4 py-1.5 rounded-full">
              Proceso de solicitud
            </span>
            <h2 className="text-[clamp(32px,4vw,52px)] font-black leading-[1.1] text-[#01072a]">
              ¿Cómo solicitar{" "}
              <span className="text-[#00aeea]">una beca?</span>
            </h2>
          </div>

          <div className="flex flex-col gap-3">
            {pasos.map((paso, i) => {
              const isOpen = open === i;
              const detalle = i === 1 ? paso02Detalle : paso.detalle;
              return (
                <div
                  key={i}
                  className="rounded-[24px] overflow-hidden border border-[#e0e0e0] bg-[#fafafa]"
                >
                  <button
                    className="w-full flex items-center gap-5 px-7 py-5 text-left group"
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    <span className="shrink-0 text-[13px] font-black text-[#00aeea] tabular-nums w-6">
                      {paso.num}
                    </span>
                    <div className="flex-1 flex flex-col gap-0.5">
                      <span className="text-base font-black text-[#01072a] group-hover:text-[#00aeea] transition-colors">
                        {paso.titulo}
                      </span>
                      {!isOpen && (
                        <span className="text-sm text-[#757575]">{paso.resumen}</span>
                      )}
                    </div>
                    <svg
                      className={`shrink-0 transition-transform duration-300 text-[#9e9e9e] ${isOpen ? "rotate-180" : ""}`}
                      width="20" height="20" viewBox="0 0 24 24" fill="none"
                    >
                      <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>

                  <div className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <div className="overflow-hidden">
                      <div className="px-7 pb-6 pt-1 border-t border-[#e0e0e0]">
                        {detalle}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </FadeIn>

      {modalOpen && <DocumentacionModal onClose={() => setModalOpen(false)} />}
    </section>
  );
}
