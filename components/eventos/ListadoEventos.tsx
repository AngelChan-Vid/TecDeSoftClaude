export default function ListadoEventos() {
  return (
    <section id="eventos" className="py-[100px] px-6">
      <div className="max-w-[1320px] mx-auto">
        <iframe
          src="https://luma.com/embed/calendar/cal-O027kG21umY6kep/events?lt=light"
          width="600"
          frameBorder="0"
          style={{ border: "1px solid #bfcbda88", borderRadius: "4px" }}
          allowFullScreen
          aria-hidden="false"
          tabIndex={0}
          className="w-full h-[100vh]"
        ></iframe>
      </div>
    </section>
  );
}
