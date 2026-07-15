import Link from "next/link";

const nav = [
  { label: "Nosotros", href: "/el-tecnologico" },
  { label: "Oferta Educativa", href: "/#oferta" },
  { label: "Becas", href: "/becas-y-costos" },
  { label: "Contáctanos", href: "/contacto" },
];

const carreras = [
  { label: "Desarrollo de Software y Negocios Digitales", href: "/carrera-desarrollo" },
  { label: "Marketing Digital, Comunicación y Diseño", href: "/carrera-marketing" },
];

const socials = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/tecnologicodesoftware/",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.97h-1.513c-1.491 0-1.956.93-1.956 1.887v2.267h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073Z"/>
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/tecnologicodesoftware/",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
      </svg>
    ),
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@tecnologicodesoftware",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.77a4.85 4.85 0 0 1-1.01-.08Z"/>
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/tecnologicodesoftware/",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
  {
    label: "X",
    href: "https://twitter.com/TecDeSoftware",
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.259 5.63 5.905-5.63Zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#01072a] text-white">
      {/* Main footer content */}
      <div className="max-w-[1320px] mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

        {/* Col 1 — Logo + tagline + socials */}
        <div className="flex flex-col gap-6 lg:col-span-1">
          <Link href="/">
            <img src="/shared/TecDeSw_Logo_White.png" alt="Tecnológico de Software" className="h-12 w-auto" />
          </Link>
          <p className="text-white/50 text-sm leading-relaxed max-w-[220px]">
            Formación tecnológica de vanguardia con triple titulación, modelo dual y enfoque bilingüe.
          </p>
          <div className="flex items-center gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="w-9 h-9 rounded-full flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all duration-200"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Col 2 — Navegación */}
        <div className="flex flex-col gap-5">
          <p className="text-xs font-semibold tracking-widest text-[#00aeea] uppercase">Menú</p>
          <ul className="flex flex-col gap-3">
            {nav.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="text-white/60 hover:text-white text-[15px] transition-colors duration-200"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3 — Carreras */}
        <div className="flex flex-col gap-5">
          <p className="text-xs font-semibold tracking-widest text-[#00aeea] uppercase">Oferta Educativa</p>
          <ul className="flex flex-col gap-3">
            {carreras.map((c) => (
              <li key={c.label}>
                <Link
                  href={c.href}
                  className="text-white/60 hover:text-white text-[15px] leading-snug transition-colors duration-200"
                >
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 4 — Contacto */}
        <div className="flex flex-col gap-5">
          <p className="text-xs font-semibold tracking-widest text-[#00aeea] uppercase">Contacto</p>
          <ul className="flex flex-col gap-4">
            <li className="flex items-start gap-3 text-white/60 text-[15px]">
              <svg className="shrink-0 mt-0.5" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z"/><circle cx="12" cy="10" r="3"/>
              </svg>
              <span>Calle 18 #103 x 23 y 25 Col. México, Mérida, México.</span>
            </li>
            <li className="flex items-center gap-3 text-white/60 text-[15px]">
              <svg className="shrink-0" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.6 3.42 2 2 0 0 1 3.55 1.26h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.8a16 16 0 0 0 6.29 6.29l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z"/>
              </svg>
              <a href="tel:+529992866905" className="hover:text-white transition-colors">+52 999 286 6905</a>
            </li>
            <li className="flex items-center gap-3 text-white/60 text-[15px]">
              <svg className="shrink-0" width="16" height="16" viewBox="0 0 30 30" fill="none">
                <path d="M15 2.5C8.096 2.5 2.5 8.096 2.5 15c0 2.29.627 4.432 1.716 6.27L2.5 27.5l6.395-1.686A12.435 12.435 0 0 0 15 27.5c6.904 0 12.5-5.596 12.5-12.5S21.904 2.5 15 2.5Z" fill="currentColor"/>
              </svg>
              <a href="https://api.whatsapp.com/send/?phone=5219994849242" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">+52 999 484 9242</a>
            </li>
            <li className="flex items-center gap-3 text-white/60 text-[15px]">
              <svg className="shrink-0" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
              </svg>
              <a href="mailto:contacto@tecdesoftware.edu.mx" className="hover:text-white transition-colors">contacto@tecdesoftware.edu.mx</a>
            </li>
          </ul>
        </div>
      </div>

      {/* Large brand text */}
      <div className="overflow-hidden border-t border-white/10">
        <p className="text-[clamp(48px,10vw,140px)] font-black text-white/5 leading-none px-4 select-none whitespace-nowrap">
          TECNOLÓGICO DE SOFTWARE
        </p>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-[1320px] mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-white/40 text-sm">
          <p>© 2026 Tecnológico de Software. Todos los derechos reservados.</p>
          <div className="flex items-center gap-4">
            <Link href="/aviso-de-privacidad" className="hover:text-white/70 transition-colors">Aviso de privacidad</Link>
            <span>·</span>
            <Link href="/aviso-de-privacidad-estudiantil" className="hover:text-white/70 transition-colors">Aviso de privacidad estudiantil</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
