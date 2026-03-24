import Header from "@/components/Header";
import Hero from "@/components/Hero";
import WhyUs from "@/components/WhyUs";
import Carreras from "@/components/Carreras";
import Becas from "@/components/Becas";
import Quote from "@/components/Quote";
import Aliados from "@/components/Aliados";
import Medios from "@/components/Medios";
import ContactForm from "@/components/ContactForm";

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

      {/* Footer */}
      <footer className="bg-[#01072a] text-white text-center py-8 px-6 mt-10">
        <p className="text-sm opacity-60">
          © 2026 Tecnológico de Software. Todos los derechos reservados.
        </p>
      </footer>
    </main>
  );
}
