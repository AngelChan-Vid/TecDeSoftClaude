"use client";

import { useState } from "react";
import { Share2, ArrowRight } from "lucide-react";
import type { Curso } from "./cursosData";

export default function CursoCard({ curso }: { curso: Curso }) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const url = `${window.location.origin}/educacion-continua#${curso.slug}`;

    if (navigator.share) {
      try {
        await navigator.share({ title: curso.title, url });
      } catch {
        // usuario canceló el share sheet — no hacer nada
      }
      return;
    }

    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      id={curso.slug}
      className="h-full flex flex-col rounded-[24px] overflow-hidden bg-white shadow-[10px_10px_30px_0px_rgba(189,189,189,0.3),-10px_-10px_30px_0px_#f5f5f5]"
    >
      {/* Imagen + chip */}
      <div className="relative w-full aspect-[4/3] shrink-0">
        <img src={curso.image} alt={curso.title} className="w-full h-full object-cover" />
        <span className="absolute top-4 left-4 bg-[#ffc000] text-[#212121] text-xs font-semibold px-3 py-1.5 rounded-full">
          {curso.chip}
        </span>
      </div>

      {/* Contenido */}
      <div className="flex flex-col gap-3 p-5 flex-1">
        <h3 className="text-lg font-bold text-[#212121] leading-tight line-clamp-2 min-h-[2lh]">{curso.title}</h3>
        <p className="text-sm text-[#616161] leading-relaxed line-clamp-3 flex-1">{curso.description}</p>

        <div className="flex items-center justify-between gap-2 mt-2">
          <button
            onClick={handleShare}
            aria-label="Compartir curso"
            className="flex items-center justify-center w-10 h-10 rounded-full border border-[#e0e0e0] text-[#616161] hover:border-[#00aeea] hover:text-[#00aeea] transition-colors shrink-0"
          >
            <Share2 className="w-4 h-4" />
          </button>

          <a
            href={curso.href ?? "#contacto"}
            className="flex items-center gap-1.5 text-[#212121] font-semibold text-sm hover:text-[#00aeea] transition-colors"
          >
            Más información
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {copied && (
          <span className="text-xs text-[#00aeea] text-right">Link copiado</span>
        )}
      </div>
    </div>
  );
}
