import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroEventos from "@/components/eventos/HeroEventos";
import ListadoEventos from "@/components/eventos/ListadoEventos";
import Aliados from "@/components/home/Aliados";
import ContactForm from "@/components/home/ContactForm";

export const metadata = {
  title: "Eventos",
  description: "Conoce los próximos eventos del Tecnológico de Software.",
  openGraph: {
    images: [{ url: "/eventos/eventos-hero.webp", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/eventos/eventos-hero.webp"],
  },
};

export default function EventosPage() {
  return (
    <main className="bg-[#eeeeee] min-h-screen">
      <Header />
      <HeroEventos />
      <ListadoEventos />
      <Aliados />
      <ContactForm />
      <Footer />
    </main>
  );
}
