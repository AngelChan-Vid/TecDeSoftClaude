import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroOpenHouse from "@/components/open-house/HeroOpenHouse";
import DetallesEventoOpenHouse from "@/components/open-house/DetallesEventoOpenHouse";
import BecasCTAOpenHouse from "@/components/open-house/BecasCTAOpenHouse";
import TestimoniosOpenHouse from "@/components/open-house/TestimoniosOpenHouse";
import Medios from "@/components/home/Medios";
import Aliados from "@/components/home/Aliados";
import RegistroOpenHouse from "@/components/open-house/RegistroOpenHouse";

export const metadata = {
  title: "Open House | Tecnológico de Software",
  description:
    "Acompáñanos a nuestro Open House, conoce el campus, resuelve tus dudas y accede a becas y descuentos exclusivos para asistentes.",
  robots: { index: false, follow: false },
};

export default function OpenHousePage() {
  return (
    <main className="bg-[#eeeeee] min-h-screen">
      <Header />
      <HeroOpenHouse />
      <DetallesEventoOpenHouse />
      <BecasCTAOpenHouse />
      <TestimoniosOpenHouse />
      <Medios />
      <Aliados />
      <RegistroOpenHouse />
      <Footer />
    </main>
  );
}
