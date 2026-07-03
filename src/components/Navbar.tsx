import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Menu as MenuIcon, X, CalendarDays, UtensilsCrossed } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenReservation: () => void;
}

export default function Navbar({ cartCount, onOpenCart, onOpenReservation }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Specialties', href: '#specialties' },
    { name: 'Menu', href: '#menu' },
    { name: 'Pantry & Merch', href: '#pantry' },
    { name: 'Our Story', href: '#about' },
    { name: 'Reviews', href: '#reviews' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offset = 80; // height of fixed navbar
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'border-b border-stone-200/50 bg-[#faf8f5]/80 py-4 shadow-sm backdrop-blur-md'
            : 'bg-transparent py-6'
        }`}
        id="app-navbar"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2 group"
            id="brand-logo"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0f2e21] text-amber-400 shadow-md transition group-hover:bg-[#1a4433]">
              <UtensilsCrossed size={18} />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg font-bold tracking-tight text-[#0f2e21]">
                EPICUREAN
              </span>
              <span className="font-mono text-[9px] uppercase tracking-widest text-amber-700 font-semibold -mt-1">
                Bistro & Pantry
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="font-medium text-sm text-stone-600 hover:text-[#0f2e21] transition relative group py-1"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-600 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-4">
            {/* Table Booking Link */}
            <button
              onClick={onOpenReservation}
              className="hidden sm:flex items-center gap-2 rounded-xl bg-stone-100 border border-stone-200 px-4 py-2 text-xs font-semibold text-[#0f2e21] hover:bg-[#0f2e21] hover:text-white hover:border-[#0f2e21] transition duration-300"
              id="navbar-reserve-btn"
            >
              <CalendarDays size={14} />
              <span>Book Table</span>
            </button>

            {/* Shopping Cart Bag Icon */}
            <button
              onClick={onOpenCart}
              className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-stone-200 bg-[#faf8f5] hover:bg-stone-50 transition shadow-sm text-[#0f2e21]"
              aria-label="Open cart"
              id="navbar-cart-btn"
            >
              <ShoppingBag size={18} />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-amber-600 text-[10px] font-bold text-white shadow-md"
                    id="cart-badge-count"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-stone-200 bg-[#faf8f5] text-stone-600 md:hidden"
              aria-label="Toggle menu"
              id="mobile-menu-toggle"
            >
              {isMobileMenuOpen ? <X size={20} /> : <MenuIcon size={20} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[72px] z-30 border-b border-stone-200 bg-[#faf8f5] py-6 px-4 shadow-xl md:hidden"
            id="mobile-navigation-drawer"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="rounded-lg px-4 py-2 text-base font-semibold text-stone-700 hover:bg-stone-100 hover:text-[#0f2e21] transition"
                >
                  {link.name}
                </a>
              ))}
              <hr className="border-stone-200 my-1" />
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenReservation();
                }}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#0f2e21] px-4 py-3 text-sm font-semibold text-white hover:bg-[#1a4433] transition"
                id="mobile-reserve-btn"
              >
                <CalendarDays size={16} />
                <span>Book Table</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
