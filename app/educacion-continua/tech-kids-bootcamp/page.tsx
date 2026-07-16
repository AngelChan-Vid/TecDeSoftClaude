import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroTechKidsBootcamp from "@/components/educacion-continua/HeroTechKidsBootcamp";
import SobreTechKidsBootcamp from "@/components/educacion-continua/SobreTechKidsBootcamp";
import DetallesTechKidsBootcamp from "@/components/educacion-continua/DetallesTechKidsBootcamp";
import PerfilTechKidsBootcamp from "@/components/educacion-continua/PerfilTechKidsBootcamp";
import CostosTechKidsBootcamp from "@/components/educacion-continua/CostosTechKidsBootcamp";
import RegistroTechKidsBootcamp from "@/components/educacion-continua/RegistroTechKidsBootcamp";
import TemarioTechKidsBootcamp from "@/components/educacion-continua/TemarioTechKidsBootcamp";

export const metadata = {
  title: "Tech Kids Bootcamp",
  description:
    "Summer Camp: verano de programación y robótica para niños de 4to de primaria a 1ro de secundaria.",
  openGraph: {
    images: [
      {
        url: "/educacion-continua/courses/2026/tech-kids-bootcamp/featured-image-tech-kids-bootcamp.webp",
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/educacion-continua/courses/2026/tech-kids-bootcamp/featured-image-tech-kids-bootcamp.webp"],
  },
};

export default function TechKidsBootcampPage() {
  return (
    <main className="bg-[#eeeeee] min-h-screen">
      <Header />
      <HeroTechKidsBootcamp />
      <SobreTechKidsBootcamp />
      <DetallesTechKidsBootcamp />
      <PerfilTechKidsBootcamp />
      <TemarioTechKidsBootcamp />
      <CostosTechKidsBootcamp />
      <RegistroTechKidsBootcamp />
      <Footer />
    </main>
  );
}
