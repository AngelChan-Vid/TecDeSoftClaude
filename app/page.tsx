import Header from "@/components/layout/Header";
import Hero from "@/components/home/Hero";
import WhyUs from "@/components/home/WhyUs";
import Carreras from "@/components/home/Carreras";
import Becas from "@/components/home/Becas";
import Quote from "@/components/home/Quote";
import Aliados from "@/components/home/Aliados";
import Medios from "@/components/home/Medios";
import ContactForm from "@/components/home/ContactForm";

export default function Home() {
  return (
    <main className="bg-[#eeeeee] min-h-screen">
      <Header />
      <Hero />
      <WhyUs />
      <Carreras />
      <Becas />
      <Quote />
      <Aliados />
      <Medios />
      <ContactForm />

      <footer className="bg-[#01072a] text-white text-center py-8 px-6 mt-10">
        <p className="text-sm opacity-60">
          © 2026 Tecnológico de Software. Todos los derechos reservados.
        </p>
      </footer>
    </main>
  );
}
