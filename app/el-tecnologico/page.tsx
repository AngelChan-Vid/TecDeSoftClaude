import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroTec from "@/components/el-tecnologico/HeroTec";
import EnfoqueTec from "@/components/el-tecnologico/EnfoqueTec";
import ProblemaTec from "@/components/el-tecnologico/ProblemaTec";
import SolucionTec from "@/components/el-tecnologico/SolucionTec";
import QuoteTec from "@/components/el-tecnologico/QuoteTec";
import MisionVisionValores from "@/components/el-tecnologico/MisionVisionValores";
import Aliados from "@/components/home/Aliados";
import EquipoTec from "@/components/el-tecnologico/EquipoTec";
import ContactForm from "@/components/home/ContactForm";

export const metadata = {
  title: "El Tecnológico",
  description:
    "Conoce nuestra misión, visión, equipo y enfoque educativo. Nos especializamos en Innovación, Tecnología y Negocios Digitales.",
  openGraph: {
    images: [{ url: "/el-tecnologico/hero-tecnológico.webp", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/el-tecnologico/hero-tecnológico.webp"],
  },
};

export default function ElTecnologicoPage() {
  return (
    <main className="bg-[#eeeeee] min-h-screen">
      <Header />
      <HeroTec />
      <EnfoqueTec />
      <ProblemaTec />
      <SolucionTec />
      <QuoteTec />
      <MisionVisionValores />
      <Aliados />
      <EquipoTec />
      <ContactForm />

      <Footer />
    </main>
  );
}
