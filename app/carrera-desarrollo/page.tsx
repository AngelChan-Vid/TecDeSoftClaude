import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroDesarrollo from "@/components/carrera-desarrollo/HeroDesarrollo";
import PorQueDesarrollo from "@/components/carrera-desarrollo/PorQueDesarrollo";
import QueAprendes from "@/components/carrera-desarrollo/QueAprendes";
import RutaTitulacion from "@/components/carrera-desarrollo/RutaTitulacion";
import MercadoLaboral from "@/components/carrera-desarrollo/MercadoLaboral";
import QuoteDesarrollo from "@/components/carrera-desarrollo/QuoteDesarrollo";
import VidaTec from "@/components/carrera-desarrollo/VidaTec";
import Becas from "@/components/home/Becas";
import Testimoniales from "@/components/carrera-desarrollo/Testimoniales";
import CTADesarrollo from "@/components/carrera-desarrollo/CTADesarrollo";
import FichaTecnica from "@/components/carrera-desarrollo/FichaTecnica";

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
      <PorQueDesarrollo />
      <QueAprendes />
      <RutaTitulacion />
      <MercadoLaboral />
      <QuoteDesarrollo />
      <VidaTec />
      <Becas />
      <Testimoniales />
      <CTADesarrollo />
      <FichaTecnica />

      <Footer />
    </main>
  );
}
