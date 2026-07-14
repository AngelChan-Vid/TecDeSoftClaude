"use client";

import { useEffect, useState } from "react";
import { EVENT } from "./eventConfig";

const UNITS = [
  { key: "dias", label: "Días" },
  { key: "horas", label: "Horas" },
  { key: "minutos", label: "Minutos" },
  { key: "segundos", label: "Segundos" },
] as const;

function getTimeLeft() {
  const diff = new Date(EVENT.targetDateISO).getTime() - Date.now();
  const clamped = Math.max(diff, 0);
  return {
    dias: Math.floor(clamped / (1000 * 60 * 60 * 24)),
    horas: Math.floor((clamped / (1000 * 60 * 60)) % 24),
    minutos: Math.floor((clamped / (1000 * 60)) % 60),
    segundos: Math.floor((clamped / 1000) % 60),
  };
}

export default function CountdownOpenHouse() {
  const [timeLeft, setTimeLeft] = useState<ReturnType<typeof getTimeLeft> | null>(null);

  useEffect(() => {
    setTimeLeft(getTimeLeft());
    const interval = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-3 sm:gap-4">
      {UNITS.map((u) => (
        <div key={u.key} className="flex flex-col items-center gap-1 min-w-[56px] sm:min-w-[68px]">
          <span className="flex items-center justify-center w-full h-14 sm:h-16 rounded-2xl bg-white/10 text-white text-2xl sm:text-3xl font-black tabular-nums">
            {timeLeft ? String(timeLeft[u.key]).padStart(2, "0") : "--"}
          </span>
          <span className="text-white/60 text-[11px] sm:text-xs font-medium uppercase tracking-wide">{u.label}</span>
        </div>
      ))}
    </div>
  );
}
