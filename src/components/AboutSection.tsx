import { motion } from 'motion/react';
import { ChefHat, Flame, HeartHandshake, Sparkles } from 'lucide-react';

export default function AboutSection() {
  const stats = [
    { value: '3', label: 'Michelin Mentions', icon: <Sparkles size={16} /> },
    { value: '100%', label: 'Organic Harvest', icon: <HeartHandshake size={16} /> },
    { value: '24', label: 'Unique Specialties', icon: <ChefHat size={16} /> },
    { value: '45m', label: 'Average Delivery', icon: <Flame size={16} /> },
  ];

  return (
    <section className="relative overflow-hidden bg-[#faf8f5] py-24 sm:py-32 border-b border-stone-200" id="about">
      {/* Decorative patterns */}
      <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-stone-100 opacity-50 blur-3xl" />
      <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-amber-500/5 opacity-50 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          {/* Animated visual layout - Collage style */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="relative flex justify-center lg:justify-start"
            id="about-collage"
          >
            <div className="relative w-full max-w-md aspect-square">
              {/* Main premium image */}
              <div className="overflow-hidden rounded-2xl shadow-xl border-4 border-white aspect-[4/5] w-4/5 object-cover">
                <img
                  src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
                  alt="Epicurean Chef crafting a masterclass dish"
                  className="h-full w-full object-cover hover:scale-105 transition duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Overlapping secondary image */}
              <div className="absolute right-0 bottom-4 overflow-hidden rounded-2xl shadow-2xl border-4 border-white aspect-square w-1/2 object-cover">
                <img
                  src="https://images.unsplash.com/photo-1543007630-9710e4a00a20?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
                  alt="Fresh organic farm ingredients and microgreens"
                  className="h-full w-full object-cover hover:scale-105 transition duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Flavour badge */}
              <div className="absolute top-8 right-4 bg-amber-500 text-neutral-950 font-serif font-semibold italic text-sm p-4 rounded-full shadow-lg h-20 w-20 flex flex-col items-center justify-center text-center leading-tight border border-amber-400 animate-pulse">
                <span>100%</span>
                <span className="text-[10px] uppercase tracking-wider font-sans font-bold">Pure</span>
              </div>
            </div>
          </motion.div>

          {/* Narrative Story Details */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-center"
            id="about-narrative"
          >
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-700">OUR HERITAGE & PHILOSOPHY</span>
            <h2 className="mt-2 text-3xl font-serif font-bold tracking-tight text-stone-900 sm:text-4xl" id="about-heading">
              Grounded in soil.<br />
              Elevated on plates.
            </h2>
            <p className="mt-6 text-stone-600 leading-relaxed text-sm sm:text-base">
              At <span className="font-semibold text-neutral-950">Epicurean</span>, we believe that culinary excellence begins in the dark soils of local, biodynamic farms. Our culinary team, guided by award-winning Executive Chef Charles Vane, crafts dishes that respect the natural flavors of our raw ingredients.
            </p>
            <p className="mt-4 text-stone-600 leading-relaxed text-sm sm:text-base">
              We skip heavy synthetic elements or artificial enhancers, choosing instead to enrich our dishes through pure charcoal grills, herbal infusions, and precise slow-cooking. Our artisanal pantry contains hand-selected condiments, spices, and merchandise designed to bring the signature Epicurean kitchen feel to your very own home.
            </p>

            {/* Quick stats grid with scroll-reveal */}
            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-stone-200 pt-8" id="about-stats-grid">
              {stats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="flex flex-col"
                >
                  <div className="flex items-center gap-1.5 text-amber-700">
                    {stat.icon}
                    <span className="font-serif text-2xl font-bold text-stone-900">{stat.value}</span>
                  </div>
                  <span className="mt-1 text-xs font-medium text-stone-500 uppercase tracking-wider">{stat.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
