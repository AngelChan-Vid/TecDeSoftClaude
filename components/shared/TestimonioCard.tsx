import { Quote } from "lucide-react";

type Testimonio = {
  name: string;
  role: string;
  quote: string;
  photo: string;
};

export default function TestimonioCard({ t, highlighted }: { t: Testimonio; highlighted: boolean }) {
  return (
    <div
      className={`relative flex flex-col items-center text-center rounded-[24px] pt-14 pb-8 px-6 ${
        highlighted
          ? "bg-[#01072a] md:scale-110 z-10 shadow-[0_20px_50px_-12px_rgba(1,7,42,0.4)]"
          : "bg-white shadow-[10px_10px_30px_0px_rgba(189,189,189,0.3),-10px_-10px_30px_0px_#f5f5f5]"
      }`}
    >
      <div
        className={`absolute -top-10 w-20 h-20 rounded-full overflow-hidden border-4 ${
          highlighted ? "border-[#01072a]" : "border-white"
        }`}
      >
        <img src={t.photo} alt={t.name} className="w-full h-full object-cover" />
      </div>

      <p className={`font-bold text-lg ${highlighted ? "text-white" : "text-[#00aeea]"}`}>{t.name}</p>
      <p className={`text-xs font-semibold mt-0.5 ${highlighted ? "text-white/70" : "text-[#01072a]"}`}>
        {t.role}
      </p>

      <Quote className={`w-6 h-6 mt-4 ${highlighted ? "text-white/30" : "text-[#00aeea]/40"}`} fill="currentColor" />

      <p className={`mt-2 text-[15px] leading-relaxed ${highlighted ? "text-white/85" : "text-[#212121]"}`}>
        &ldquo;{t.quote}&rdquo;
      </p>
    </div>
  );
}
