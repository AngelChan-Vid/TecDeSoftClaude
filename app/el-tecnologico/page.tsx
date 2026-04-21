import Header from "@/components/layout/Header";
import HeroTec from "@/components/el-tecnologico/HeroTec";
import EnfoqueTec from "@/components/el-tecnologico/EnfoqueTec";
import ProblemaTec from "@/components/el-tecnologico/ProblemaTec";
import SolucionTec from "@/components/el-tecnologico/SolucionTec";
import MisionVision from "@/components/el-tecnologico/MisionVision";
import QuoteTec from "@/components/el-tecnologico/QuoteTec";
import CulturaTec from "@/components/el-tecnologico/CulturaTec";
import ValoresTec from "@/components/el-tecnologico/ValoresTec";
import EquipoTec from "@/components/el-tecnologico/EquipoTec";
import FormTec from "@/components/el-tecnologico/FormTec";

export const metadata = {
  title: "El Tecnológico | Tecnológico de Software",
  description:
    "Conoce nuestra misión, visión, equipo y enfoque educativo. Nos especializamos en Innovación, Tecnología y Negocios Digitales.",
};

export default function ElTecnologicoPage() {
  return (
    <main className="bg-[#eeeeee] min-h-screen">
      <Header />
      <HeroTec />
      <EnfoqueTec />
      <ProblemaTec />
      <SolucionTec />
      <QuoteTec />
      <MisionVision />
      <CulturaTec />
      <ValoresTec />
      <EquipoTec />
      <FormTec />

      <footer className="bg-[#01072a] text-white text-center py-8 px-6 mt-10">
        <p className="text-sm opacity-60">
          © 2026 Tecnológico de Software. Todos los derechos reservados.
        </p>
      </footer>
    </main>
  );
}
