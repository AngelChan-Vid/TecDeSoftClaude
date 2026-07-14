import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroMarketing from "@/components/carrera-marketing/HeroMarketing";
import RutaTitulacionMarketing from "@/components/carrera-marketing/RutaTitulacionMarketing";
import DuracionMarketing from "@/components/carrera-marketing/DuracionMarketing";
import PerfilObjetivoMarketing from "@/components/carrera-marketing/PerfilObjetivoMarketing";
import ComunidadCarouselMarketing from "@/components/carrera-marketing/ComunidadCarouselMarketing";
import TestimoniosCarouselMarketing from "@/components/carrera-marketing/TestimoniosCarouselMarketing";
import AliadosCarouselMarketing from "@/components/carrera-marketing/AliadosCarouselMarketing";
import BecasBannerMarketing from "@/components/carrera-marketing/BecasBannerMarketing";
import RegistroFinalMarketing from "@/components/carrera-marketing/RegistroFinalMarketing";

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
      <RutaTitulacionMarketing />
      <DuracionMarketing />
      <PerfilObjetivoMarketing />
      <ComunidadCarouselMarketing />
      <TestimoniosCarouselMarketing />
      <AliadosCarouselMarketing />
      <BecasBannerMarketing />
      <RegistroFinalMarketing />

      <Footer />
    </main>
  );
}
