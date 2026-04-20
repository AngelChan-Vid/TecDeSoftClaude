/**
 * DeformedStage — Reusable template for the "deformed image" layout pattern.
 *
 * The image fills the stage and is dynamically clipped to step around two
 * overlay containers positioned at diagonal corners. All 8 path corners are
 * properly rounded at radius R using SVG arcs:
 *   - Right-turn (outer/convex) corners → sweep=1
 *   - Left-turn (inner/concave) corners → sweep=0
 *
 * Two supported configurations:
 *
 *   "topRight + bottomLeft"  (Hero style)
 *   ┌──────────────[  A  ]┐
 *   │                     │
 *   │    image            │
 *   │                     │
 *   └[  B  ]──────────────┘
 *
 *   "topLeft + bottomRight"  (Becas style)
 *   ┌[  A  ]──────────────┐
 *   │                     │
 *   │    image            │
 *   │                     │
 *   └──────────────[  B  ]┘
 *
 * Usage:
 *   <DeformedStage
 *     src="/my-photo.png"
 *     alt="Description"
 *     config="topRight+bottomLeft"
 *     overlayA={<YourChipOrBadge />}
 *     overlayAClass="pt-5 pr-5 pb-5 pl-[30px]"
 *     overlayB={<YourTextBlock />}
 *     overlayBClass="pt-5 pr-[30px] pb-5 pl-5"
 *     className="h-[520px] md:h-[580px] lg:h-[640px]"
 *   />
 *
 * The inner corner of each overlay (the corner that faces the image) is
 * automatically rounded at R px. Apply the matching Tailwind class to your
 * overlay content div via overlayAClass / overlayBClass:
 *   config "topRight+bottomLeft" → A needs rounded-bl-[40px], B needs rounded-tr-[40px]
 *   config "topLeft+bottomRight" → A needs rounded-br-[40px], B needs rounded-tl-[40px]
 */

"use client";

import { useRef, useEffect, ReactNode } from "react";

const R = 40;

type Config = "topRight+bottomLeft" | "topLeft+bottomRight";

interface DeformedStageProps {
  src: string;
  alt: string;
  config: Config;
  overlayA: ReactNode;
  overlayAClass?: string;
  overlayB: ReactNode;
  overlayBClass?: string;
  /** Extra classes for the stage div (height, etc.) */
  className?: string;
}

export default function DeformedStage({
  src,
  alt,
  config,
  overlayA,
  overlayAClass = "",
  overlayB,
  overlayBClass = "",
  className = "h-[520px] md:h-[580px] lg:h-[640px]",
}: DeformedStageProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const refA = useRef<HTMLDivElement>(null);
  const refB = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const compute = () => {
      const stage = stageRef.current;
      const A = refA.current;
      const B = refB.current;
      const imgEl = imgRef.current;
      if (!stage || !A || !B || !imgEl) return;

      const W = stage.offsetWidth;
      const H = stage.offsetHeight;
      const aw = A.offsetWidth;
      const ah = A.offsetHeight;
      const bw = B.offsetWidth;
      const bh = B.offsetHeight;

      let path: string;

      if (config === "topRight+bottomLeft") {
        // A = top-right overlay, B = bottom-left overlay
        // Inner corners: A's BL (sweep=0) and B's TR (sweep=0)
        path = [
          `M ${R} 0`,
          `L ${W - aw - R} 0`,
          `A ${R} ${R} 0 0 1 ${W - aw} ${R}`,            // A top-left outer (right turn)
          `L ${W - aw} ${ah - R}`,
          `A ${R} ${R} 0 0 0 ${W - aw + R} ${ah}`,        // A bottom-left inner (left turn)
          `L ${W - R} ${ah}`,
          `A ${R} ${R} 0 0 1 ${W} ${ah + R}`,             // right edge below A (right turn)
          `L ${W} ${H - R}`,
          `A ${R} ${R} 0 0 1 ${W - R} ${H}`,              // stage BR (right turn)
          `L ${bw + R} ${H}`,
          `A ${R} ${R} 0 0 1 ${bw} ${H - R}`,             // B bottom-right outer (right turn)
          `L ${bw} ${H - bh + R}`,
          `A ${R} ${R} 0 0 0 ${bw - R} ${H - bh}`,        // B top-right inner (left turn)
          `L ${R} ${H - bh}`,
          `A ${R} ${R} 0 0 1 ${0} ${H - bh - R}`,         // left edge rejoin (right turn)
          `L 0 ${R}`,
          `A ${R} ${R} 0 0 1 ${R} ${0}`,                  // stage TL (right turn)
          `Z`,
        ].join(" ");
      } else {
        // config === "topLeft+bottomRight"
        // A = top-left overlay, B = bottom-right overlay
        // Inner corners: A's BR (sweep=0) and B's TL (sweep=0)
        path = [
          `M ${aw + R} 0`,
          `L ${W - R} 0`,
          `A ${R} ${R} 0 0 1 ${W} ${R}`,                  // stage TR (right turn)
          `L ${W} ${H - bh - R}`,
          `A ${R} ${R} 0 0 1 ${W - R} ${H - bh}`,         // B top-right outer (right turn)
          `L ${W - bw + R} ${H - bh}`,
          `A ${R} ${R} 0 0 0 ${W - bw} ${H - bh + R}`,    // B top-left inner (left turn)
          `L ${W - bw} ${H - R}`,
          `A ${R} ${R} 0 0 1 ${W - bw - R} ${H}`,         // B bottom-left outer (right turn)
          `L ${R} ${H}`,
          `A ${R} ${R} 0 0 1 ${0} ${H - R}`,              // stage BL (right turn)
          `L 0 ${ah + R}`,
          `A ${R} ${R} 0 0 1 ${R} ${ah}`,                 // A bottom-left outer (right turn)
          `L ${aw - R} ${ah}`,
          `A ${R} ${R} 0 0 0 ${aw} ${ah - R}`,            // A bottom-right inner (left turn)
          `L ${aw} ${R}`,
          `A ${R} ${R} 0 0 1 ${aw + R} ${0}`,             // A top-right outer (right turn)
          `Z`,
        ].join(" ");
      }

      imgEl.style.clipPath = `path('${path}')`;
    };

    const ro = new ResizeObserver(compute);
    [stageRef, refA, refB].forEach(r => r.current && ro.observe(r.current));
    compute();
    return () => ro.disconnect();
  }, [config]);

  const isTopRight = config === "topRight+bottomLeft";

  return (
    <div ref={stageRef} className={`relative ${className}`}>
      {/* Image — clip-path applied dynamically */}
      <div ref={imgRef} className="absolute inset-0 overflow-hidden">
        <img src={src} alt={alt} className="w-full h-full object-cover object-center" />
      </div>

      {/* Overlay A */}
      <div
        ref={refA}
        className={`absolute z-20 w-fit bg-[#eeeeee] ${
          isTopRight ? "top-0 right-0 rounded-bl-[40px]" : "top-0 left-0 rounded-br-[40px]"
        } ${overlayAClass}`}
      >
        {overlayA}
      </div>

      {/* Overlay B */}
      <div
        ref={refB}
        className={`absolute z-10 w-fit bg-[#eeeeee] ${
          isTopRight ? "bottom-0 left-0 rounded-tr-[40px]" : "bottom-0 right-0 rounded-tl-[40px]"
        } ${overlayBClass}`}
      >
        {overlayB}
      </div>
    </div>
  );
}
