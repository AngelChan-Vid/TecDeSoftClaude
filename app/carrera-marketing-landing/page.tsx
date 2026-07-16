import Footer from "@/components/layout/Footer";
import HeroMarketing from "@/components/carrera-marketing/HeroMarketingLanding";
import RutaTitulacionMarketing from "@/components/carrera-marketing/RutaTitulacionMarketingLanding";
import Duracion from "@/components/shared/Duracion";
import Testimonios from "@/components/shared/Testimonios";
import { testimoniosMarketing } from "@/components/carrera-marketing/testimoniosData";
import Aliados from "@/components/home/Aliados";
import Becas from "@/components/home/Becas";
import ContactForm from "@/components/home/ContactForm";

export const metadata = {
  title: "Marketing Digital, Comunicación y Diseño",
  description:
    "Carrera 3 en 1 con formación bilingüe, modelo dual y experiencia profesional. Intégrate al sector creativo y digital desde etapas tempranas.",
  robots: { index: false, follow: false },
  openGraph: {
    images: [{ url: "/landings/carrera-marketing-landing/hero-marketing-landing-image.webp", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/landings/carrera-marketing-landing/hero-marketing-landing-image.webp"],
  },
};

export default function CarreraMarketingLandingPage() {
  return (
    <main className="bg-[#eeeeee] min-h-screen">
      <HeroMarketing />
      <RutaTitulacionMarketing />
      <Duracion />
      <Testimonios testimonios={testimoniosMarketing} />
      <Aliados />
      <Becas />
      <ContactForm />

      <Footer />
    </main>
  );
}
