import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroMarketing from "@/components/carrera-marketing/HeroMarketing";
import PorQueMarketing from "@/components/carrera-marketing/PorQueMarketing";
import QueAprendesMarketing from "@/components/carrera-marketing/QueAprendesMarketing";
import RutaTitulacionMarketing from "@/components/carrera-marketing/RutaTitulacionMarketing";
import MercadoLaboralMarketing from "@/components/carrera-marketing/MercadoLaboralMarketing";
import QuoteMarketing from "@/components/carrera-marketing/QuoteMarketing";
import VidaTecMarketing from "@/components/carrera-marketing/VidaTecMarketing";
import Becas from "@/components/home/Becas";
import TestimoniosMarketing from "@/components/carrera-marketing/TestimoniosMarketing";
import CTAMarketing from "@/components/carrera-marketing/CTAMarketing";
import FichaTecnicaMarketing from "@/components/carrera-marketing/FichaTecnicaMarketing";

export const metadata = {
  title: "Marketing Digital, Comunicación y Diseño | Tecnológico de Software",
  description:
    "Carrera 3 en 1 con enfoque práctico, modelo dual y formación bilingüe. Crea campañas que generen resultados reales desde etapas tempranas.",
};

export default function CarreraMarketingPage() {
  return (
    <main className="bg-[#eeeeee] min-h-screen">
      <Header />
      <HeroMarketing />
      <PorQueMarketing />
      <QueAprendesMarketing />
      <RutaTitulacionMarketing />
      <MercadoLaboralMarketing />
      <QuoteMarketing />
      <VidaTecMarketing />
      <Becas />
      <TestimoniosMarketing />
      <CTAMarketing />
      <FichaTecnicaMarketing />

      <Footer />
    </main>
  );
}
