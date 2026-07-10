import { COLORS } from "../constants";
import SYD from "../assets/SYD.jpg";
import WPP from "../assets/WPP.jpg";
import ROT from "../assets/ROT.jpg";

const PROCESS_CARDS = [
  {
    title: "Share Your Design",
    desc: "Send your logo, artwork, or idea — or let our team help you create one from scratch.",
    tile: "cyan",
    image: SYD,
  },
  {
    title: "We Print & Produce",
    desc: "In-house digital and offset printing on cards, apparel, banners and gifts, done right.",
    tile: "violet",
    // Large commercial printing machine / production facility
    image:WPP,
  },
  {
    title: "Ready On Time",
    desc: "Quality-checked and packed for pickup or delivery, on the schedule you need.",
    tile: "magenta",
    // Nicely packaged cardboard boxes ready for delivery
    image: ROT,
  },
];

export default function ProcessSection() {
  return (
    <section className="py-20" id="services">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header Section */}
        <div className="text-center max-w-xl mx-auto mb-14">
          <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: COLORS.magenta }}>
            How It Works
          </span>
          <h2 className="font-bold mt-2 mb-3" style={{ fontSize: "clamp(26px,3.4vw,36px)" }}>
            Make Your Ideas With AlphaPrint
          </h2>
          <p className="opacity-60 text-sm leading-relaxed">
            Three simple steps from a rough idea to a finished, printed product in your hands.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROCESS_CARDS.map(({ title, desc, tile, image }) => {
            // Determine the colored background frame based on the step color
            const bg = 
              tile === "cyan" 
                ? "#bae6fd" // Light sky blue
                : tile === "violet" 
                ? COLORS.violetDeep || "#4c1d95" 
                : COLORS.magenta || "#be185d";

            return (
              <div 
                key={title} 
                className="rounded-2xl overflow-hidden flex flex-col bg-white"
              >
                <div className="h-48 overflow-hidden" style={{ background: bg }}>
                  <img 
                    src={image} 
                    alt={title} 
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Text Content */}
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-lg mb-2">{title}</h3>
                    <p className="text-sm opacity-60 leading-relaxed">{desc}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}