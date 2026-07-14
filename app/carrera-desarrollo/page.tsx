import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroDesarrollo from "@/components/carrera-desarrollo/HeroDesarrollo";
import RutaTitulacion from "@/components/carrera-desarrollo/RutaTitulacion";
import Duracion from "@/components/carrera-desarrollo/Duracion";
import PerfilObjetivo from "@/components/carrera-desarrollo/PerfilObjetivo";
import ComunidadCarousel from "@/components/carrera-desarrollo/ComunidadCarousel";
import TestimoniosCarousel from "@/components/carrera-desarrollo/TestimoniosCarousel";
import AliadosCarousel from "@/components/carrera-desarrollo/AliadosCarousel";
import BecasBanner from "@/components/carrera-desarrollo/BecasBanner";
import RegistroFinal from "@/components/carrera-desarrollo/RegistroFinal";

export const metadata = {
  title: "Desarrollo de Software y Negocios Digitales | Tecnológico de Software",
  description:
    "Carrera 3 en 1 con formación bilingüe, modelo dual y experiencia profesional. Intégrate al sector tecnológico desde etapas tempranas.",
};

export default function CarreraDesarrolloPage() {
  return (
    <main className="bg-[#eeeeee] min-h-screen">
      <Header />
      <HeroDesarrollo />
      <RutaTitulacion />
      <Duracion />
      <PerfilObjetivo />
      <ComunidadCarousel />
      <TestimoniosCarousel />
      <AliadosCarousel />
      <BecasBanner />
      <RegistroFinal />

      <Footer />
    </main>
  );
}
