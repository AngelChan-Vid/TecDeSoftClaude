import Footer from "@/components/layout/Footer";
import HeroOpenHouse from "@/components/open-house/HeroOpenHouse";
import DetallesEventoOpenHouse from "@/components/open-house/DetallesEventoOpenHouse";
import Becas from "@/components/home/Becas";
import Testimonios from "@/components/shared/Testimonios";
import { testimoniosOpenHouse } from "@/components/open-house/testimoniosData";
import Medios from "@/components/home/Medios";
import Aliados from "@/components/home/Aliados";
import RegistroOpenHouse from "@/components/open-house/RegistroOpenHouse";

export const metadata = {
  title: "Open House",
  description:
    "Acompáñanos a nuestro Open House, conoce el campus, resuelve tus dudas y accede a becas y descuentos exclusivos para asistentes.",
  robots: { index: false, follow: false },
  openGraph: {
    images: [{ url: "/landings/open-house-base/hero-open-landing-image.webp", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/landings/open-house-base/hero-open-landing-image.webp"],
  },
};

export default function OpenHousePage() {
  return (
    <main className="bg-[#eeeeee] min-h-screen">
      <HeroOpenHouse />
      <DetallesEventoOpenHouse />
      <Becas />
      <Testimonios testimonios={testimoniosOpenHouse} />
      <Medios />
      <Aliados />
      <RegistroOpenHouse />
      <Footer />
    </main>
  );
}
