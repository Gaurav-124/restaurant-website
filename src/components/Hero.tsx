import { motion } from 'motion/react';
import { ArrowDown, ShoppingBag, Utensils, Award, ShieldCheck, Leaf } from 'lucide-react';

interface HeroProps {
  onExploreMenu: () => void;
  onOpenReservation: () => void;
}

export default function Hero({ onExploreMenu, onOpenReservation }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0d1f16]" id="hero-section">
      {/* Background Image with Rich Vignette & Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/restaurant_hero_banner_1782932815531.jpg"
          alt="Epicurean Bistro dining hall with soft candlelight and elegant settings"
          className="h-full w-full object-cover opacity-60 scale-105"
          referrerPolicy="no-referrer"
        />
        {/* Radial and Linear Gradient Overlays for maximum text readability and cinematic mood */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1410] via-neutral-900/60 to-[#0a1410]/70" />
        <div className="absolute inset-0 bg-radial-vignette opacity-80" />
      </div>

      {/* Decorative Golden Ambient Lights */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-4 py-24 text-center sm:px-6 lg:px-8">
        {/* Animated Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-xs font-mono tracking-widest text-amber-400 uppercase"
        >
          <Award size={13} className="text-amber-500" />
          <span>A Culinary Sanctuary</span>
        </motion.div>

        {/* Display Typography Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="mt-6 text-4xl sm:text-6xl md:text-7xl font-serif font-semibold tracking-tight text-stone-100"
          id="hero-main-heading"
        >
          Primal Flavors.<br />
          <span className="font-serif italic text-amber-400">Masterly Refined.</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-6 mx-auto max-w-2xl text-base sm:text-lg md:text-xl text-stone-300 font-sans leading-relaxed"
        >
          Welcome to <span className="text-white font-semibold">Epicurean</span>, where organic, locally harvested ingredients meet masterful French-bistro culinary craft. Taste exquisite dishes and explore our exclusive pantry provisions.
        </motion.p>

        {/* Interactive CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          id="hero-ctas"
        >
          <button
            onClick={onExploreMenu}
            className="group flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-amber-500 px-8 py-4 font-semibold text-neutral-900 shadow-lg shadow-amber-500/20 hover:bg-amber-400 transition-all duration-300"
            id="hero-order-online-btn"
          >
            <ShoppingBag size={18} />
            <span>Order Online Now</span>
          </button>
          <button
            onClick={onOpenReservation}
            className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 backdrop-blur-sm px-8 py-4 font-semibold text-stone-100 hover:bg-white/10 hover:border-white transition-all duration-300"
            id="hero-book-table-btn"
          >
            <Utensils size={18} className="text-amber-400" />
            <span>Reserve a Table</span>
          </button>
        </motion.div>

        {/* Features Row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.65 }}
          className="mt-16 sm:mt-24 grid grid-cols-3 gap-4 border-t border-white/15 pt-8 max-w-4xl mx-auto"
        >
          <div className="flex flex-col items-center text-center">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400 mb-2">
              <Leaf size={18} />
            </div>
            <span className="text-stone-200 text-xs sm:text-sm font-semibold">100% Organic</span>
            <span className="hidden sm:inline text-stone-400 text-[11px] mt-0.5">Sourced from biodynamic family farms</span>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-500/15 text-amber-400 mb-2">
              <Award size={18} />
            </div>
            <span className="text-stone-200 text-xs sm:text-sm font-semibold">Michelin Acclaimed</span>
            <span className="hidden sm:inline text-stone-400 text-[11px] mt-0.5">Honored for absolute flavor precision</span>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500/15 text-blue-400 mb-2">
              <ShieldCheck size={18} />
            </div>
            <span className="text-stone-200 text-xs sm:text-sm font-semibold">Safe Fast Delivery</span>
            <span className="hidden sm:inline text-stone-400 text-[11px] mt-0.5">Sustainably packed, hot & fresh</span>
          </div>
        </motion.div>
      </div>

      {/* Bounce Arrow Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10">
        <button
          onClick={onExploreMenu}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-neutral-950/40 text-stone-300 hover:text-white hover:border-white transition-all duration-300 animate-bounce"
          aria-label="Scroll to menu"
          id="scroll-down-btn"
        >
          <ArrowDown size={18} />
        </button>
      </div>
    </section>
  );
}
