import Footer from "@/components/layout/Footer";
import HeroDesarrollo from "@/components/carrera-desarrollo/HeroDesarrolloLanding";
import RutaTitulacion from "@/components/carrera-desarrollo/RutaTitulacionLanding";
import Duracion from "@/components/shared/Duracion";
import Testimonios from "@/components/shared/Testimonios";
import { testimoniosDesarrollo } from "@/components/carrera-desarrollo/testimoniosData";
import Aliados from "@/components/home/Aliados";
import Becas from "@/components/home/Becas";
import ContactForm from "@/components/home/ContactForm";

export const metadata = {
  title: "Desarrollo de Software y Negocios Digitales | Tecnológico de Software",
  description:
    "Carrera 3 en 1 con formación bilingüe, modelo dual y experiencia profesional. Intégrate al sector tecnológico desde etapas tempranas.",
  robots: { index: false, follow: false },
};

export default function CarreraDesarrolloLandingPage() {
  return (
    <main className="bg-[#eeeeee] min-h-screen">
      <HeroDesarrollo />
      <RutaTitulacion />
      <Duracion />
      <Testimonios testimonios={testimoniosDesarrollo} />
      <Aliados />
      <Becas />
      <ContactForm />

      <Footer />
    </main>
  );
}
