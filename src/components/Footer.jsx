import { Phone, MessageCircle, MapPin } from "lucide-react";
import { COLORS, NAV_LINKS, PHONE_DISPLAY, PHONE_TEL, PHONE_WA } from "../constants";

export default function Footer() {
  return (
    <footer id="contact" style={{ background: COLORS.ink, color: COLORS.paper }}>
      <div className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2.5 mb-4">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center"
              style={{ background: `conic-gradient(from 0deg, ${COLORS.cyan}, ${COLORS.magenta}, ${COLORS.yellow}, ${COLORS.violet}, ${COLORS.cyan})` }}
            >
              <span className="w-7 h-7 rounded-full flex items-center justify-center font-bold text-[11px]" style={{ background: "#fff", color: COLORS.ink }}>
                AP
              </span>
            </div>
            <span className="font-bold">AlphaPrint</span>
          </div>
          <p className="text-sm opacity-60 leading-relaxed">Digital printing, offset printing and customised print &amp; gifts, all under one roof.</p>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase opacity-50 mb-4">Explore</h4>
          <ul className="space-y-2.5">
            {NAV_LINKS.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="text-sm opacity-70 hover:opacity-100 transition-opacity">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase opacity-50 mb-4">Specialities</h4>
          <ul className="space-y-2.5 text-sm opacity-70">
            <li>Corporate Gifting</li>
            <li>T-Shirt &amp; Apparel Printing</li>
            <li>Visiting Cards &amp; Stationery</li>
            <li>Xerox &amp; Documents</li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase opacity-50 mb-4">Get In Touch</h4>
          <div className="flex items-start gap-2.5 mb-3 text-sm opacity-70">
            <MapPin size={16} className="mt-0.5 flex-shrink-0" />
            [Shop No. &amp; Street], Bengaluru, Karnataka
          </div>
          <a href={`tel:${PHONE_TEL}`} className="flex items-center gap-2.5 mb-3 text-sm">
            <Phone size={16} /> {PHONE_DISPLAY}
          </a>
          <a href={`https://wa.me/${PHONE_WA}`} target="_blank" rel="noreferrer" className="flex items-center gap-2.5 text-sm">
            <MessageCircle size={16} /> Message on WhatsApp
          </a>
        </div>
      </div>

      <div className="text-center text-xs opacity-40 pb-8">© 2026 AlphaPrint Digital Solutions. All rights reserved.</div>
    </footer>
  );
}
