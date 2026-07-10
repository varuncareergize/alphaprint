import { Gift, Shirt } from "lucide-react";
import { COLORS, PHONE_TEL } from "../constants";
import CG from "../assets/CG.jpg";
import TSP from "../assets/TSP.jpg"; // Placeholder for the t-shirt mockup image

// The new visual components, styled exactly to match the generated images
function CorporateGiftingVisual() {
  return (
    <div className="absolute inset-0 z-0">
      <img
        src={CG}
        alt="Premium branded gift set with power bank, notebook, and pen on a textured concrete surface"
        className="w-full h-full object-cover object-center"
      />
      <div 
        className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" 
        style={{ backgroundBlendMode: 'multiply' }}
      />
    </div>
  );
}

function TshirtVisual() {
  return (
    <div className="absolute inset-0 z-0">
      <img
        src={TSP}
        alt="Hands holding up an olive green cotton t-shirt featuring a subtle AlphaPrint logo graphic"
        className="w-full h-full object-cover object-center"
      />
      <div 
        className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" 
        style={{ backgroundBlendMode: 'multiply' }}
      />
    </div>
  );
}

export default function Highlights() {
  return (
    <section id="highlights" className="py-20 bg-gray-50/50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider" style={{ color: COLORS.magenta }}>
            What We're Known For
          </span>
          <h2 className="font-extrabold mt-2 tracking-tight text-gray-950" style={{ fontSize: "clamp(28px, 4vw, 40px)" }}>
            Our Two Biggest Specialities
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1: Corporate Gifting */}
          <div className="rounded-3xl overflow-hidden relative group aspect-[4/3] md:aspect-auto md:h-[480px] shadow-lg">
            <CorporateGiftingVisual />
            <div className="absolute inset-0 z-10 flex flex-col justify-end p-10 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
              <span className="text-white/80 text-xs font-semibold uppercase tracking-wide mb-1.5 block">Bulk Ready</span>
              <h3 className="text-white text-3xl font-extrabold tracking-tight mb-5 leading-tight max-w-sm">Corporate Gifting</h3>
              <a
                href={`tel:${PHONE_TEL}`}
                className="inline-flex items-center gap-2.5 text-white font-bold text-sm w-fit rounded-full px-6 py-3 transition-colors duration-200"
                style={{ background: COLORS.magenta }}
              >
                <Gift size={16} strokeWidth={2.5} /> Enquire Now
              </a>
            </div>
          </div>

          {/* Card 2: T-Shirt Printing */}
          <div className="rounded-3xl overflow-hidden relative group aspect-[4/3] md:aspect-auto md:h-[480px] shadow-lg">
            <TshirtVisual />
            <div className="absolute inset-0 z-10 flex flex-col justify-end p-10 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
              <span className="text-white/80 text-xs font-semibold uppercase tracking-wide mb-1.5 block">In-House Printing</span>
              <h3 className="text-white text-3xl font-extrabold tracking-tight mb-5 leading-tight max-w-md">T-Shirt &amp; Apparel Printing</h3>
              <a
                href={`tel:${PHONE_TEL}`}
                className="inline-flex items-center gap-2.5 text-white font-bold text-sm w-fit rounded-full px-6 py-3 transition-colors duration-200"
                style={{ background: COLORS.cyan }}
              >
                <Shirt size={16} strokeWidth={2.5} /> Enquire Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}