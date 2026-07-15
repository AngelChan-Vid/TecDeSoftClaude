import type { FichaRow, FaqItem } from "@/components/shared/FichaTecnica";

export const ficha: FichaRow[] = [
  { label: "Nombre oficial", value: "Desarrollo de Software y Negocios Digitales" },
  { label: "Ruta académica", value: "TSU → Ingeniería → Especialidad" },
  { label: "Duración total", value: "4 años 4 meses" },
  { label: "Validez oficial", value: "RVOE 299, 339, 340, 341 y 300" },
  { label: "Modalidad", value: "Presencial dual · 7:00 a.m. – 2:00 p.m." },
  { label: "Idioma", value: "Español + inglés (hasta nivel avanzado)" },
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
    a: "Bachillerato concluido y disposición para aprender. La institución te orientará sobre la documentación oficial de admisión.",
  },
  {
    q: "¿La titulación tiene validez oficial?",
    a: "Sí. Cada nivel cuenta con RVOE (Reconocimiento de Validez Oficial de Estudios) emitido por la SEP.",
  },
  {
    q: "¿Hay modalidad virtual?",
    a: "Contáctanos para conocer las opciones de modalidad disponibles en el período vigente.",
  },
];
