import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroMarketing from "@/components/carrera-marketing/HeroMarketing";
import PorQueCarrera from "@/components/shared/PorQueCarrera";
import { cards as porQueCards } from "@/components/carrera-marketing/porQueData";
import QueAprendes from "@/components/shared/QueAprendes";
import * as queAprendesData from "@/components/carrera-marketing/queAprendesData";
import RutaTitulacionMarketing from "@/components/carrera-marketing/RutaTitulacionMarketing";
import MercadoLaboral from "@/components/shared/MercadoLaboral";
import * as mercadoLaboralData from "@/components/carrera-marketing/mercadoLaboralData";
import QuoteCarrera from "@/components/shared/QuoteCarrera";
import VidaTec from "@/components/shared/VidaTec";
import * as vidaTecData from "@/components/carrera-marketing/vidaTecData";
import Becas from "@/components/home/Becas";
import Testimoniales from "@/components/shared/Testimoniales";
import { row1, row2 } from "@/components/carrera-marketing/testimonialesData";
import CTACarrera from "@/components/shared/CTACarrera";
import { ctaTitulo, ctaSubtitulo, quoteTitulo, quoteSubtitulo } from "@/components/carrera-marketing/ctaQuoteData";
import FichaTecnica from "@/components/shared/FichaTecnica";
import { ficha, faqs } from "@/components/carrera-marketing/fichaTecnicaData";
import ContactoCarrera from "@/components/shared/ContactoCarrera";

export const metadata = {
  title: "Marketing Digital, Comunicación y Diseño | Tecnológico de Software",
  description:
    "Carrera 3 en 1 con enfoque práctico, modelo dual y formación bilingüe. Crea campañas que generen resultados reales desde etapas tempranas.",
};

export default function CarreraMarketingPage() {
  return (
    <main className="bg-[#eeeeee] min-h-screen">
      <Header />
      <HeroMarketing />
      <PorQueCarrera cards={porQueCards} />
      <QueAprendes
        materias={queAprendesData.materias}
        descripcion={queAprendesData.descripcion}
        imagen={queAprendesData.imagen}
        imagenAlt={queAprendesData.imagenAlt}
      />
      <RutaTitulacionMarketing />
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
      <ContactoCarrera formId="9d57ce9c-0211-45cb-93e3-00807b03cdf8" />

      <Footer />
    </main>
  );
}
