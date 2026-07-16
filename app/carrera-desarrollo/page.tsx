import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroDesarrollo from "@/components/carrera-desarrollo/HeroDesarrollo";
import PorQueCarrera from "@/components/shared/PorQueCarrera";
import { cards as porQueCards } from "@/components/carrera-desarrollo/porQueData";
import QueAprendes from "@/components/shared/QueAprendes";
import * as queAprendesData from "@/components/carrera-desarrollo/queAprendesData";
import RutaTitulacion from "@/components/carrera-desarrollo/RutaTitulacion";
import MercadoLaboral from "@/components/shared/MercadoLaboral";
import * as mercadoLaboralData from "@/components/carrera-desarrollo/mercadoLaboralData";
import QuoteCarrera from "@/components/shared/QuoteCarrera";
import VidaTec from "@/components/shared/VidaTec";
import * as vidaTecData from "@/components/carrera-desarrollo/vidaTecData";
import Becas from "@/components/home/Becas";
import Testimoniales from "@/components/shared/Testimoniales";
import { row1, row2 } from "@/components/carrera-desarrollo/testimonialesData";
import CTACarrera from "@/components/shared/CTACarrera";
import { ctaTitulo, ctaSubtitulo, quoteTitulo, quoteSubtitulo } from "@/components/carrera-desarrollo/ctaQuoteData";
import FichaTecnica from "@/components/shared/FichaTecnica";
import { ficha, faqs } from "@/components/carrera-desarrollo/fichaTecnicaData";
import ContactoCarrera from "@/components/shared/ContactoCarrera";
import { HUBSPOT_FORM_ID_DESARROLLO } from "@/lib/hubspot";

export const metadata = {
  title: "Desarrollo de Software y Negocios Digitales",
  description:
    "Carrera 3 en 1 con formación bilingüe, modelo dual y experiencia profesional. Intégrate al sector tecnológico desde etapas tempranas.",
  openGraph: {
    images: [{ url: "/carrera-desarrollo/hero-software.webp", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/carrera-desarrollo/hero-software.webp"],
  },
};

export default function CarreraDesarrolloPage() {
  return (
    <main className="bg-[#eeeeee] min-h-screen">
      <Header />
      <HeroDesarrollo />
      <PorQueCarrera cards={porQueCards} />
      <QueAprendes
        materias={queAprendesData.materias}
        descripcion={queAprendesData.descripcion}
        imagen={queAprendesData.imagen}
        imagenAlt={queAprendesData.imagenAlt}
      />
      <RutaTitulacion />
      <MercadoLaboral
        puestos={mercadoLaboralData.puestos}
        sectores={mercadoLaboralData.sectores}
        puestosImg={mercadoLaboralData.puestosImg}
        puestosImgAlt={mercadoLaboralData.puestosImgAlt}
        sectoresImg={mercadoLaboralData.sectoresImg}
        sectoresImgAlt={mercadoLaboralData.sectoresImgAlt}
      />
      <QuoteCarrera titulo={quoteTitulo} subtitulo={quoteSubtitulo} />
      <VidaTec
        descripcion={vidaTecData.descripcion}
        features={vidaTecData.features}
        imagen={vidaTecData.imagen}
      />
      <Becas />
      <Testimoniales row1={row1} row2={row2} />
      <CTACarrera titulo={ctaTitulo} subtitulo={ctaSubtitulo} />
      <FichaTecnica ficha={ficha} faqs={faqs} />
      <ContactoCarrera formId={HUBSPOT_FORM_ID_DESARROLLO} />

      <Footer />
    </main>
  );
}
