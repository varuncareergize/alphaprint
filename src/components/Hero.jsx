import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Phone, ArrowRight } from "lucide-react";
import { COLORS, PHONE_DISPLAY, PHONE_TEL } from "../constants";
import girl1 from "../assets/girl1.jpg";
import girl2 from "../assets/boys2.jpg";

export default function Hero() {
  return (
    <>
      {/* Injecting smooth floating animations via a style tag for easy Tailwind extension */}
      <style>{`
        @keyframes float-left {
          0%, 100% { transform: translateY(0px) rotate(-4deg); }
          50% { transform: translateY(-10px) rotate(-3deg); }
        }
        @keyframes float-right {
          0%, 100% { transform: translateY(0px) rotate(3deg); }
          50% { transform: translateY(-12px) rotate(4deg); }
        }
        .animate-float-left {
          animation: float-left 6s ease-in-out infinite;
        }
        .animate-float-right {
          animation: float-right 6.5s ease-in-out infinite;
        }
      `}</style>

      <section 
        className="relative overflow-hidden py-16 md:py-24 flex items-center min-h-[700px]" 
        style={{ background: "linear-gradient(135deg, #f4fbfd 0%, #fffdf9 100%)" }}
      >
        
        {/* Editorial Watermark Background with Subtle Slide-in */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 0.15, x: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="absolute right-10 top-1/2 -translate-y-1/2 font-black text-[12vw] text-gray-400 select-none uppercase pointer-events-none tracking-tighter hidden lg:block"
        >
          PRESS
        </motion.div>

        <div className="relative w-full max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Card: Stylized Left Gallery Print Frame */}
          <div className="order-2 lg:order-1 lg:col-span-3 flex justify-center lg:justify-start">
            <motion.div 
              initial={{ opacity: 0, x: -60, y: 20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ type: "spring", stiffness: 50, delay: 0.2 }}
              className="animate-float-left"
            >
              <div 
                className="relative bg-white p-3 pb-8 shadow-[0_20px_50px_rgba(0,0,0,0.08)] border border-gray-100 transition-all duration-300 hover:scale-105 hover:!rotate-0 group cursor-pointer rounded-sm"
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
            </motion.div>
          </div>

          {/* Center: Bold Editorial Typography Block */}
          <div className="order-1 lg:order-2 lg:col-span-6 text-center flex flex-col items-center justify-center z-10 px-2">
            
            {/* Animated Title */}
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="font-black leading-[1.05] mb-6 tracking-tight text-gray-900" 
              style={{ fontSize: "clamp(38px, 5vw, 62px)" }}
            >
              Print Exactly <br />
              <motion.span 
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="relative inline-block px-4 py-1 text-white my-1 rounded-md shadow-md shadow-purple-900/10" 
                style={{ background: COLORS.violet }}
              >
                What You Want
              </motion.span>
            </motion.h1>
            
            {/* Animated Paragraph */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-base leading-relaxed text-gray-600 mb-8 max-w-md mx-auto font-medium"
            >
              Visiting cards, heavy banners, corporate gifts and personalized T-shirts. Turn your raw brand vision into ultra-premium physical products.
            </motion.p>
            
            {/* Animated CTA Area */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="flex gap-4 flex-wrap justify-center w-full"
            >
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl px-8 py-4 font-bold text-sm text-white transition-all duration-300 hover:opacity-95 shadow-lg shadow-purple-900/20 hover:shadow-xl hover:-translate-y-1 active:translate-y-0 group"
                style={{ background: COLORS.violet }}
              >
                Get Started 
                <ArrowRight size={16} strokeWidth={2.5} className="transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </motion.div>
          </div>

          {/* Right Card: Stylized Right Gallery Print Frame */}
          <div className="order-3 lg:col-span-3 flex justify-center lg:justify-end">
            <motion.div 
              initial={{ opacity: 0, x: 60, y: 20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ type: "spring", stiffness: 50, delay: 0.3 }}
              className="animate-float-right"
            >
              <div 
                className="relative bg-white p-3 pb-8 shadow-[0_20px_50px_rgba(0,0,0,0.08)] border border-gray-100 transition-all duration-300 hover:scale-105 hover:!rotate-0 group cursor-pointer rounded-sm"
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
            </motion.div>
          </div>

        </div>
      </section>
    </>
  );
}