"use client";

import { useEffect, useRef, useState } from "react";

const steps = [
  {
    number: "01",
    duration: "2 años",
    title: "TSU en Desarrollo e Innovación de Software",
    description:
      "Primera credencial oficial y base para comenzar e integrarte profesionalmente al mercado tech.",
  },
  {
    number: "02",
    duration: "+1 año y 4 meses",
    title: "Ingeniería en Desarrollo de Software y Negocios Digitales",
    description:
      "Fortaleces tu perfil técnico y de negocio para proyectos más complejos y de mayor responsabilidad.",
  },
  {
    number: "03",
    duration: "+1 año",
    title: "Especialidad en Desarrollo de Software en la nube",
    description:
      "Te especializas en un área de alta demanda para diferenciarte aún más en el mercado laboral.",
  },
];

export default function RutaTitulacion() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen py-20 px-6 flex flex-col justify-center overflow-hidden ruta-bg"
    >
      {/* Content */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Header */}
        <div
          className="max-w-[874px] mx-auto text-center flex flex-col gap-5 mb-16 transition-all duration-700"
          style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(24px)" }}
        >
          <h2 className="text-[clamp(36px,5vw,64px)] font-black leading-[1.1] text-white">
            Tu ruta de titulación
          </h2>
          <p className="text-[18px] text-white/70 leading-relaxed">
            En 4 años y 4 meses cumplidos completas una trayectoria académica progresiva y estratégica
          </p>
        </div>

        {/* Cards */}
        <div className="max-w-[1320px] w-full flex flex-col lg:flex-row items-stretch gap-5">
          {steps.map((step, i) => (
            <div key={step.number} className="flex flex-col lg:flex-row items-stretch flex-1">
              <div
                className="flex-1 flex flex-col gap-5 rounded-[20px] p-6 transition-all duration-700"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(0,174,234,0.2)",
                  backdropFilter: "blur(8px)",
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0)" : "translateY(32px)",
                  transitionDelay: visible ? `${i * 150}ms` : "0ms",
                }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[#00aeea] flex items-center justify-center shrink-0">
                    <span className="text-white font-black text-[18px] leading-none">{step.number}</span>
                  </div>
                  <span className="text-[#00aeea] font-black text-[20px] leading-tight">{step.duration}</span>
                </div>
                <p className="text-white font-bold text-[22px] leading-snug">{step.title}</p>
                <p className="text-white/70 text-[17px] leading-relaxed">{step.description}</p>
              </div>

              {i < steps.length - 1 && (
                <div
                  className="hidden lg:flex items-center justify-center px-2 transition-all duration-700"
                  style={{
                    opacity: visible ? 1 : 0,
                    transitionDelay: visible ? `${i * 150 + 100}ms` : "0ms",
                  }}
                >
                  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                    <path d="M6 14h16M16 8l6 6-6 6" stroke="#00aeea" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
