import Header from "@/components/layout/Header";

export const metadata = {
  title: "Carreras | Tecnológico de Software",
  description: "Conoce nuestra oferta educativa: Desarrollo de Software y Marketing Digital.",
};

export default function CarrerasPage() {
  return (
    <main className="bg-[#eeeeee] min-h-screen">
      <Header />
      <section className="pt-[130px] px-6 py-20">
        <div className="max-w-[1320px] mx-auto">
          <h1 className="text-[clamp(40px,5vw,64px)] font-black text-[#00aeea]">Carreras</h1>
          <p className="mt-4 text-xl text-[#212121]">Contenido de carreras próximamente.</p>
        </div>
      </section>
    </main>
  );
}
