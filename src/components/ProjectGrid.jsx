import { COLORS } from "../constants";
import VC from "../assets/VCard.jpg";
import flex from "../assets/flex.jpg";
import mug from "../assets/mug.jpg";
import trophy from "../assets/trophy.jpg";

const PROJECT_GRID = [
  { 
    label: "Visiting Cards", 
    image: VC
  },
  { 
    label: "Flex & Banners", 
    image: flex
  },
  { 
    label: "Mug Printing", 
    image: mug
  },
  { 
    label: "Trophies & Awards", 
    image: trophy
  },
];

export default function ProjectGrid() {
  return (
    <section className="py-20" style={{ background: COLORS.paper || "transparent" }}>
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header Block */}
        <div className="text-center max-w-xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-wider" style={{ color: COLORS.magenta }}>
            Explore Our Work
          </span>
          <h2 className="font-extrabold mt-2 tracking-tight text-gray-950" style={{ fontSize: "clamp(26px,3.4vw,36px)" }}>
            Amazing Products, Ready For Your Needs
          </h2>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {PROJECT_GRID.map(({ label, image }) => (
            <div 
              key={label} 
              className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-sm group cursor-pointer"
            >
              {/* Product Background Image */}
              <img 
                src={image} 
                alt={label} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* 
                Text Overlay Container:
                - Placed absolutely at the bottom inside the image card.
                - inline style applies a clean white color and a custom fading grey text-shadow.
              */}
              <div className="absolute inset-0 p-5 flex items-end justify-start bg-gradient-to-t from-black/20 to-transparent">
                <span 
                  className="font-bold text-sm text-white tracking-wide transition-transform duration-300 group-hover:translate-x-1"
                  style={{ 
                    textShadow: "2px 2px 8px rgba(23, 21, 26, 0.65), 0px 4px 12px rgba(23, 21, 26, 0.4)" 
                  }}
                >
                  {label}
                </span>
              </div>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
}