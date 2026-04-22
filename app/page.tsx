import Header from "@/components/layout/Header";
import Hero from "@/components/home/Hero";
import WhyUs from "@/components/home/WhyUs";
import Carreras from "@/components/home/Carreras";
import Becas from "@/components/home/Becas";
import Quote from "@/components/home/Quote";
import Aliados from "@/components/home/Aliados";
import Medios from "@/components/home/Medios";
import ContactForm from "@/components/home/ContactForm";
import Footer from "@/components/layout/Footer";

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

      <Footer />
    </main>
  );
}
