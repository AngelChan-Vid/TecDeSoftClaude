const contactInfo = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z"/><circle cx="12" cy="10" r="3"/>
      </svg>
    ),
    label: "Dirección",
    value: "Calle 18 #103 x 23 y 25 Col. México, Mérida, Yuc.",
    href: "https://maps.google.com/?q=Tecnologico+de+Software+Merida",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.6 3.42 2 2 0 0 1 3.55 1.26h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.8a16 16 0 0 0 6.29 6.29l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z"/>
      </svg>
    ),
    label: "Teléfono",
    value: "999 286 6905",
    href: "tel:+529992866905",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 30 30" fill="none">
        <path d="M15 2.5C8.096 2.5 2.5 8.096 2.5 15c0 2.29.627 4.432 1.716 6.27L2.5 27.5l6.395-1.686A12.435 12.435 0 0 0 15 27.5c6.904 0 12.5-5.596 12.5-12.5S21.904 2.5 15 2.5Z" fill="currentColor"/>
      </svg>
    ),
    label: "WhatsApp",
    value: "999 484 9242",
    href: "https://api.whatsapp.com/send/?phone=5219994849242",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
      </svg>
    ),
    label: "Correo",
    value: "contacto@tecdesoftware.edu.mx",
    href: "mailto:contacto@tecdesoftware.edu.mx",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
      </svg>
    ),
    label: "Horarios",
    value: "Lun – Vie de 8:00 am a 6:00pm",
    href: null,
  },
];

export default function ContactInfoCard() {
  return (
    <div
      className="relative rounded-[48px] flex flex-col justify-center overflow-hidden"
      style={{ background: "linear-gradient(135deg, #01072a 0%, #033568 50%, #01072a 100%)" }}
    >
      <div className="relative z-10 p-8 lg:p-12 flex flex-col gap-6">
        {/* Logo */}
        <img
          src="/shared/TecDeSw_Logo_White.png"
          alt="Tecnológico de Software"
          className="h-10 w-auto self-start"
        />

        <div className="flex flex-col gap-3">
          <h2 className="text-[clamp(28px,3vw,44px)] font-black text-white leading-[1.1]">
            Habla con nuestro<br />
            <span className="text-[#00aeea]">equipo de asesores</span>
          </h2>
          <p className="text-white/70 text-[15px] leading-relaxed max-w-[360px]">
            Estudia las carreras más demandadas y mejor pagadas en el Tecnológico de Software y haz realidad{" "}
            <span className="text-[#ffc000] font-semibold">#ElFuturoQueSueñas.</span>
          </p>
        </div>

        {/* Contact info list */}
        <ul className="flex flex-col gap-3.5">
          {contactInfo.map((item) => (
            <li key={item.label} className="flex items-start gap-3">
              <span className="shrink-0 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-[#00aeea]">
                {item.icon}
              </span>
              <div className="flex flex-col gap-0.5">
                <span className="text-[#00aeea] text-[10px] font-semibold tracking-widest uppercase">{item.label}</span>
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="text-white/80 text-sm hover:text-white transition-colors"
                  >
                    {item.value}
                  </a>
                ) : (
                  <span className="text-white/80 text-sm">{item.value}</span>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
