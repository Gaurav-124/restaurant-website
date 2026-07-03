import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Instagram, Facebook, UtensilsCrossed } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0b1c14] text-stone-200 border-t border-white/10" id="footer-section">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          {/* Column 1: Logo & Brand Info */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500 text-neutral-900 shadow-md">
                <UtensilsCrossed size={16} />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-base font-bold tracking-tight text-white">
                  EPICUREAN
                </span>
                <span className="font-mono text-[8px] uppercase tracking-widest text-amber-500 font-semibold -mt-1">
                  Bistro & Pantry
                </span>
              </div>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-stone-400">
              An organic-first culinary haven bridging the gap between local family farms and premium fine-dining craftsmanship. Order hot provisions or browse our custom-made culinary pantry.
            </p>
            <div className="mt-6 flex items-center gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="text-stone-400 hover:text-amber-400 transition"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="text-stone-400 hover:text-amber-400 transition"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
            </div>
          </div>

          {/* Column 2: Opening Hours */}
          <div>
            <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-amber-500">Opening Hours</h4>
            <ul className="mt-4 space-y-2.5 text-xs text-stone-400">
              <li className="flex justify-between">
                <span>Mon – Thursday:</span>
                <span className="text-stone-200">5:00 PM – 10:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Friday & Saturday:</span>
                <span className="text-stone-200">5:00 PM – 11:30 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday:</span>
                <span className="text-stone-200">4:00 PM – 9:30 PM</span>
              </li>
              <li className="pt-2 border-t border-white/15 flex justify-between font-medium">
                <span className="text-stone-300">Ordering Closes:</span>
                <span className="text-amber-400">30 mins before closing</span>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact & Address */}
          <div>
            <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-amber-500">Contact Us</h4>
            <ul className="mt-4 space-y-3.5 text-xs text-stone-400">
              <li className="flex items-start gap-2.5">
                <MapPin size={14} className="text-amber-500 shrink-0 mt-0.5" />
                <span>45 Culinary Arts Plaza, Suite 100, San Francisco, CA 94103</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={14} className="text-amber-500 shrink-0" />
                <span className="text-stone-200">(415) 555-8291</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={14} className="text-amber-500 shrink-0" />
                <a href="mailto:reserve@epicureanbistro.com" className="text-stone-300 hover:text-amber-400 transition">
                  reserve@epicureanbistro.com
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Quick Links */}
          <div>
            <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-amber-500">Newsletter</h4>
            <p className="mt-4 text-xs text-stone-400 leading-relaxed">
              Subscribe to receive private invitations to our seasonal tasting menus, recipes from Chef Charles Vane, and dynamic culinary insights.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="mt-4 flex gap-2">
              <input
                type="email"
                placeholder="your@email.com"
                required
                className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-white placeholder-stone-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
              <button
                type="submit"
                className="rounded-lg bg-amber-500 px-4 py-2 text-xs font-bold text-neutral-950 hover:bg-amber-400 transition"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-[11px] text-stone-500 text-center sm:text-left">
            &copy; {currentYear} Epicurean Bistro & Pantry. All Rights Reserved. Crafted with pure culinary dedication.
          </p>
          <div className="flex gap-4 text-[10px] text-stone-500">
            <a href="#" className="hover:text-amber-500 transition">Privacy Policy</a>
            <span>&bull;</span>
            <a href="#" className="hover:text-amber-500 transition">Delivery Terms</a>
            <span>&bull;</span>
            <a href="#" className="hover:text-amber-500 transition">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
