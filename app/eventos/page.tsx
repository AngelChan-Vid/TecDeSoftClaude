import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroEventos from "@/components/eventos/HeroEventos";
import ListadoEventos from "@/components/eventos/ListadoEventos";
import Aliados from "@/components/home/Aliados";
import ContactForm from "@/components/home/ContactForm";

export const metadata = {
  title: "Eventos | Tecnológico de Software",
  description: "Conoce los próximos eventos del Tecnológico de Software.",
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
