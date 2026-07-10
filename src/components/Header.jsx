import { useState } from "react";
import { Link } from "react-router-dom";
import { Phone, Search, Menu, X } from "lucide-react";
import { COLORS, NAV_LINKS, PHONE_DISPLAY, PHONE_TEL } from "../constants";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* TOP UTILITY BAR */}
      <div className="hidden md:block text-xs py-2" style={{ background: COLORS.paper2 }}>
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between opacity-70">
          <span>Walk-ins welcome · Bengaluru, Karnataka</span>
          <span>Same-day Xerox &amp; Prints Available</span>
        </div>
      </div>

      <header className="sticky top-0 z-50 backdrop-blur bg-white/90" style={{ borderBottom: `1px solid ${COLORS.line}` }}>
        <div className="max-w-6xl mx-auto px-6 py-3.5 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2.5 flex-shrink-0">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{ background: `conic-gradient(from 0deg, ${COLORS.cyan}, ${COLORS.magenta}, ${COLORS.yellow}, ${COLORS.violet}, ${COLORS.cyan})` }}
            >
              <span className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs" style={{ background: "#fff" }}>
                AP
              </span>
            </div>
            <span className="font-bold text-lg">AlphaPrint</span>
          </Link>

          <nav className="hidden lg:flex gap-7 items-center">
            {NAV_LINKS.map((l) => (
              l.href.startsWith("/") ? (
                <Link key={l.label} to={l.href} className="text-sm font-medium opacity-75 hover:opacity-100 transition-opacity">
                  {l.label}
                </Link>
              ) : (
                <a key={l.label} href={l.href} className="text-sm font-medium opacity-75 hover:opacity-100 transition-opacity">
                  {l.label}
                </a>
              )
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <div className="hidden lg:flex items-center gap-2 rounded-full px-4 py-2 text-sm" style={{ background: COLORS.paper2 }}>
              <Search size={14} className="opacity-50" />
              <span className="opacity-40">Search services…</span>
            </div>
            <a
              href={`tel:${PHONE_TEL}`}
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
              style={{ background: COLORS.violet }}
            >
              Get a Quote
            </a>
          </div>

          <button className="lg:hidden p-1.5" onClick={() => setMenuOpen((v) => !v)} aria-label="Menu">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {menuOpen && (
          <div className="lg:hidden px-6 pb-4 flex flex-col gap-3" style={{ borderTop: `1px solid ${COLORS.line}` }}>
            {NAV_LINKS.map((l) => (
              l.href.startsWith("/") ? (
                <Link key={l.label} to={l.href} className="text-sm font-medium py-1" onClick={() => setMenuOpen(false)}>
                  {l.label}
                </Link>
              ) : (
                <a key={l.label} href={l.href} className="text-sm font-medium py-1" onClick={() => setMenuOpen(false)}>
                  {l.label}
                </a>
              )
            ))}
            <a
              href={`tel:${PHONE_TEL}`}
              className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white mt-1"
              style={{ background: COLORS.violet }}
            >
              <Phone size={15} /> Call {PHONE_DISPLAY}
            </a>
          </div>
        )}
      </header>
    </>
  );
}
