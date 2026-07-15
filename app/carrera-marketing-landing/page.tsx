import Footer from "@/components/layout/Footer";
import HeroMarketing from "@/components/carrera-marketing/HeroMarketingLanding";
import RutaTitulacionMarketing from "@/components/carrera-marketing/RutaTitulacionMarketingLanding";
import Duracion from "@/components/shared/Duracion";
import TestimoniosCarouselMarketing from "@/components/carrera-marketing/TestimoniosCarouselMarketing";
import Aliados from "@/components/home/Aliados";
import Becas from "@/components/home/Becas";
import ContactForm from "@/components/home/ContactForm";

export const metadata = {
  title: "Marketing Digital, Comunicación y Diseño | Tecnológico de Software",
  description:
    "Carrera 3 en 1 con formación bilingüe, modelo dual y experiencia profesional. Intégrate al sector creativo y digital desde etapas tempranas.",
  robots: { index: false, follow: false },
};

export default function CarreraMarketingLandingPage() {
  return (
    <main className="bg-[#eeeeee] min-h-screen">
      <HeroMarketing />
      <RutaTitulacionMarketing />
      <Duracion />
      <TestimoniosCarouselMarketing />
      <Aliados />
      <Becas />
      <ContactForm />

      <Footer />
    </main>
  );
}
