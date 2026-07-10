import { Phone, ShieldCheck, Zap } from "lucide-react";
import { COLORS, PHONE_DISPLAY, PHONE_TEL } from "../constants";
import TSP2 from "../assets/TSP2.jpg";

function PrintShopVisual() {
  return (
    <div className="relative w-full aspect-square max-w-[420px] sm:max-w-[460px] lg:max-w-[480px] mx-auto">
      {/* Decorative background splash layer for artistic depth */}
      <div 
        className="absolute inset-0 opacity-20 animate-pulse"
        style={{
          background: `linear-gradient(135deg, ${COLORS.magenta}, ${COLORS.violet})`,
          borderRadius: "42% 58% 70% 30% / 45% 45% 55% 55%",
          transform: "rotate(-6deg) scale(1.04)",
        }}
      />
      
      {/* Expanded Main Fluid Splatter Image */}
      <div 
        className="w-full h-full overflow-hidden shadow-2xl border-4 border-white transition-all duration-500 hover:rotate-1"
        style={{
          // Fluid asymmetrical border radii to construct a beautiful custom droplet shape natively
          borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%",
          transform: "rotate(-2deg)",
        }}
      >
        <img
          src={TSP2}
          alt="AlphaPrint production facility composite showing commercial printers and vibrant apparel"
          className="w-full h-full object-cover scale-110 -rotate-2 transition-transform duration-500 hover:scale-105"
        />
      </div>
    </div>
  );
}

export default function CompleteSection() {
  return (
    <section className="py-20 overflow-hidden" style={{ background: COLORS.paper2 }}>
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
        
        {/* Expanded Image Column Space (Now occupying a full 6 out of 12 grid spaces) */}
        <div className="w-full lg:col-span-6 order-2 lg:order-1 flex justify-center">
          <PrintShopVisual />
        </div>

        {/* Content Box (Balanced cleanly alongside the expanded visual) */}
        <div className="order-1 lg:order-2 lg:col-span-6 z-10 lg:pl-4">
          <span className="text-xs font-bold uppercase tracking-wider" style={{ color: COLORS.magenta }}>
            Make Your Ideas With AlphaPrint
          </span>
          <h2 className="font-extrabold mt-3 mb-5 text-gray-950 tracking-tight leading-tight" style={{ fontSize: "clamp(28px, 3.6vw, 42px)" }}>
            AlphaPrint Provides <br className="hidden sm:inline" /> 100% Complete Printing
          </h2>
          <p className="opacity-75 text-sm leading-relaxed mb-8 max-w-md text-gray-700">
            From a single business card to a bulk run of branded T-shirts, everything is printed and finished
            in-house — no middlemen, no guesswork.
          </p>

          {/* Features Checklist */}
          <div className="space-y-6 mb-10">
            <div className="flex gap-4 items-center">
              <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 bg-white shadow-sm border border-gray-100">
                <ShieldCheck size={20} color={COLORS.violet} strokeWidth={2.5} />
              </div>
              <div>
                <h4 className="font-bold text-sm text-gray-900">Reliable Quality</h4>
                <p className="text-sm opacity-60 text-gray-600">Consistent colour and finish on every single order, big or small.</p>
              </div>
            </div>
            
            <div className="flex gap-4 items-center">
              <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 bg-white shadow-sm border border-gray-100">
                <Zap size={20} color={COLORS.violet} strokeWidth={2.5} />
              </div>
              <div>
                <h4 className="font-bold text-sm text-gray-900">Fast Turnaround</h4>
                <p className="text-sm opacity-60 text-gray-600">Digital and offset printing in-house means quicker delivery.</p>
              </div>
            </div>
          </div>

          {/* CTA Interface */}
          <div className="flex items-center gap-6 flex-wrap">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full px-8 py-4 font-bold text-sm text-white shadow-md hover:opacity-95 transition-all duration-200"
              style={{ background: COLORS.violet }}
            >
              Discover More
            </a>
            
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-full flex items-center justify-center bg-white shadow-sm border border-gray-100">
                <Phone size={18} color={COLORS.violet} strokeWidth={2.5} />
              </div>
              <div className="leading-tight">
                <div className="text-xs opacity-50 font-semibold tracking-wide uppercase text-gray-500">Call to Expert</div>
                <a href={`tel:${PHONE_TEL}`} className="font-extrabold text-sm text-gray-950 hover:underline transition-all">
                  {PHONE_DISPLAY}
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}