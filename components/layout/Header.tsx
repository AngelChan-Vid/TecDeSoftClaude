"use client";

import { useState, useRef } from "react";

const imgLogo = "/shared/TecDeSw_Logo_White.png";

const carreras = [
  {
    title: "Desarrollo de Software y Negocios Digitales",
    image: "/home/carreras1.webp",
    href: "/carrera-desarrollo",
  },
  {
    title: "Marketing Digital, Comunicación y Diseño",
    image: "/home/carreras2.webp",
    href: "/carrera-marketing",
  },
  {
    title: "Educación continua",
    image: "/educacion-continua/hero-educacion-continua.webp",
    href: "/educacion-continua",
  },
];

const admisionLinks = [
  { label: "Admisiones", href: "/admisiones", image: "/admisiones/hero-admisiones.webp" },
  { label: "Becas y costos", href: "/becas-y-costos", image: "/becas/hero-becas.webp" },
];

const noticiasLinks = [
  { label: "Noticias", href: "/noticias", image: "" },
  { label: "Eventos", href: "/eventos", image: "" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [ofertaOpen, setOfertaOpen] = useState(false);
  const [admisionOpen, setAdmisionOpen] = useState(false);
  const [noticiasOpen, setNoticiasOpen] = useState(false);
  const ofertaRef = useRef<HTMLDivElement>(null);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 flex justify-center px-6 py-5"
      onMouseLeave={(e) => {
        if ((e.nativeEvent as PointerEvent).pointerType === "mouse") { setOfertaOpen(false); setAdmisionOpen(false); setNoticiasOpen(false); }
      }}
    >
      <nav
        style={{
          borderRadius: menuOpen ? "32px" : "9999px",
          transition: menuOpen ? "border-radius 0s" : "border-radius 0s 300ms",
        }}
        className="bg-[#01072a] w-full max-w-[1320px] overflow-hidden"
      >
        {/* Top bar — logo + desktop links + burger */}
        <div className="flex items-center justify-between px-8 py-4 h-[76px]">
          <a href="/" className="flex items-center shrink-0">
            <img src={imgLogo} alt="Tecnológico de Software" className="h-10 w-auto object-contain" />
          </a>

          {/* Nav links — desktop */}
          <div className="hidden md:flex items-center gap-6">
            <button
              className="flex items-center gap-1 text-white text-base hover:text-[#00aeea] transition-colors whitespace-nowrap"
              onMouseEnter={() => { setOfertaOpen(true); setAdmisionOpen(false); }}
            >
              Oferta educativa
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className={`transition-transform duration-200 ${ofertaOpen ? "rotate-180" : ""}`}>
                <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <a href="/el-tecnologico" className="text-white text-base hover:text-[#00aeea] transition-colors whitespace-nowrap">El Tecnológico</a>
            <button
              className="flex items-center gap-1 text-white text-base hover:text-[#00aeea] transition-colors whitespace-nowrap"
              onMouseEnter={() => { setAdmisionOpen(true); setOfertaOpen(false); setNoticiasOpen(false); }}
            >
              Admisión
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className={`transition-transform duration-200 ${admisionOpen ? "rotate-180" : ""}`}>
                <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button
              className="flex items-center gap-1 text-white text-base hover:text-[#00aeea] transition-colors whitespace-nowrap"
              onMouseEnter={() => { setNoticiasOpen(true); setOfertaOpen(false); setAdmisionOpen(false); }}
            >
              Noticias y eventos
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className={`transition-transform duration-200 ${noticiasOpen ? "rotate-180" : ""}`}>
                <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <a href="/contacto" className="text-white text-base hover:text-[#00aeea] transition-colors whitespace-nowrap">Contacto</a>
            <a href="https://tecdesoftware.sharepoint.com/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 border-2 border-[#00aeea] text-[#00aeea] font-semibold text-base px-4 py-2 rounded-full hover:bg-[#00aeea] hover:text-white transition-all whitespace-nowrap">
              IntraTec
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10 12.5C11.8409 12.5 13.3333 11.0076 13.3333 9.16667C13.3333 7.32572 11.8409 5.83333 10 5.83333C8.15906 5.83333 6.66667 7.32572 6.66667 9.16667C6.66667 11.0076 8.15906 12.5 10 12.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M3.33334 17.5C3.33334 14.7386 6.31810 12.5 10 12.5C13.6819 12.5 16.6667 14.7386 16.6667 17.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a href="/contacto" className="bg-[#00aeea] text-white font-semibold text-base px-4 py-2 rounded-full hover:bg-[#0099d0] transition-colors whitespace-nowrap">Más información</a>
          </div>

          {/* Hamburger — mobile */}
          <button className="md:hidden text-white p-2" onClick={() => setMenuOpen((o) => !o)} aria-label="Abrir menú">
            {menuOpen ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 6L6 18M6 6L18 18" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 12H21M3 6H21M3 18H21" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            )}
          </button>
        </div>

        {/* Mobile menu — expands inside the pill */}
        <div
          className={`md:hidden grid transition-[grid-template-rows] duration-300 ease-in-out ${menuOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
        >
          <div className="overflow-hidden">
            <div className="flex flex-col gap-4 px-6 pb-6 pt-2">
              <p className="text-white/50 text-sm font-medium">Oferta educativa</p>
              {carreras.map((c) => (
                <a key={c.title} href={c.href} onClick={() => setMenuOpen(false)} className="text-white text-base hover:text-[#00aeea] transition-colors pl-2">{c.title}</a>
              ))}
              <a href="/el-tecnologico" onClick={() => setMenuOpen(false)} className="text-white text-base hover:text-[#00aeea] transition-colors">El Tecnológico</a>
              <p className="text-white/50 text-sm font-medium">Admisión</p>
              {admisionLinks.map((l) => (
                <a key={l.label} href={l.href} onClick={() => setMenuOpen(false)} className="text-white text-base hover:text-[#00aeea] transition-colors pl-2">{l.label}</a>
              ))}
              <p className="text-white/50 text-sm font-medium">Noticias y eventos</p>
              {noticiasLinks.map((l) => (
                <a key={l.label} href={l.href} onClick={() => setMenuOpen(false)} className="text-white text-base hover:text-[#00aeea] transition-colors pl-2">{l.label}</a>
              ))}
              <a href="/contacto" onClick={() => setMenuOpen(false)} className="text-white text-base hover:text-[#00aeea] transition-colors">Contacto</a>
              <a href="https://tecdesoftware.sharepoint.com/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 border-2 border-[#00aeea] text-[#00aeea] font-semibold text-base px-4 py-2 rounded-full w-fit">IntraTec</a>
              <a href="/contacto" onClick={() => setMenuOpen(false)} className="bg-[#00aeea] text-white font-semibold text-base px-4 py-2 rounded-full w-fit">Más información</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Oferta educativa desktop dropdown */}
      {ofertaOpen && (
        <div
          className="hidden md:block absolute top-[76px] left-6 right-6 z-50 pt-5"
          onMouseLeave={() => setOfertaOpen(false)}
        >
          <div className="max-w-[560px] mx-auto bg-white rounded-[24px] p-6 shadow-[0_24px_80px_-12px_rgba(1,7,42,0.25)]">
            <div className="mb-5">
              <span className="text-[#212121] text-lg font-bold">Oferta educativa</span>
            </div>
            <div className="flex gap-4">
              {carreras.map((c) => (
                <a key={c.title} href={c.href} onClick={() => setOfertaOpen(false)} className="flex-1 flex flex-col gap-3 group">
                  <div className="w-full aspect-[4/3] rounded-[16px] overflow-hidden bg-[#e8e8e8] flex items-center justify-center">
                    {c.image ? (
                      <img src={c.image} alt={c.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"/>
                    ) : (
                      <span className="text-[#212121]/30 text-sm">imagen</span>
                    )}
                  </div>
                  <span className="text-[#212121] text-sm font-semibold leading-tight group-hover:text-[#00aeea] transition-colors">{c.title}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Admisión desktop dropdown */}
      {admisionOpen && (
        <div
          className="hidden md:block absolute top-[76px] left-6 right-6 z-50 pt-5"
          onMouseLeave={() => setAdmisionOpen(false)}
        >
          <div className="max-w-[560px] mx-auto bg-white rounded-[24px] p-6 shadow-[0_24px_80px_-12px_rgba(1,7,42,0.25)]">
            <div className="mb-5">
              <span className="text-[#212121] text-lg font-bold">Admisión</span>
            </div>
            <div className="flex gap-4">
              {admisionLinks.map((l) => (
                <a key={l.label} href={l.href} onClick={() => setAdmisionOpen(false)} className="flex-1 flex flex-col gap-3 group">
                  <div className="w-full aspect-[4/3] rounded-[16px] overflow-hidden">
                    <img src={l.image} alt={l.label} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"/>
                  </div>
                  <span className="text-[#212121] text-sm font-semibold leading-tight group-hover:text-[#00aeea] transition-colors">{l.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Noticias y eventos desktop dropdown */}
      {noticiasOpen && (
        <div
          className="hidden md:block absolute top-[76px] left-6 right-6 z-50 pt-5"
          onMouseLeave={() => setNoticiasOpen(false)}
        >
          <div className="max-w-[560px] mx-auto bg-white rounded-[24px] p-6 shadow-[0_24px_80px_-12px_rgba(1,7,42,0.25)]">
            <div className="mb-5">
              <span className="text-[#212121] text-lg font-bold">Noticias y eventos</span>
            </div>
            <div className="flex gap-4">
              {noticiasLinks.map((l) => (
                <a key={l.label} href={l.href} onClick={() => setNoticiasOpen(false)} className="flex-1 flex flex-col gap-3 group">
                  <div className="w-full aspect-[4/3] rounded-[16px] overflow-hidden bg-[#e8e8e8] flex items-center justify-center">
                    <span className="text-[#212121]/30 text-sm">imagen</span>
                  </div>
                  <span className="text-[#212121] text-sm font-semibold leading-tight group-hover:text-[#00aeea] transition-colors">{l.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
