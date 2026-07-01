import { motion } from 'motion/react';
import { Star, Quote, Award } from 'lucide-react';

interface Testimonial {
  quote: string;
  author: string;
  title: string;
  rating: number;
}

export default function TestimonialsSection() {
  const testimonials: Testimonial[] = [
    {
      quote: "The Heirloom Tomato & Burrata Caprese was a masterclass in balance. The 18-year barrel balsamic was rich, dark, and syrupy, elevating the creamy cheese to culinary divinity.",
      author: "Juliet Vance",
      title: "Senior Gastronomy Critic, Culinary Horizon",
      rating: 5,
    },
    {
      quote: "Epicurean’s online ordering is flawless. Within 40 minutes, the Herb-Crusted Tenderloin arrived at my door beautifully plated in premium, heat-retaining biodegradable pods.",
      author: "Michael Sterling",
      title: "Tech Investor & Food Enthusiast",
      rating: 5,
    },
    {
      quote: "Their signature infused olive oil is liquid gold. I bought two bottles from their online pantry, and it has completely revolutionized my home kitchen cooking.",
      author: "Elena Rostova",
      title: "Chef & Cooking Instructor, Rostova Academy",
      rating: 5,
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#faf8f5] py-24 border-b border-stone-200" id="reviews">
      <div className="absolute inset-0 z-0 opacity-5 pointer-events-none">
        {/* Subtle grid decoration */}
        <div className="absolute top-0 left-0 right-0 bottom-0 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1 text-amber-700 font-mono text-xs uppercase tracking-widest font-semibold"
          >
            <Award size={12} />
            <span>CRITICAL ACCLAIM & REVIEWS</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-2 text-3xl font-serif font-bold tracking-tight text-stone-900 sm:text-4xl"
          >
            Savoring the Consensus
          </motion.h2>
          <p className="mt-4 text-stone-500 text-sm sm:text-base">
            Read what gastronomy critics, home chefs, and our beloved local patrons say about our culinary service.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3" id="testimonials-grid">
          {testimonials.map((t, idx) => (
            <motion.div
              key={t.author}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="relative flex flex-col justify-between rounded-2xl border border-stone-200 bg-[#fffdfa] p-6 shadow-md shadow-stone-100/40 hover:shadow-lg transition-all duration-300 group"
            >
              {/* Star Rating */}
              <div className="flex items-center gap-1 text-amber-500 mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" />
                ))}
              </div>

              {/* Quote Mark */}
              <div className="absolute top-6 right-6 text-stone-100 group-hover:text-amber-500/10 transition duration-300">
                <Quote size={40} strokeWidth={1} />
              </div>

              {/* Quote */}
              <p className="font-serif italic text-stone-700 text-sm leading-relaxed mb-6">
                "{t.quote}"
              </p>

              {/* Author Info */}
              <div className="border-t border-stone-100 pt-4 mt-auto">
                <div className="font-sans font-semibold text-stone-900 text-sm">
                  {t.author}
                </div>
                <div className="font-mono text-[10px] text-stone-400 uppercase tracking-wider mt-0.5">
                  {t.title}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
