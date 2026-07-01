import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, SlidersHorizontal, Plus, Star, ShoppingBag, X, Sparkles, Check } from 'lucide-react';
import { MenuItem } from '../types';
import { MENU_ITEMS } from '../data/menu';

interface MenuSectionProps {
  onAddToCart: (item: MenuItem, quantity: number, instructions?: string) => void;
}

export default function MenuSection({ onAddToCart }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedTag, setSelectedTag] = useState<string>('all');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  // Detail Modal configuration state
  const [quantity, setQuantity] = useState<number>(1);
  const [specialInstructions, setSpecialInstructions] = useState<string>('');
  const [showAddedSuccess, setShowAddedSuccess] = useState<boolean>(false);

  const categories = [
    { id: 'all', name: 'Full Catalog' },
    { id: 'starters', name: 'Starters' },
    { id: 'mains', name: 'Mains' },
    { id: 'desserts', name: 'Desserts' },
    { id: 'drinks', name: 'Beverages' },
    { id: 'pantry', name: 'Pantry & Merch' },
  ];

  // Derive unique tags from all items for custom filters
  const allTags = useMemo(() => {
    const tags = new Set<string>();
    MENU_ITEMS.forEach((item) => {
      item.tags.forEach((tag) => tags.add(tag));
    });
    return Array.from(tags);
  }, []);

  // Filter items based on category, search, and tag
  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesTag = selectedTag === 'all' || item.tags.includes(selectedTag);

      return matchesCategory && matchesSearch && matchesTag;
    });
  }, [activeCategory, searchQuery, selectedTag]);

  const handleOpenDetail = (item: MenuItem) => {
    setSelectedItem(item);
    setQuantity(1);
    setSpecialInstructions('');
    setShowAddedSuccess(false);
  };

  const handleAddToCartSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedItem) return;

    onAddToCart(selectedItem, quantity, specialInstructions);
    setShowAddedSuccess(true);

    // Auto-close modal after animation
    setTimeout(() => {
      setSelectedItem(null);
      setShowAddedSuccess(false);
    }, 1200);
  };

  return (
    <section className="bg-[#fffdfa] py-24 border-b border-stone-200" id="menu">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-700">CULINARY EXCELLENCE</span>
          <h2 className="mt-2 text-3xl font-serif font-bold tracking-tight text-stone-900 sm:text-4xl" id="menu-heading">
            Savor the Epicurean Selection
          </h2>
          <p className="mt-4 text-stone-500 text-sm sm:text-base">
            Hand-crafted organic dishes, custom botanically-infused mocktails, and specialty kitchen products designed with flavor precision.
          </p>
        </div>

        {/* Filter Toolbar (Search + Category Selectors) */}
        <div className="flex flex-col gap-6" id="menu-toolbar">
          {/* Categories Grid - Slider style */}
          <div className="flex flex-wrap items-center justify-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id);
                  setSelectedTag('all'); // Reset tag filter on category change
                }}
                className={`rounded-xl px-5 py-3 text-sm font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-[#0f2e21] text-stone-100 shadow-md shadow-[#0f2e21]/10'
                    : 'bg-stone-50 border border-stone-200 text-stone-600 hover:bg-stone-100'
                }`}
                id={`cat-filter-${cat.id}`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Search Bar + Dynamic Tag Filter */}
          <div className="mx-auto flex w-full max-w-3xl flex-col gap-4 sm:flex-row items-center justify-between border border-stone-200/60 bg-stone-50/50 rounded-2xl p-4">
            {/* Search Input */}
            <div className="relative w-full sm:max-w-xs">
              <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-stone-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dish or pantry product..."
                className="w-full rounded-xl border border-stone-200 bg-white pl-9 pr-4 py-2.5 text-xs text-stone-800 placeholder-stone-400 focus:border-[#0f2e21] focus:outline-none focus:ring-1 focus:ring-[#0f2e21]"
                id="menu-search-input"
              />
            </div>

            {/* Tag Filters */}
            <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto overflow-x-auto scrollbar-none justify-center sm:justify-end">
              <div className="flex items-center gap-1 text-xs font-semibold text-stone-400 mr-1 shrink-0">
                <SlidersHorizontal size={12} />
                <span>Filters:</span>
              </div>
              <button
                onClick={() => setSelectedTag('all')}
                className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                  selectedTag === 'all'
                    ? 'bg-amber-600/10 text-amber-700 border border-amber-600/35 font-semibold'
                    : 'bg-stone-100/80 border border-stone-200 text-stone-500 hover:bg-stone-100'
                }`}
              >
                All Dietary
              </button>
              {allTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag)}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition whitespace-nowrap ${
                    selectedTag === tag
                      ? 'bg-amber-600 text-white shadow-sm border border-amber-600 font-semibold'
                      : 'bg-stone-100/80 border border-stone-200 text-stone-500 hover:bg-stone-100'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Menu Grid with Motion (Animation on scroll & filter transition) */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
          id="menu-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                key={item.id}
                onClick={() => handleOpenDetail(item)}
                className="group relative flex flex-col justify-between rounded-2xl border border-stone-200/80 bg-white p-4 shadow-sm shadow-stone-100 hover:shadow-xl hover:border-stone-300/80 transition-all duration-300 cursor-pointer"
                id={`menu-card-${item.id}`}
              >
                {/* Popular Badge */}
                {item.isPopular && (
                  <div className="absolute top-6 left-6 z-10 flex items-center gap-1 rounded-full bg-amber-500 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-neutral-950 shadow-md">
                    <Sparkles size={9} />
                    <span>Popular</span>
                  </div>
                )}

                {/* Main Culinary Image */}
                <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-stone-100">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle hover gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-300" />
                </div>

                {/* Details Section */}
                <div className="mt-4 flex-grow flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-serif text-base font-bold text-stone-900 group-hover:text-amber-700 transition">
                        {item.name}
                      </h3>
                      {/* Rating details */}
                      <div className="flex items-center gap-1 text-[11px] font-semibold text-stone-500 shrink-0 bg-stone-50 border border-stone-150 px-1.5 py-0.5 rounded-md">
                        <Star size={10} fill="currentColor" className="text-amber-500" />
                        <span>{item.rating.toFixed(1)}</span>
                      </div>
                    </div>

                    <p className="mt-1.5 text-xs text-stone-500 line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Pricing and Action bottom line */}
                  <div className="mt-4 border-t border-stone-100 pt-3.5 flex items-center justify-between">
                    <span className="font-serif text-lg font-bold text-[#0f2e21]">
                      ${item.price.toFixed(2)}
                    </span>

                    {/* Quick Tags row */}
                    <div className="flex flex-wrap gap-1 max-w-[120px] justify-end overflow-hidden h-5">
                      {item.tags.slice(0, 2).map((tag) => (
                        <span key={tag} className="bg-stone-100 text-stone-500 text-[9px] font-medium px-2 py-0.5 rounded-full whitespace-nowrap">
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Quick Add trigger */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenDetail(item);
                      }}
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0f2e21] text-white shadow-sm transition hover:bg-amber-600 hover:text-white"
                      aria-label="Customize and add to cart"
                      id={`add-btn-${item.id}`}
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Empty search state */}
          {filteredItems.length === 0 && (
            <div className="col-span-full py-16 text-center" id="menu-empty-state">
              <p className="text-stone-400 font-mono text-xs uppercase tracking-wider">No culinary items found</p>
              <h3 className="mt-2 text-xl font-serif font-semibold text-stone-800">No match for "{searchQuery}"</h3>
              <p className="mt-1.5 text-stone-500 text-xs">Try selecting a different category or refining your search parameters.</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedTag('all');
                  setActiveCategory('all');
                }}
                className="mt-4 rounded-xl border border-stone-200 bg-white px-4 py-2 text-xs font-semibold text-[#0f2e21] hover:bg-stone-50"
              >
                Reset Catalog Filters
              </button>
            </div>
          )}
        </motion.div>
      </div>

      {/* Culinary Detail & Customizer Modal */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="absolute inset-0 bg-neutral-950/70 backdrop-blur-sm"
              id="detail-modal-backdrop"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xl text-stone-800"
              id="detail-modal-container"
            >
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 z-20 rounded-full bg-black/40 p-1.5 text-white transition hover:bg-black/60"
                aria-label="Close modal"
              >
                <X size={16} />
              </button>

              {!showAddedSuccess ? (
                <form onSubmit={handleAddToCartSubmit} className="grid grid-cols-1 md:grid-cols-2">
                  {/* Aspect image side */}
                  <div className="relative h-60 md:h-full min-h-[250px] bg-stone-100">
                    <img
                      src={selectedItem.image}
                      alt={selectedItem.name}
                      className="absolute inset-0 h-full w-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-white/10" />
                  </div>

                  {/* Configuration side */}
                  <div className="p-6 md:p-8 flex flex-col justify-between">
                    <div>
                      {/* Dietary labels */}
                      <div className="flex flex-wrap gap-1">
                        <span className="font-mono text-[9px] uppercase tracking-widest text-amber-700 bg-amber-500/10 px-2 py-0.5 rounded-full font-bold">
                          {selectedItem.category}
                        </span>
                        {selectedItem.tags.map((tag) => (
                          <span key={tag} className="bg-stone-100 text-stone-500 text-[9px] font-medium px-2 py-0.5 rounded-full">
                            {tag}
                          </span>
                        ))}
                      </div>

                      <h3 className="mt-3 font-serif text-xl font-bold text-stone-950 leading-tight">
                        {selectedItem.name}
                      </h3>

                      <p className="mt-2 text-xs text-stone-500 leading-relaxed">
                        {selectedItem.description}
                      </p>

                      <div className="mt-4 flex items-baseline gap-1 text-[#0f2e21] font-serif text-2xl font-black">
                        <span>${selectedItem.price.toFixed(2)}</span>
                        <span className="text-xs text-stone-400 font-sans font-normal italic">per portion</span>
                      </div>

                      {/* Quantity selector */}
                      <div className="mt-5">
                        <span className="block text-xs font-semibold uppercase tracking-wider text-stone-500">Order Quantity</span>
                        <div className="mt-2 flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                            className="flex h-9 w-9 items-center justify-center rounded-lg border border-stone-200 bg-stone-50 text-stone-600 hover:bg-stone-100 transition font-bold"
                          >
                            –
                          </button>
                          <span className="font-mono text-sm font-semibold w-6 text-center">{quantity}</span>
                          <button
                            type="button"
                            onClick={() => setQuantity(quantity + 1)}
                            className="flex h-9 w-9 items-center justify-center rounded-lg border border-stone-200 bg-stone-50 text-stone-600 hover:bg-stone-100 transition font-bold"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      {/* Special instructions */}
                      <div className="mt-5">
                        <label htmlFor="modal-notes" className="block text-xs font-semibold uppercase tracking-wider text-stone-500">
                          Special Instructions (Optional)
                        </label>
                        <textarea
                          id="modal-notes"
                          rows={2}
                          value={specialInstructions}
                          onChange={(e) => setSpecialInstructions(e.target.value)}
                          placeholder="Allergies? No onions? Extra spicy? Add them here..."
                          className="mt-2 w-full rounded-xl border border-stone-200 bg-stone-50/50 p-3 text-xs focus:border-[#0f2e21] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#0f2e21] resize-none"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0f2e21] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#0f2e21]/15 transition hover:bg-[#1a4433]"
                      id="confirm-add-to-cart-btn"
                    >
                      <ShoppingBag size={14} />
                      <span>Add to Bag – ${(selectedItem.price * quantity).toFixed(2)}</span>
                    </button>
                  </div>
                </form>
              ) : (
                /* Success overlay inside Modal */
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-10 text-center flex flex-col items-center justify-center min-h-[350px]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <Check size={24} />
                  </div>
                  <h4 className="mt-4 text-lg font-semibold text-stone-950">Added to Culinary Bag</h4>
                  <p className="mt-1 text-xs text-stone-500">
                    {quantity}x {selectedItem.name} configured successfully.
                  </p>
                </motion.div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
