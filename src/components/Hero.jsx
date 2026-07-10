import { Phone, ArrowRight } from "lucide-react";
import { COLORS, PHONE_DISPLAY, PHONE_TEL } from "../constants";
import girl1 from "../assets/girl1.jpg";
import girl2 from "../assets/boys2.jpg";

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-16 md:py-24 flex items-center min-h-[650px]" style={{ background: "linear-gradient(135deg, #f4fbfd 0%, #fffdf9 100%)" }}>
      
      {/* Editorial Watermark Background */}
      <div className="absolute right-10 top-1/2 -translate-y-1/2 font-black text-[12vw] text-gray-200/20 select-none uppercase pointer-events-none tracking-tighter hidden lg:block">
        PRESS
      </div>

      <div className="relative w-full max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Card: Stylized Left Gallery Print Frame */}
        <div className="order-2 lg:order-1 lg:col-span-3 flex justify-center lg:justify-start">
          <div 
            className="relative bg-white p-3 pb-8 shadow-[0_20px_50px_rgba(0,0,0,0.08)] border border-gray-100 transition-all duration-500 hover:scale-105 hover:-rotate-1 group cursor-pointer"
            style={{ transform: "rotate(-4deg)" }}
          >
            {/* Cyan Color Registration Mark Tag */}
            <div className="absolute top-0 left-6 w-8 h-2" style={{ background: COLORS.cyan || "#06b6d4" }} />
            
            <div className="w-[240px] sm:w-[260px] aspect-[3/4] overflow-hidden bg-gray-50 relative">
              <img 
                src={girl1} 
                alt="Premium apparel mockup preview" 
                className="w-full h-full object-cover object-top mix-blend-multiply transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent pointer-events-none" />
            </div>
            
            <div className="absolute bottom-2 left-3 font-mono text-[10px] tracking-widest text-gray-400 uppercase">
              C-M-Y-K // PROOF_01
            </div>
          </div>
        </div>

        {/* Center: Bold Editorial Typography Block */}
        <div className="order-1 lg:order-2 lg:col-span-6 text-center flex flex-col items-center justify-center z-10 px-2">
          <span
            className="inline-block text-[11px] font-bold uppercase tracking-widest rounded-full px-4 py-1.5 mb-6 border animate-pulse"
            style={{ color: COLORS.violet, bg: "#fff", borderColor: `${COLORS.violet}25` }}
          >
            ✨ Premium Production Facility — Bengaluru
          </span>
          
          <h1 className="font-black leading-[1.05] mb-6 tracking-tight text-gray-900" style={{ fontSize: "clamp(38px, 5vw, 62px)" }}>
            Print Exactly <br />
            <span className="relative inline-block px-2 text-white my-1 rounded-sm" style={{ background: COLORS.violet }}>
              What You Want
            </span>
          </h1>
          
          <p className="text-base leading-relaxed text-gray-600 mb-8 max-w-md mx-auto font-medium">
            Visiting cards, heavy banners, corporate gifts and personalized T-shirts. Turn your raw brand vision into ultra-premium physical products.
          </p>
          
          <div className="flex gap-4 flex-wrap justify-center w-full">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl px-8 py-4 font-bold text-sm text-white transition-all duration-300 hover:opacity-95 shadow-lg shadow-purple-900/10 hover:shadow-xl hover:-translate-y-0.5"
              style={{ background: COLORS.violet }}
            >
              Get Started <ArrowRight size={16} strokeWidth={2.5} />
            </a>
            <a
              href={`tel:${PHONE_TEL}`}
              className="inline-flex items-center gap-2 rounded-xl px-8 py-4 font-bold text-sm bg-white border border-gray-200 text-gray-800 transition-all duration-300 hover:bg-gray-50 hover:border-gray-300 shadow-sm"
            >
              <Phone size={15} className="text-gray-500" /> {PHONE_DISPLAY}
            </a>
          </div>
        </div>

        {/* Right Card: Stylized Right Gallery Print Frame */}
        <div className="order-3 lg:col-span-3 flex justify-center lg:justify-end">
          <div 
            className="relative bg-white p-3 pb-8 shadow-[0_20px_50px_rgba(0,0,0,0.08)] border border-gray-100 transition-all duration-500 hover:scale-105 hover:rotate-1 group cursor-pointer"
            style={{ transform: "rotate(3deg)" }}
          >
            {/* Magenta Color Registration Mark Tag */}
            <div className="absolute top-0 right-6 w-8 h-2" style={{ background: COLORS.magenta || "#ec4899" }} />
            
            <div className="w-[240px] sm:w-[260px] aspect-[3/4] overflow-hidden bg-gray-50 relative">
              <img 
                src={girl2} 
                alt="Premium apparel print presentation" 
                className="w-full h-full object-cover object-top mix-blend-multiply transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent pointer-events-none" />
            </div>
            
            <div className="absolute bottom-2 right-3 font-mono text-[10px] tracking-widest text-gray-400 uppercase">
              JOB_NO // #8841-B
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}