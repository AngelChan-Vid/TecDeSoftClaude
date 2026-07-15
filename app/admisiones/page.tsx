import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroAdmisiones from "@/components/admisiones/HeroAdmisiones";
import ProcesoAdmision from "@/components/admisiones/ProcesoAdmision";
import Becas from "@/components/home/Becas";
import ContactoCTAAdmisiones from "@/components/admisiones/ContactoCTAAdmisiones";

export const metadata = {
  title: "Admisiones | Tecnológico de Software",
  description:
    "¡Asegura tu lugar en el Tecnológico de Software! Conoce el proceso de admisión, requisitos de documentación y fechas importantes.",
};

export default function AdmisionesPage() {
  return (
    <main className="bg-[#eeeeee] min-h-screen">
      <Header />
      <HeroAdmisiones />
      <ProcesoAdmision />
      <Becas />
      <ContactoCTAAdmisiones />
      <Footer />
    </main>
  );
}
