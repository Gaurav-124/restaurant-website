import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBag, Trash2, ArrowRight, MessageSquare, AlertCircle } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (itemId: string, newQty: number) => void;
  onRemoveItem: (itemId: string) => void;
  onCheckout: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
}: CartDrawerProps) {
  const subtotal = cartItems.reduce((acc, item) => acc + item.menuItem.price * item.quantity, 0);
  const deliveryFee = subtotal > 40 ? 0 : 5.00;
  const taxRate = 0.085; // 8.5%
  const tax = subtotal * taxRate;
  const total = subtotal + deliveryFee + tax;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop with fade-in */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-neutral-950/60 backdrop-blur-xs"
            id="cart-backdrop"
          />

          {/* Drawer Panel sliding from right */}
          <div className="absolute inset-y-0 right-0 flex max-w-full pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              className="w-screen max-w-md bg-[#fffdfa] text-stone-800 shadow-2xl border-l border-stone-200"
              id="cart-drawer-panel"
            >
              <div className="flex h-full flex-col justify-between">
                {/* Header */}
                <div className="border-b border-stone-200 px-6 py-5 flex items-center justify-between bg-stone-50/50">
                  <div className="flex items-center gap-2">
                    <ShoppingBag size={18} className="text-[#0f2e21]" />
                    <h3 className="font-serif text-lg font-bold text-stone-900">Your Culinary Bag</h3>
                    {cartItems.length > 0 && (
                      <span className="rounded-full bg-amber-600/10 px-2 py-0.5 text-xs font-semibold text-amber-700">
                        {cartItems.reduce((sum, i) => sum + i.quantity, 0)} items
                      </span>
                    )}
                  </div>
                  <button
                    onClick={onClose}
                    className="rounded-full p-1.5 text-stone-400 hover:bg-stone-100 hover:text-stone-700 transition"
                    aria-label="Close cart"
                    id="close-cart-btn"
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Main scrollable body */}
                <div className="flex-grow overflow-y-auto p-6 scrollbar-thin">
                  {cartItems.length > 0 ? (
                    <div className="space-y-6" id="cart-items-container">
                      {cartItems.map((item) => (
                        <div
                          key={item.menuItem.id}
                          className="flex gap-4 border-b border-stone-100 pb-5 last:border-0 last:pb-0"
                          id={`cart-item-row-${item.menuItem.id}`}
                        >
                          {/* Item Thumbnail */}
                          <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-stone-200 bg-stone-50">
                            <img
                              src={item.menuItem.image}
                              alt={item.menuItem.name}
                              className="h-full w-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                          </div>

                          {/* Item Details */}
                          <div className="flex-grow flex flex-col justify-between">
                            <div>
                              <div className="flex justify-between gap-2">
                                <h4 className="font-serif text-sm font-bold text-stone-900 leading-tight">
                                  {item.menuItem.name}
                                </h4>
                                <span className="font-mono text-sm font-semibold text-[#0f2e21] shrink-0">
                                  ${(item.menuItem.price * item.quantity).toFixed(2)}
                                </span>
                              </div>

                              {/* Special Instruction display */}
                              {item.specialInstructions && (
                                <div className="mt-1 flex items-start gap-1 text-[11px] text-stone-500 leading-tight italic bg-stone-50 p-1.5 rounded-md border border-stone-100">
                                  <MessageSquare size={10} className="shrink-0 mt-0.5 text-amber-600" />
                                  <span>"{item.specialInstructions}"</span>
                                </div>
                              )}
                            </div>

                            {/* Quantity Control & Delete */}
                            <div className="mt-3 flex items-center justify-between">
                              <div className="flex items-center gap-2 border border-stone-200 rounded-lg bg-white p-1">
                                <button
                                  onClick={() => onUpdateQuantity(item.menuItem.id, Math.max(1, item.quantity - 1))}
                                  className="flex h-6 w-6 items-center justify-center text-xs font-bold text-stone-500 hover:bg-stone-50 rounded"
                                >
                                  –
                                </button>
                                <span className="font-mono text-xs font-semibold w-5 text-center">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() => onUpdateQuantity(item.menuItem.id, item.quantity + 1)}
                                  className="flex h-6 w-6 items-center justify-center text-xs font-bold text-stone-500 hover:bg-stone-50 rounded"
                                >
                                  +
                                </button>
                              </div>

                              <button
                                onClick={() => onRemoveItem(item.menuItem.id)}
                                className="flex h-7 w-7 items-center justify-center text-stone-400 hover:text-red-600 transition hover:bg-red-50 rounded-lg"
                                aria-label="Remove item"
                                id={`remove-item-${item.menuItem.id}`}
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    /* Empty State */
                    <div className="flex h-full flex-col items-center justify-center py-20 text-center" id="cart-empty-state">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-stone-50 text-stone-400 border border-stone-150">
                        <ShoppingBag size={24} />
                      </div>
                      <h4 className="mt-4 font-serif text-base font-bold text-stone-800">Your Bag is Empty</h4>
                      <p className="mt-1.5 max-w-xs text-xs text-stone-500">
                        Explore our menu catalog of high-end culinary dishes and gourmet provisions to start ordering.
                      </p>
                      <button
                        onClick={onClose}
                        className="mt-6 rounded-xl bg-[#0f2e21] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#1a4433]"
                      >
                        Browse Menu Selection
                      </button>
                    </div>
                  )}
                </div>

                {/* Bottom Pricing & Checkout */}
                {cartItems.length > 0 && (
                  <div className="border-t border-stone-200 bg-stone-50/50 p-6" id="cart-footer-billing">
                    {/* Free shipping counter or notifications */}
                    {subtotal < 40 ? (
                      <div className="mb-4 flex items-center gap-2 rounded-xl bg-amber-500/10 p-3 text-xs text-amber-800 border border-amber-600/15">
                        <AlertCircle size={14} className="shrink-0" />
                        <span>Add <span className="font-bold">${(40 - subtotal).toFixed(2)}</span> more for free delivery!</span>
                      </div>
                    ) : (
                      <div className="mb-4 flex items-center gap-2 rounded-xl bg-emerald-500/10 p-3 text-xs text-emerald-800 border border-emerald-600/15">
                        <ShoppingBag size={14} className="shrink-0" />
                        <span>Awesome! You qualify for <span className="font-bold">Free Delivery</span>!</span>
                      </div>
                    )}

                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between text-stone-500">
                        <span>Subtotal:</span>
                        <span className="font-mono">${subtotal.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-stone-500">
                        <span>Delivery Fee:</span>
                        <span className="font-mono">
                          {deliveryFee === 0 ? (
                            <span className="text-emerald-600 font-semibold uppercase text-[10px]">Free</span>
                          ) : (
                            `$${deliveryFee.toFixed(2)}`
                          )}
                        </span>
                      </div>
                      <div className="flex justify-between text-stone-500">
                        <span>Sales Tax (8.5%):</span>
                        <span className="font-mono">${tax.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between border-t border-stone-200 pt-3 text-sm font-bold text-stone-900">
                        <span className="font-serif">Estimated Total:</span>
                        <span className="font-mono text-base text-[#0f2e21]">${total.toFixed(2)}</span>
                      </div>
                    </div>

                    <button
                      onClick={onCheckout}
                      className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0f2e21] px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-[#0f2e21]/15 transition hover:bg-[#1a4433]"
                      id="proceed-checkout-btn"
                    >
                      <span>Proceed to Checkout</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
