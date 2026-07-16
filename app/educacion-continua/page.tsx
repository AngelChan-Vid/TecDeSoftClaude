import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroEducacionContinua from "@/components/educacion-continua/HeroEducacionContinua";
import CursosEducacionContinua from "@/components/educacion-continua/CursosEducacionContinua";

export const metadata = {
  title: "Educación continua",
  description:
    "Cursos y diplomados del Tecnológico de Software que impulsarán tu carrera profesional al adquirir los conocimientos de mayor demanda en la actualidad.",
  openGraph: {
    images: [{ url: "/educacion-continua/hero-educacion-continua.webp", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/educacion-continua/hero-educacion-continua.webp"],
  },
};

export default function EducacionContinuaPage() {
  return (
    <main className="bg-[#eeeeee] min-h-screen">
      <Header />
      <HeroEducacionContinua />
      <CursosEducacionContinua />
      <Footer />
    </main>
  );
}
