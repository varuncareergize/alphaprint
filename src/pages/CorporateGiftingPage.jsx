import { Gift, ArrowRight, CheckCircle2, ShieldCheck, Percent, HelpCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { COLORS, PHONE_DISPLAY, PHONE_TEL } from '../constants';

const GIFT_IMAGES = [
  { src: '/src/assets/CG.jpg', alt: 'Premium corporate gift hamper with branded items', name: 'Executive Welcoming Hamper', price: 2499, tag: 'Best Seller' },
  { src: '/src/assets/TSP2.jpg', alt: 'Elegant corporate gift setup for events', name: 'Eco-Luxury Event Kit', price: 1850, tag: 'Trending' },
  { src: '/src/assets/TSP3.jpg', alt: 'Customized premium gift packaging', name: 'Signature Custom Gift Box', price: 1200, tag: 'Premium Packaging' },
  { src: '/src/assets/VCard.jpg', alt: 'Professional visiting card and stationery gift set', name: 'VIP Executive Stationery Set', price: 850, tag: 'Essential' },
  { src: '/src/assets/mug.jpg', alt: 'Branded mug gift packaging', name: 'Thermal Travel Mug & Blend Combo', price: 650, tag: 'Popular' },
  { src: '/src/assets/trophy.jpg', alt: 'Award and trophy presentation gift', name: 'Crystal Achievement Award Pack', price: 3200, tag: 'Limited Edition' },
  { src: '/src/assets/flex.jpg', alt: 'Corporate banner and promotional display', name: 'Mega Event Branding Starter Kit', price: 4500, tag: 'Bulk Deal' },
  { src: '/src/assets/ROT.jpg', alt: 'Packaged delivery-ready corporate order', name: 'Deluxe On-Boarding Bundle', price: 2100, tag: 'Fast Delivery' },
  { src: '/src/assets/WPP.jpg', alt: 'Printing production setup for corporate orders', name: 'Custom Matte Tech Organizer Case', price: 1450, tag: 'New Arrival' },
  { src: '/src/assets/SYD.jpg', alt: 'Design approval and print production workflow', name: 'Premium Heritage Leather Journal Pack', price: 990, tag: 'Classic' },
];

// Animation presets
const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 60 } }
};

export default function CorporateGiftingPage() {
  return (
    <div className="min-h-screen bg-slate-50/50 text-slate-900 font-sans antialiased">
      
      {/* Hero Section */}
      <section className="relative px-6 py-16 md:px-8 lg:px-12 overflow-hidden border-b border-slate-100" style={{ background: 'linear-gradient(135deg, #f4fbfd 0%, #fffdf9 100%)' }}>
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-200/20 rounded-full blur-3xl pointer-events-none" />

        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
           
            
            <h1 className="mt-4 text-4xl font-black tracking-tight leading-[1.1] sm:text-5xl lg:text-6xl text-slate-900">
              Premium Gift Solutions, Crafted for <span className="text-transparent bg-clip-text" style={{ backgroundImage: `linear-gradient(to right, ${COLORS.violet}, ${COLORS.magenta || '#ec4899'})` }}>Your Brand Identity</span>.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600 font-medium">
              From curated onboarding kits to luxurious custom hampers. Turn employee appreciation and executive outreach into a premium unboxing experience.
            </p>

            {/* Value Props Strip */}
            <div className="mt-6 grid grid-cols-2 gap-4 border-y border-slate-200/60 py-5 my-2">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-700">
                <CheckCircle2 size={18} className="text-emerald-600" /> Free Custom Logo Proofing
              </div>
              <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-700">
                <ShieldCheck size={18} className="text-emerald-600" /> 100% Quality Assurance
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <a href={`tel:${PHONE_TEL}`} className="inline-flex items-center gap-2 rounded-xl px-8 py-4 text-sm font-bold text-white shadow-lg shadow-purple-900/20 hover:scale-[1.02] active:scale-[0.98] transition-transform duration-200" style={{ background: COLORS.violet }}>
                <Gift size={16} /> Get Custom Bulk Quote
              </a>
              <a href="#gallery" className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-8 py-4 text-sm font-bold text-slate-700 shadow-sm hover:bg-slate-50 transition-colors duration-200">
                Explore Catalog Pricing
              </a>
            </div>
          </div>

          {/* Interactive Hero Image Card Frame */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative rounded-[2rem] border border-slate-200 bg-white p-3.5 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.08)] group"
          >
            <div className="absolute top-6 left-6 z-10 rounded-lg bg-emerald-500 text-white font-extrabold px-3.5 py-1.5 text-xs uppercase tracking-wider shadow-md">
              Sample Package Available
            </div>
            <img src={GIFT_IMAGES[0].src} alt={GIFT_IMAGES[0].alt} className="h-[440px] w-full rounded-[1.7rem] object-cover transition-transform duration-700 group-hover:scale-[1.015]" />
          </motion.div>
        </div>
      </section>

      {/* Dynamic Tier Pricing / Offers Info Bar */}
      <section className="bg-slate-900 text-white py-10 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center text-center md:text-left">
            <div className="border-b md:border-b-0 md:border-r border-slate-800 pb-6 md:pb-0 md:pr-6">
              <span className="text-amber-400 text-xs font-bold uppercase tracking-widest block mb-1">Tier 01 // Silver</span>
              <h3 className="text-lg font-black">50 - 150 Units</h3>
              <p className="text-sm text-slate-400 mt-1">Get <span className="text-white font-bold">10% Flat Off</span> on printing & custom premium packaging setups.</p>
            </div>
            <div className="border-b md:border-b-0 md:border-r border-slate-800 pb-6 md:pb-0 md:pr-6">
              <span className="text-cyan-400 text-xs font-bold uppercase tracking-widest block mb-1">Tier 02 // Gold</span>
              <h3 className="text-lg font-black">151 - 500 Units</h3>
              <p className="text-sm text-slate-400 mt-1">Get <span className="text-white font-bold">18% Off</span> + Completely free doorstep shipping across India.</p>
            </div>
            <div>
              <span className="text-purple-400 text-xs font-bold uppercase tracking-widest block mb-1">Tier 03 // Platinum</span>
              <h3 className="text-lg font-black">500+ Premium Units</h3>
              <p className="text-sm text-slate-400 mt-1">Get up to <span className="text-white font-bold">25% Off</span> + Complimentry dedicated account manager setup.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Catalog & Gallery Section */}
      <section id="gallery" className="mx-auto max-w-7xl px-6 py-20 md:px-8 lg:px-10">
        <div className="mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-black uppercase tracking-[0.3em]" style={{ color: COLORS.violet }}>Curated Catalog</p>
            <h2 className="mt-2 text-3xl font-black text-slate-900 sm:text-4xl tracking-tight">Corporate Packages & Base Rates</h2>
            <p className="text-slate-500 text-sm mt-2 font-medium">Prices listed below are calculated based on standard baseline orders. Select items to see bulk breaks.</p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 flex items-center gap-3 shadow-sm shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-bold text-slate-700">Production Time: 4-7 Working Days</span>
          </div>
        </div>

        {/* Catalog Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3"
        >
          {GIFT_IMAGES.map((image, index) => {
            // Calculated dynamic discount display for aesthetic visualization
            const bulkDiscountPrice = Math.floor(image.price * 0.82);
            return (
              <motion.div 
                key={`${image.alt}-${index}`} 
                variants={cardVariants}
                className="overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-sm transition-all duration-300 hover:shadow-xl hover:border-slate-300 flex flex-col group"
              >
                {/* Image Section */}
                <div className="relative overflow-hidden bg-slate-100 aspect-[4/3]">
                  <div className="absolute top-3 left-3 z-10 rounded-md bg-white/95 backdrop-blur-sm px-2.5 py-1 text-[10px] font-extrabold text-slate-800 uppercase tracking-wider shadow-sm border border-slate-100">
                    {image.tag}
                  </div>
                  <img 
                    src={image.src} 
                    alt={image.alt} 
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Content Details */}
                <div className="p-5 flex flex-col flex-grow">
                  <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase">SKU // #CG-00{index + 1}</span>
                  <h3 className="mt-1 text-base font-bold text-slate-900 tracking-tight group-hover:text-purple-900 transition-colors duration-200">
                    {image.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-500 font-medium line-clamp-2">
                    High fidelity structural alignment. Fully customizable workspace assets with premium embossing or high-density screen printing treatments.
                  </p>

                  {/* Pricing Matrix Blocks */}
                  <div className="mt-5 grid grid-cols-2 gap-2 bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <div>
                      <span className="text-[9px] font-bold text-slate-400 uppercase block tracking-wider">Single Base Rate</span>
                      <p className="text-base font-black text-slate-400 line-through">₹{image.price.toLocaleString('en-IN')}</p>
                    </div>
                    <div className="border-l border-slate-200 pl-3">
                      <span className="text-[9px] font-extrabold text-emerald-600 uppercase block tracking-wider">Bulk Offer Rate</span>
                      <p className="text-base font-black text-slate-900">₹{bulkDiscountPrice.toLocaleString('en-IN')}<span className="text-[10px] text-emerald-600 font-bold ml-0.5">*</span></p>
                    </div>
                  </div>

                  {/* Action CTA within Card */}
                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2 mt-auto">
                    <span className="text-[10px] font-semibold text-slate-400">*MOQ: 50 Units</span>
                    <a 
                      href={`tel:${PHONE_TEL}`} 
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-800 transition-all duration-200 hover:gap-2.5"
                      style={{ color: COLORS.violet }}
                    >
                      Configure Order <ArrowRight size={14} strokeWidth={2.5} />
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </section>
    </div>
  );
}