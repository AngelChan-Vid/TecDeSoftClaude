"use client";

import { useState } from "react";

const imgLogo = "/shared/TecDeSw_Logo_White.png";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-6 py-5">
      <nav className="flex items-center justify-between bg-[#01072a] rounded-full px-8 py-4 w-full max-w-[1320px] h-[76px]">
        {/* Logo */}
        <a href="/" className="flex items-center shrink-0">
          <img
            src={imgLogo}
            alt="Tecnológico de Software"
            className="h-10 w-auto object-contain"
          />
        </a>

        {/* Nav links — desktop */}
        <div className="hidden md:flex items-center gap-6">
          <a href="#oferta" className="text-white text-base hover:text-[#00aeea] transition-colors whitespace-nowrap">
            Oferta educativa
          </a>
          <a href="/el-tecnologico" className="text-white text-base hover:text-[#00aeea] transition-colors whitespace-nowrap">
            El Tecnológico
          </a>
          <a href="#contacto" className="text-white text-base hover:text-[#00aeea] transition-colors whitespace-nowrap">
            Contacto
          </a>

          <a
            href="#"
            className="flex items-center gap-2 border-2 border-[#00aeea] text-[#00aeea] font-semibold text-base px-4 py-2 rounded-full hover:bg-[#00aeea] hover:text-white transition-all whitespace-nowrap"
          >
            IntraTec
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M10 12.5C11.8409 12.5 13.3333 11.0076 13.3333 9.16667C13.3333 7.32572 11.8409 5.83333 10 5.83333C8.15906 5.83333 6.66667 7.32572 6.66667 9.16667C6.66667 11.0076 8.15906 12.5 10 12.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M3.33334 17.5C3.33334 14.7386 6.31810 12.5 10 12.5C13.6819 12.5 16.6667 14.7386 16.6667 17.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>

          <a
            href="#contacto"
            className="bg-[#00aeea] text-white font-semibold text-base px-4 py-2 rounded-full hover:bg-[#0099d0] transition-colors whitespace-nowrap"
          >
            Más información
          </a>
        </div>

        {/* Hamburger — mobile */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Abrir menú"
        >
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
      </nav>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden absolute top-[96px] left-6 right-6 bg-[#01072a] rounded-2xl px-6 py-6 flex flex-col gap-4">
          <a href="#oferta" onClick={() => setMenuOpen(false)} className="text-white text-base hover:text-[#00aeea] transition-colors">Oferta educativa</a>
          <a href="/el-tecnologico" onClick={() => setMenuOpen(false)} className="text-white text-base hover:text-[#00aeea] transition-colors">El Tecnológico</a>
          <a href="#contacto" onClick={() => setMenuOpen(false)} className="text-white text-base hover:text-[#00aeea] transition-colors">Contacto</a>
          <a href="#" className="flex items-center gap-2 border-2 border-[#00aeea] text-[#00aeea] font-semibold text-base px-4 py-2 rounded-full w-fit">IntraTec</a>
          <a href="#contacto" onClick={() => setMenuOpen(false)} className="bg-[#00aeea] text-white font-semibold text-base px-4 py-2 rounded-full w-fit">Más información</a>
        </div>
      )}
    </header>
  );
}
