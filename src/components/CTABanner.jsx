import { Phone, MessageCircle } from "lucide-react";
import { COLORS, PHONE_DISPLAY, PHONE_TEL, PHONE_WA } from "../constants";

export default function CTABanner() {
  return (
    <section className="py-16 text-center" style={{ background: `linear-gradient(120deg, ${COLORS.violetDeep}, ${COLORS.violet})` }}>
      <div className="max-w-2xl mx-auto px-6">
        <h2 className="text-white font-bold mb-4" style={{ fontSize: "clamp(24px,3.6vw,34px)" }}>
          The Most Trusted Print Shop in the City
        </h2>
        <p className="text-white/70 text-sm mb-8">Walk in, call, or WhatsApp us — we'll quote you in minutes.</p>
        <div className="flex gap-4 justify-center flex-wrap">
          <a href={`tel:${PHONE_TEL}`} className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-semibold text-sm" style={{ background: "#fff", color: COLORS.ink }}>
            <Phone size={16} /> Call {PHONE_DISPLAY}
          </a>
          <a
            href={`https://wa.me/${PHONE_WA}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-semibold text-sm text-white"
            style={{ border: "1.4px solid rgba(255,255,255,0.4)" }}
          >
            <MessageCircle size={16} /> WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  );
}
