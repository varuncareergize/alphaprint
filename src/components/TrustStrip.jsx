import { Palette, ShieldCheck, Zap } from "lucide-react";
import { COLORS } from "../constants";

const ITEMS = [
  { Icon: Palette, title: "Quality Design", desc: "In-house design help with your logo, text or artwork." },
  { Icon: ShieldCheck, title: "100% Satisfaction", desc: "We reprint or fix it if it isn't right — no fuss." },
  { Icon: Zap, title: "Fast Turnaround", desc: "Same-day xerox and prints, quick bulk order pricing." },
];

export default function TrustStrip() {
  return (
    <section className="py-12" style={{ borderBottom: `1px solid ${COLORS.line}` }}>
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-3 gap-8">
        {ITEMS.map(({ Icon, title, desc }) => (
          <div key={title} className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: COLORS.paper2 }}>
              <Icon size={20} color={COLORS.violet} />
            </div>
            <div>
              <h3 className="font-bold text-[15px] mb-1">{title}</h3>
              <p className="text-sm opacity-60 leading-relaxed">{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
