import type { FichaRow, FaqItem } from "@/components/shared/FichaTecnica";

export const ficha: FichaRow[] = [
  { label: "Nombre oficial", value: "Marketing Digital, Comunicación y Diseño" },
  { label: "Ruta académica", value: "TSU → Licenciatura → Especialidad" },
  { label: "Duración total", value: "4 años 4 meses" },
  { label: "Validez oficial", value: "RVOE ESY250004, ESY250005, ESY250006" },
  { label: "Modalidad", value: "Presencial dual · 7:00 a.m. – 2:00 p.m." },
  { label: "Idioma", value: "Español + inglés" },
  { label: "Becas", value: "Académica y socioeconómica (hasta 60%)" },
  { label: "Contacto", value: "admisiones@tecdesoftware.edu.mx · +52 999 286 6905" },
];

export const faqs: FaqItem[] = [
  {
    q: "¿Puedo trabajar mientras estudio?",
    a: "Sí. El modelo dual está diseñado para que combines formación académica con experiencia profesional desde etapas tempranas.",
  },
  {
    q: "¿Qué necesito para ingresar?",
    a: "Bachillerato concluido e interés por creatividad, comunicación y el entorno digital. La institución te orientará sobre la documentación oficial.",
  },
  {
    q: "¿La titulación tiene validez oficial?",
    a: "Sí. Cada nivel cuenta con RVOE (Reconocimiento de Validez Oficial de Estudios) emitido por la SEP.",
  },
  {
    q: "¿Necesito saber diseño para entrar?",
    a: "No es requisito. La carrera te forma desde cero en diseño, marketing y estrategia digital con un enfoque práctico.",
  },
];
