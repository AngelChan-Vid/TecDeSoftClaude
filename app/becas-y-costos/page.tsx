import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroBecas from "@/components/becas/HeroBecas";
import TiposBecas from "@/components/becas/TiposBecas";
import ProcesoBeca from "@/components/becas/ProcesoBeca";
import ContactoCTABecas from "@/components/becas/ContactoCTABecas";

export const metadata = {
  title: "Becas y Costos",
  description:
    "Conoce nuestro programa de becas Académicas y Socioeconómicas y los costos 2025 de las carreras con Triple Titulación en el Tecnológico de Software.",
  openGraph: {
    images: [{ url: "/becas/hero-becas.webp", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/becas/hero-becas.webp"],
  },
};

export default function BecasPage() {
  return (
    <main className="bg-[#eeeeee] min-h-screen">
      <Header />
      <HeroBecas />
      <TiposBecas />
      <ProcesoBeca />
      <ContactoCTABecas />
      <Footer />
    </main>
  );
}
