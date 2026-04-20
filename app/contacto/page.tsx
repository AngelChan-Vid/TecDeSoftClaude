import Header from "@/components/layout/Header";
import ContactForm from "@/components/home/ContactForm";

export const metadata = {
  title: "Contacto | Tecnológico de Software",
  description: "Contáctanos para más información sobre nuestras carreras y becas.",
};

export default function ContactoPage() {
  return (
    <main className="bg-[#eeeeee] min-h-screen">
      <Header />
      <section className="pt-[130px] px-6 py-20">
        <div className="max-w-[1320px] mx-auto">
          <h1 className="text-[clamp(40px,5vw,64px)] font-black text-[#00aeea] mb-10">Contacto</h1>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
