export type Curso = {
  slug: string;
  title: string;
  description: string;
  chip: string;
  image: string;
  href?: string;
};

export const cursos: Curso[] = [
  {
    slug: "tech-kids-bootcamp",
    title: "Tech Kids Bootcamp",
    description:
      "Del 27 de julio al 7 de agosto: 40 horas prácticas creando videojuegos, programando y resolviendo misiones con robots. Para niñas, niños y preadolescentes de 4.º de primaria a 1.º de secundaria.",
    chip: "Nuevo",
    image: "/educacion-continua/courses/2026/tech-kids-bootcamp/featured-image-tech-kids-bootcamp.webp",
    href: "/educacion-continua/tech-kids-bootcamp",
  },
  {
    slug: "inteligencia-aplicada-a-rh",
    title: "Inteligencia Artificial Aplicada a Recursos Humanos",
    description:
      "Domina las herramientas que automatizan reclutamiento, evaluación y analítica de personas. Toma decisiones basadas en datos en segundos y enfócate en potenciar el capital humano.",
    chip: "Inteligencia Artificial",
    image: "/educacion-continua/courses/2026/inteligencia-aplicada-a-rh/featured-image-inteligencia-aplicada-rh.webp",
  },
  {
    slug: "arquitectura-y-fundamentos-cloud",
    title: "Certificación en Arquitectura y Fundamentos Cloud",
    description:
      "Conocimientos sólidos para roles de Cloud y DevOps, áreas de alta demanda en la industria tecnológica.",
    chip: "Certificación",
    image: "/educacion-continua/courses/2026/arquitectura-y-fundamentos-cloud/featured-image-arquitectura-y-fundamentos-cloud.webp",
  },
  {
    slug: "productividad-ia",
    title: "Aumenta tu productividad con IA",
    description:
      "Curso 100% práctico para escribir mejor, organizar tu trabajo y crear contenido de calidad con IA. Ideal para docentes, administrativos, emprendedores y profesionales de oficina.",
    chip: "Inteligencia Artificial",
    image: "/educacion-continua/courses/2026/productividad-ia/featured-image-productividad-ia.webp",
  },
];
