"use client";

import { useState } from "react";

const socials = [
  {
    label: "Contáctanos",
    href: "https://api.whatsapp.com/send/?phone=5219994849242&text&type=phone_number&app_absent=0",
    bg: "#25d366",
    icon: (
      <svg width="22" height="22" viewBox="0 0 30 30" fill="none">
        <path d="M15 2.5C8.096 2.5 2.5 8.096 2.5 15c0 2.29.627 4.432 1.716 6.27L2.5 27.5l6.395-1.686A12.435 12.435 0 0 0 15 27.5c6.904 0 12.5-5.596 12.5-12.5S21.904 2.5 15 2.5Z" fill="white"/>
        <path d="M21.5 18.3c-.3-.15-1.77-.873-2.044-.972-.274-.1-.473-.15-.673.15-.2.298-.773.972-.947 1.172-.174.199-.348.224-.648.075-.3-.15-1.266-.467-2.412-1.488-.891-.795-1.493-1.776-1.667-2.076-.174-.3-.018-.462.13-.61.134-.133.3-.348.449-.522.15-.174.2-.299.3-.498.1-.2.05-.374-.025-.523-.075-.15-.673-1.62-.922-2.22-.242-.582-.488-.503-.673-.512l-.573-.01c-.2 0-.523.075-.797.374-.274.3-1.047 1.023-1.047 2.494s1.072 2.893 1.222 3.092c.15.2 2.11 3.22 5.11 4.514.714.308 1.272.492 1.707.63.717.228 1.37.195 1.886.118.575-.085 1.77-.723 2.02-1.421.248-.698.248-1.297.173-1.422-.074-.124-.273-.199-.573-.348Z" fill="#25d366"/>
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/tecnologicodesoftware/",
    bg: "#1877f2",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
        <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.97h-1.513c-1.491 0-1.956.93-1.956 1.887v2.267h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073Z"/>
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/tecnologicodesoftware/",
    bg: "linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
      </svg>
    ),
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@tecnologicodesoftware",
    bg: "#010101",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.77a4.85 4.85 0 0 1-1.01-.08Z"/>
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/tecnologicodesoftware/",
    bg: "#0a66c2",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
  {
    label: "X",
    href: "https://twitter.com/TecDeSoftware",
    bg: "#000000",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.259 5.63 5.905-5.63Zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
];

export default function FloatingMenu() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Gooey SVG filter */}
      <svg className="absolute w-0 h-0" aria-hidden="true">
        <defs>
          <filter id="gooey">
            <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur" />
            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8" result="goo" />
            <feComposite in="SourceGraphic" in2="goo" operator="atop"/>
          </filter>
        </defs>
      </svg>

      <div
        className="fixed bottom-6 right-6 z-50 flex flex-col items-center gap-3"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
      >
        {/* Social items — staggered upwards */}
        <div className="flex flex-col items-center gap-3" style={{ filter: "url(#gooey)" }}>
          {socials.map((s, i) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all duration-300"
              style={{
                background: s.bg,
                opacity: open ? 1 : 0,
                transform: open ? "scale(1) translateY(0)" : "scale(0.4) translateY(40px)",
                transitionDelay: open ? `${i * 50}ms` : `${(socials.length - 1 - i) * 30}ms`,
                pointerEvents: open ? "auto" : "none",
              }}
            >
              {s.icon}
            </a>
          ))}

          {/* Main WhatsApp trigger button */}
          <div
            aria-label="Abrir menú de contacto"
            className="w-14 h-14 rounded-full flex items-center justify-center shadow-xl transition-transform duration-300 hover:scale-110 cursor-pointer"
            style={{ backgroundColor: "#25d366" }}
          >
            <svg width="28" height="28" viewBox="0 0 30 30" fill="none">
              <path d="M15 2.5C8.096 2.5 2.5 8.096 2.5 15c0 2.29.627 4.432 1.716 6.27L2.5 27.5l6.395-1.686A12.435 12.435 0 0 0 15 27.5c6.904 0 12.5-5.596 12.5-12.5S21.904 2.5 15 2.5Z" fill="white"/>
              <path d="M21.5 18.3c-.3-.15-1.77-.873-2.044-.972-.274-.1-.473-.15-.673.15-.2.298-.773.972-.947 1.172-.174.199-.348.224-.648.075-.3-.15-1.266-.467-2.412-1.488-.891-.795-1.493-1.776-1.667-2.076-.174-.3-.018-.462.13-.61.134-.133.3-.348.449-.522.15-.174.2-.299.3-.498.1-.2.05-.374-.025-.523-.075-.15-.673-1.62-.922-2.22-.242-.582-.488-.503-.673-.512l-.573-.01c-.2 0-.523.075-.797.374-.274.3-1.047 1.023-1.047 2.494s1.072 2.893 1.222 3.092c.15.2 2.11 3.22 5.11 4.514.714.308 1.272.492 1.707.63.717.228 1.37.195 1.886.118.575-.085 1.77-.723 2.02-1.421.248-.698.248-1.297.173-1.422-.074-.124-.273-.199-.573-.348Z" fill="#25d366"/>
            </svg>
          </div>
        </div>

        {/* Tooltip labels — one per icon row, same order */}
        <div className="absolute bottom-[68px] right-16 flex flex-col items-end gap-3 pointer-events-none">
          {socials.map((s, i) => (
            <div
              key={s.label}
              className="bg-[#01072a] text-white text-xs font-semibold px-3 py-1.5 rounded-full whitespace-nowrap shadow transition-all duration-300"
              style={{
                opacity: open ? 1 : 0,
                transform: open ? "translateX(0)" : "translateX(8px)",
                transitionDelay: open ? `${i * 50 + 80}ms` : "0ms",
              }}
            >
              {s.label}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
