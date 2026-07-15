"use client";

import React, { useEffect, useRef } from "react";
import FadeIn from "@/components/ui/FadeIn";

export type TestimonialT = {
  name: string;
  carrera: string;
  quote: string;
};

const Card = ({ t }: { t: TestimonialT }) => (
  <div className="mx-3 p-5 rounded-[20px] w-[240px] sm:w-[320px] sm:p-6 shrink-0 bg-white shadow-[10px_10px_30px_0px_rgba(189,189,189,0.3),-10px_-10px_30px_0px_#f5f5f5] flex flex-col gap-4 select-none">
    <p className="text-[15px] text-[#212121] leading-relaxed flex-1">
      "{t.quote}"
    </p>
    <div className="flex flex-col gap-[2px] border-t border-[#eeeeee] pt-4">
      <p className="text-[15px] font-bold text-[#01072a]">{t.name}</p>
      <p className="text-[13px] text-[#00aeea]">{t.carrera}</p>
    </div>
  </div>
);

function MarqueeRow({
  data,
  reverse = false,
  speed = 30,
}: {
  data: TestimonialT[];
  reverse?: boolean;
  speed?: number;
}) {
  const doubled = React.useMemo(() => [...data, ...data], [data]);
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const halfWidthRef = useRef(0);
  const pausedRef = useRef(false);
  const draggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartOffsetRef = useRef(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const measure = () => {
      halfWidthRef.current = track.scrollWidth / 2;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);

    const dir = reverse ? 1 : -1;
    const pxPerSecond = halfWidthRef.current > 0 ? halfWidthRef.current / speed : 0;
    let last = performance.now();
    let raf: number;

    const normalize = () => {
      const half = halfWidthRef.current;
      if (half <= 0) return;
      offsetRef.current = ((offsetRef.current % half) + half) % half;
    };

    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;

      if (!pausedRef.current && !draggingRef.current) {
        const speedNow = halfWidthRef.current / speed;
        offsetRef.current += dir * speedNow * dt;
        normalize();
      }

      track.style.transform = `translateX(${-offsetRef.current}px)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [reverse, speed]);

  const startDrag = (clientX: number) => {
    draggingRef.current = true;
    pausedRef.current = true;
    dragStartXRef.current = clientX;
    dragStartOffsetRef.current = offsetRef.current;
  };

  const moveDrag = (clientX: number) => {
    if (!draggingRef.current) return;
    const delta = clientX - dragStartXRef.current;
    offsetRef.current = dragStartOffsetRef.current - delta;
  };

  const endDrag = () => {
    draggingRef.current = false;
    pausedRef.current = false;
  };

  return (
    <div
      className="relative w-full overflow-hidden"
      onMouseEnter={() => (pausedRef.current = true)}
      onMouseLeave={() => {
        pausedRef.current = false;
        endDrag();
      }}
    >
      <div className="pointer-events-none absolute left-0 top-0 h-full w-24 z-10 bg-gradient-to-r from-[#eeeeee] to-transparent" />
      <div
        ref={trackRef}
        className="flex min-w-[200%] cursor-grab active:cursor-grabbing touch-pan-y"
        onMouseDown={(e) => startDrag(e.clientX)}
        onMouseMove={(e) => moveDrag(e.clientX)}
        onMouseUp={endDrag}
        onTouchStart={(e) => startDrag(e.touches[0].clientX)}
        onTouchMove={(e) => moveDrag(e.touches[0].clientX)}
        onTouchEnd={endDrag}
      >
        {doubled.map((t, i) => (
          <Card key={i} t={t} />
        ))}
      </div>
      <div className="pointer-events-none absolute right-0 top-0 h-full w-24 z-10 bg-gradient-to-l from-[#eeeeee] to-transparent" />
    </div>
  );
}

export default function Testimoniales({
  row1,
  row2,
}: {
  row1: TestimonialT[];
  row2: TestimonialT[];
}) {
  return (
    <section className="py-[100px] flex flex-col justify-center gap-12 overflow-hidden">
      <FadeIn>
        <div className="px-6 flex flex-col gap-5 items-center text-center max-w-[874px] mx-auto">
          <span className="inline-flex bg-[#ffc000] text-[#212121] text-base px-4 py-2 rounded-full">
            Lo que dicen nuestros estudiantes
          </span>
          <h2 className="text-[clamp(36px,5vw,64px)] font-black leading-[1.1] text-[#00aeea]">
            Historias reales del Tec
          </h2>
        </div>
      </FadeIn>

      <div className="flex flex-col gap-5">
        <MarqueeRow data={row1} reverse={false} speed={35} />
        <MarqueeRow data={row2} reverse={true} speed={35} />
      </div>
    </section>
  );
}
