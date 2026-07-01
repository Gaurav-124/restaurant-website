import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowLeft, ArrowRight, ShieldCheck, MapPin, Truck, Calendar, CreditCard, Sparkles, ShoppingBag, Check, Timer } from 'lucide-react';
import { CartItem, OrderDetails, OrderStatus } from '../types';

interface CheckoutWizardProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onClearCart: () => void;
}

type StepType = 'mode' | 'shipping' | 'payment' | 'tracking';

export default function CheckoutWizard({ isOpen, onClose, cartItems, onClearCart }: CheckoutWizardProps) {
  const [step, setStep] = useState<StepType>('mode');
  const [orderType, setOrderType] = useState<'delivery' | 'pickup'>('delivery');
  const [isPlacing, setIsPlacing] = useState(false);
  const [placedOrder, setPlacedOrder] = useState<OrderDetails | null>(null);

  // Form State - Customer
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zipCode: '',
    notes: ''
  });

  // Form State - Payment Card
  const [cardInfo, setCardInfo] = useState({
    cardName: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
    focusedField: ''
  });

  // Billing Math
  const subtotal = cartItems.reduce((acc, item) => acc + item.menuItem.price * item.quantity, 0);
  const deliveryFee = orderType === 'delivery' ? (subtotal > 40 ? 0 : 5.00) : 0;
  const tax = subtotal * 0.085;
  const total = subtotal + deliveryFee + tax;

  // Tracker simulated progress
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (placedOrder && placedOrder.status !== 'delivered') {
      timer = setInterval(() => {
        setElapsedSeconds((prev) => {
          const nextVal = prev + 1;
          
          // Speed up the simulation for demo purposes
          // 0-10s: Placed, 11-25s: Preparing, 26-45s: Delivering, >45s: Delivered
          let nextStatus: OrderStatus = 'placed';
          if (nextVal > 45) {
            nextStatus = 'delivered';
          } else if (nextVal > 25) {
            nextStatus = 'delivering';
          } else if (nextVal > 10) {
            nextStatus = 'preparing';
          }

          if (placedOrder.status !== nextStatus) {
            setPlacedOrder((curr) => {
              if (!curr) return null;
              const logs = [...curr.statusLogs];
              if (!logs.some(l => l.status === nextStatus)) {
                logs.push({ status: nextStatus, timestamp: new Date().toLocaleTimeString() });
              }
              return {
                ...curr,
                status: nextStatus,
                statusLogs: logs
              };
            });
          }
          return nextVal;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [placedOrder]);

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 'mode') {
      setStep('shipping');
    } else if (step === 'shipping') {
      setStep('payment');
    }
  };

  const handlePrevStep = () => {
    if (step === 'shipping') {
      setStep('mode');
    } else if (step === 'payment') {
      setStep('shipping');
    }
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsPlacing(true);

    // Simulate payment validation and order processing
    setTimeout(() => {
      const simulatedOrder: OrderDetails = {
        id: `EP-${Math.floor(100000 + Math.random() * 900000)}`,
        items: [...cartItems],
        subtotal,
        tax,
        deliveryFee,
        discount: 0,
        total,
        orderType,
        customerInfo: { ...customerInfo },
        paymentInfo: {
          cardName: cardInfo.cardName,
          cardNumber: `•••• •••• •••• ${cardInfo.cardNumber.slice(-4) || '4242'}`,
          expiry: cardInfo.expiry
        },
        status: 'placed',
        statusLogs: [{ status: 'placed', timestamp: new Date().toLocaleTimeString() }],
        createdAt: new Date().toLocaleString()
      };

      setPlacedOrder(simulatedOrder);
      setElapsedSeconds(0);
      setIsPlacing(false);
      setStep('tracking');
      onClearCart(); // empty cart upon ordering
    }, 2000);
  };

  // Card formatting tools
  const handleCardNumberChange = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length > 0) {
      setCardInfo({ ...cardInfo, cardNumber: parts.join(' ') });
    } else {
      setCardInfo({ ...cardInfo, cardNumber: v });
    }
  };

  const handleExpiryChange = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      setCardInfo({ ...cardInfo, expiry: `${v.slice(0, 2)}/${v.slice(2, 4)}` });
    } else {
      setCardInfo({ ...cardInfo, expiry: v });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => step !== 'tracking' && onClose()}
            className="absolute inset-0 bg-neutral-950/70 backdrop-blur-sm"
            id="checkout-backdrop"
          />

          {/* Dialog Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative z-10 w-full max-w-4xl overflow-hidden rounded-2xl border border-stone-200 bg-[#faf8f5] shadow-2xl flex flex-col md:flex-row text-stone-800 h-[90vh] md:h-auto max-h-[90vh]"
            id="checkout-wizard-container"
          >
            {/* Left/Form Pane */}
            <div className="flex-grow p-6 md:p-8 overflow-y-auto w-full md:w-3/5 h-full md:max-h-[85vh] scrollbar-thin">
              {/* Header */}
              {step !== 'tracking' && (
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-amber-700 font-bold">Checkout Wizard</span>
                    <h3 className="text-xl font-serif font-bold text-stone-900 mt-0.5">Secure Online Ordering</h3>
                  </div>
                  <button
                    onClick={onClose}
                    className="rounded-full p-1.5 text-stone-400 hover:bg-stone-100 hover:text-stone-700 transition"
                    aria-label="Close checkout"
                    id="wizard-close-btn"
                  >
                    <X size={18} />
                  </button>
                </div>
              )}

              {/* Step indicator pipeline */}
              {step !== 'tracking' && (
                <div className="mb-8 flex items-center gap-2 text-xs font-semibold text-stone-400">
                  <span className={`${step === 'mode' ? 'text-[#0f2e21]' : 'text-stone-500'}`}>1. Service Mode</span>
                  <span className="text-stone-300">/</span>
                  <span className={`${step === 'shipping' ? 'text-[#0f2e21]' : 'text-stone-500'}`}>2. Contact & Details</span>
                  <span className="text-stone-300">/</span>
                  <span className={`${step === 'payment' ? 'text-[#0f2e21]' : 'text-stone-500'}`}>3. Simulated Payment</span>
                </div>
              )}

              {/* Form Content steps switch */}
              <AnimatePresence mode="wait">
                {/* STEP 1: SERVICE MODE */}
                {step === 'mode' && (
                  <motion.form
                    key="step-mode"
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 15 }}
                    onSubmit={handleNextStep}
                    className="space-y-6"
                  >
                    <div className="space-y-4">
                      <h4 className="font-serif text-base font-bold text-stone-950">How would you like to receive your food?</h4>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {/* Option 1: Delivery */}
                        <div
                          onClick={() => setOrderType('delivery')}
                          className={`flex items-start gap-4 p-4 rounded-xl border-2 cursor-pointer transition ${
                            orderType === 'delivery'
                              ? 'border-[#0f2e21] bg-emerald-500/5'
                              : 'border-stone-200 bg-white hover:border-stone-300'
                          }`}
                          id="mode-delivery-card"
                        >
                          <div className={`rounded-xl p-3 ${orderType === 'delivery' ? 'bg-[#0f2e21] text-white' : 'bg-stone-100 text-stone-500'}`}>
                            <Truck size={18} />
                          </div>
                          <div>
                            <h5 className="font-sans font-semibold text-sm text-stone-900">Doorstep Delivery</h5>
                            <p className="text-[11px] text-stone-500 mt-1">Simulated delivery directly to your home. Free over $40.</p>
                          </div>
                        </div>

                        {/* Option 2: Pickup */}
                        <div
                          onClick={() => setOrderType('pickup')}
                          className={`flex items-start gap-4 p-4 rounded-xl border-2 cursor-pointer transition ${
                            orderType === 'pickup'
                              ? 'border-[#0f2e21] bg-emerald-500/5'
                              : 'border-stone-200 bg-white hover:border-stone-300'
                          }`}
                          id="mode-pickup-card"
                        >
                          <div className={`rounded-xl p-3 ${orderType === 'pickup' ? 'bg-[#0f2e21] text-white' : 'bg-stone-100 text-stone-500'}`}>
                            <MapPin size={18} />
                          </div>
                          <div>
                            <h5 className="font-sans font-semibold text-sm text-stone-900">Curbside Pickup</h5>
                            <p className="text-[11px] text-stone-500 mt-1">Ready at our boutique counter. Pick up at your convenience.</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="chk-type-notes" className="block text-xs font-semibold uppercase tracking-wider text-stone-500">
                        Kitchen Delivery/Pickup Notes
                      </label>
                      <textarea
                        id="chk-type-notes"
                        rows={3}
                        value={customerInfo.notes}
                        onChange={(e) => setCustomerInfo({ ...customerInfo, notes: e.target.value })}
                        placeholder="e.g., Leave at front porch bench, gate passcode is #5921, extra napkins..."
                        className="w-full rounded-xl border border-stone-200 bg-white p-3 text-xs focus:border-[#0f2e21] focus:outline-none focus:ring-1 focus:ring-[#0f2e21] resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#0f2e21] py-3 text-sm font-semibold text-white hover:bg-[#1a4433] transition"
                      id="step1-continue-btn"
                    >
                      <span>Continue to Address Details</span>
                      <ArrowRight size={14} />
                    </button>
                  </motion.form>
                )}

                {/* STEP 2: SHIPPING/CONTACT INFO */}
                {step === 'shipping' && (
                  <motion.form
                    key="step-shipping"
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 15 }}
                    onSubmit={handleNextStep}
                    className="space-y-4"
                  >
                    <h4 className="font-serif text-base font-bold text-stone-950">Contact & Address Details</h4>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="chk-name" className="block text-xs font-semibold text-stone-500">Contact Name</label>
                        <input
                          type="text"
                          id="chk-name"
                          required
                          value={customerInfo.name}
                          onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                          placeholder="Jane Doe"
                          className="mt-1 w-full rounded-lg border border-stone-200 bg-white px-3.5 py-2 text-xs focus:border-[#0f2e21] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="chk-phone" className="block text-xs font-semibold text-stone-500">Phone Number</label>
                        <input
                          type="tel"
                          id="chk-phone"
                          required
                          value={customerInfo.phone}
                          onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                          placeholder="(555) 000-0000"
                          className="mt-1 w-full rounded-lg border border-stone-200 bg-white px-3.5 py-2 text-xs focus:border-[#0f2e21] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="chk-email" className="block text-xs font-semibold text-stone-500">Email Address (for Receipt)</label>
                      <input
                        type="email"
                        id="chk-email"
                        required
                        value={customerInfo.email}
                        onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
                        placeholder="jane@example.com"
                        className="mt-1 w-full rounded-lg border border-stone-200 bg-white px-3.5 py-2 text-xs focus:border-[#0f2e21] focus:outline-none"
                      />
                    </div>

                    {orderType === 'delivery' && (
                      <div className="space-y-4">
                        <div>
                          <label htmlFor="chk-address" className="block text-xs font-semibold text-stone-500">Delivery Address</label>
                          <input
                            type="text"
                            id="chk-address"
                            required
                            value={customerInfo.address}
                            onChange={(e) => setCustomerInfo({ ...customerInfo, address: e.target.value })}
                            placeholder="123 Gourmand Lane"
                            className="mt-1 w-full rounded-lg border border-stone-200 bg-white px-3.5 py-2 text-xs focus:border-[#0f2e21] focus:outline-none"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label htmlFor="chk-city" className="block text-xs font-semibold text-stone-500">City</label>
                            <input
                              type="text"
                              id="chk-city"
                              required
                              value={customerInfo.city}
                              onChange={(e) => setCustomerInfo({ ...customerInfo, city: e.target.value })}
                              placeholder="San Francisco"
                              className="mt-1 w-full rounded-lg border border-stone-200 bg-white px-3.5 py-2 text-xs focus:border-[#0f2e21] focus:outline-none"
                            />
                          </div>
                          <div>
                            <label htmlFor="chk-zip" className="block text-xs font-semibold text-stone-500">Zip Code</label>
                            <input
                              type="text"
                              id="chk-zip"
                              required
                              value={customerInfo.zipCode}
                              onChange={(e) => setCustomerInfo({ ...customerInfo, zipCode: e.target.value })}
                              placeholder="94103"
                              className="mt-1 w-full rounded-lg border border-stone-200 bg-white px-3.5 py-2 text-xs focus:border-[#0f2e21] focus:outline-none"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="flex gap-4 pt-4">
                      <button
                        type="button"
                        onClick={handlePrevStep}
                        className="w-1/3 flex items-center justify-center gap-1.5 rounded-xl border border-stone-200 bg-white py-3 text-xs font-semibold hover:bg-stone-50 transition text-stone-600"
                      >
                        <ArrowLeft size={13} />
                        <span>Back</span>
                      </button>
                      <button
                        type="submit"
                        className="w-2/3 flex items-center justify-center gap-2 rounded-xl bg-[#0f2e21] py-3 text-sm font-semibold text-white hover:bg-[#1a4433] transition"
                        id="step2-continue-btn"
                      >
                        <span>Continue to Payment</span>
                        <ArrowRight size={14} />
                      </button>
                    </div>
                  </motion.form>
                )}

                {/* STEP 3: PAYMENT METHOD */}
                {step === 'payment' && (
                  <motion.form
                    key="step-payment"
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 15 }}
                    onSubmit={handlePlaceOrder}
                    className="space-y-6"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="font-serif text-base font-bold text-stone-950">Simulated Card Details</h4>
                      <div className="flex items-center gap-1 text-[10px] bg-amber-500/10 text-amber-800 border border-amber-600/15 rounded-md px-2 py-0.5 font-bold">
                        <ShieldCheck size={11} />
                        <span>Practice Mode</span>
                      </div>
                    </div>

                    {/* INTERACTIVE 3D CREDIT CARD DISPLAY */}
                    <div className="relative mx-auto h-40 w-full max-w-sm rounded-xl bg-gradient-to-br from-stone-900 to-emerald-950 p-5 text-white shadow-xl flex flex-col justify-between overflow-hidden border border-white/10">
                      {/* Chip & Deco */}
                      <div className="flex items-center justify-between">
                        <div className="h-8 w-10 rounded bg-amber-400/40 border border-amber-400/20" />
                        <span className="font-mono text-xs font-semibold tracking-wider text-stone-400">EPICUREAN CARD</span>
                      </div>

                      {/* Card Number */}
                      <div className="font-mono text-lg tracking-widest text-center mt-2 font-semibold">
                        {cardInfo.cardNumber || '•••• •••• •••• ••••'}
                      </div>

                      {/* Card Holder & Expiry */}
                      <div className="flex justify-between items-end">
                        <div>
                          <span className="block text-[8px] uppercase tracking-wider text-stone-400">Cardholder Name</span>
                          <span className="font-mono text-xs font-bold uppercase tracking-wider">
                            {cardInfo.cardName || 'YOUR FULL NAME'}
                          </span>
                        </div>
                        <div>
                          <span className="block text-[8px] uppercase tracking-wider text-stone-400">Expires</span>
                          <span className="font-mono text-xs font-semibold">{cardInfo.expiry || 'MM/YY'}</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {/* Cardholder name */}
                      <div>
                        <label htmlFor="pay-name" className="block text-xs font-semibold text-stone-500">Name on Card</label>
                        <input
                          type="text"
                          id="pay-name"
                          required
                          value={cardInfo.cardName}
                          onChange={(e) => setCardInfo({ ...cardInfo, cardName: e.target.value })}
                          placeholder="Jane Doe"
                          className="mt-1 w-full rounded-lg border border-stone-200 bg-white px-3.5 py-2 text-xs focus:border-[#0f2e21]"
                        />
                      </div>

                      {/* Card number */}
                      <div>
                        <label htmlFor="pay-number" className="block text-xs font-semibold text-stone-500">Card Number</label>
                        <input
                          type="text"
                          id="pay-number"
                          required
                          maxLength={19}
                          value={cardInfo.cardNumber}
                          onChange={(e) => handleCardNumberChange(e.target.value)}
                          placeholder="4242 4242 4242 4242"
                          className="mt-1 w-full rounded-lg border border-stone-200 bg-white px-3.5 py-2 text-xs focus:border-[#0f2e21]"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="pay-expiry" className="block text-xs font-semibold text-stone-500">Expiration Date</label>
                          <input
                            type="text"
                            id="pay-expiry"
                            required
                            maxLength={5}
                            value={cardInfo.expiry}
                            onChange={(e) => handleExpiryChange(e.target.value)}
                            placeholder="MM/YY"
                            className="mt-1 w-full rounded-lg border border-stone-200 bg-white px-3.5 py-2 text-xs focus:border-[#0f2e21]"
                          />
                        </div>
                        <div>
                          <label htmlFor="pay-cvv" className="block text-xs font-semibold text-stone-500">CVV</label>
                          <input
                            type="password"
                            id="pay-cvv"
                            required
                            maxLength={3}
                            value={cardInfo.cvv}
                            onChange={(e) => setCardInfo({ ...cardInfo, cvv: e.target.value.replace(/[^0-9]/g, '') })}
                            placeholder="123"
                            className="mt-1 w-full rounded-lg border border-stone-200 bg-white px-3.5 py-2 text-xs focus:border-[#0f2e21]"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <button
                        type="button"
                        onClick={handlePrevStep}
                        className="w-1/3 flex items-center justify-center gap-1.5 rounded-xl border border-stone-200 bg-white py-3 text-xs font-semibold hover:bg-stone-50 transition text-stone-600"
                      >
                        <ArrowLeft size={13} />
                        <span>Back</span>
                      </button>
                      <button
                        type="submit"
                        disabled={isPlacing}
                        className="w-2/3 flex items-center justify-center gap-2 rounded-xl bg-amber-500 py-3 text-sm font-semibold text-neutral-950 hover:bg-amber-400 transition"
                        id="place-order-wizard-btn"
                      >
                        {isPlacing ? (
                          <>
                            <svg className="h-5 w-5 animate-spin text-neutral-950" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                            </svg>
                            <span>Processing...</span>
                          </>
                        ) : (
                          <>
                            <ShieldCheck size={16} />
                            <span>Authorize & Place Order</span>
                          </>
                        )}
                      </button>
                    </div>
                  </motion.form>
                )}

                {/* STEP 4: ACTIVE ORDER TRACKER */}
                {step === 'tracking' && placedOrder && (
                  <motion.div
                    key="step-tracking"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="space-y-6"
                    id="wizard-order-tracker-pane"
                  >
                    <div className="text-center pb-4 border-b border-stone-200">
                      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                        <Check size={24} />
                      </div>
                      <h4 className="mt-3 text-xl font-serif font-bold text-[#0f2e21]">Gastronomy Order Placed</h4>
                      <p className="mt-1 text-xs text-stone-500">
                        Code: <span className="font-mono font-bold text-amber-700">{placedOrder.id}</span> | Est. Delivery: <span className="font-semibold text-stone-800">40 mins</span>
                      </p>
                    </div>

                    {/* LIVE TRACKER STATUS FLOW */}
                    <div className="space-y-6 py-2">
                      <h5 className="font-mono text-[10px] uppercase tracking-widest text-stone-400 font-bold flex items-center gap-1.5">
                        <Timer size={12} className="text-amber-500 animate-spin" />
                        <span>Live Status Timeline (Simulated)</span>
                      </h5>

                      <div className="relative pl-6 space-y-6 before:absolute before:top-2 before:left-2 before:bottom-2 before:w-0.5 before:bg-stone-200">
                        {/* 1. PLACED */}
                        <div className="relative">
                          <span className={`absolute -left-6 top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 ${
                            placedOrder.status === 'placed'
                              ? 'border-amber-500 bg-white text-amber-500'
                              : 'border-emerald-600 bg-emerald-600 text-white'
                          }`}>
                            {placedOrder.status !== 'placed' && <Check size={8} />}
                          </span>
                          <h6 className="font-sans font-semibold text-xs text-stone-900">Order Confirmed</h6>
                          <p className="text-[10px] text-stone-500 mt-0.5">Your kitchen ticket has been authorized and dispatched to Chef Charles Vane.</p>
                        </div>

                        {/* 2. PREPARING */}
                        <div className="relative">
                          <span className={`absolute -left-6 top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 ${
                            placedOrder.status === 'preparing'
                              ? 'border-amber-500 bg-white text-amber-500 animate-pulse'
                              : (placedOrder.status === 'delivering' || placedOrder.status === 'delivered')
                                ? 'border-emerald-600 bg-emerald-600 text-white'
                                : 'border-stone-200 bg-white text-stone-300'
                          }`}>
                            {(placedOrder.status === 'delivering' || placedOrder.status === 'delivered') && <Check size={8} />}
                          </span>
                          <h6 className={`font-sans font-semibold text-xs ${
                            placedOrder.status === 'preparing' ? 'text-amber-700' : 'text-stone-900'
                          }`}>
                            Kitchen Cooking
                          </h6>
                          <p className="text-[10px] text-stone-500 mt-0.5">Our culinary masters are searing your meats and gathering fresh botanicals.</p>
                        </div>

                        {/* 3. DELIVERING */}
                        <div className="relative">
                          <span className={`absolute -left-6 top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 ${
                            placedOrder.status === 'delivering'
                              ? 'border-amber-500 bg-white text-amber-500 animate-pulse'
                              : placedOrder.status === 'delivered'
                                ? 'border-emerald-600 bg-emerald-600 text-white'
                                : 'border-stone-200 bg-white text-stone-300'
                          }`}>
                            {placedOrder.status === 'delivered' && <Check size={8} />}
                          </span>
                          <h6 className={`font-sans font-semibold text-xs ${
                            placedOrder.status === 'delivering' ? 'text-amber-700' : 'text-stone-900'
                          }`}>
                            {placedOrder.orderType === 'delivery' ? 'Out for Delivery' : 'Ready for Counter Curbside'}
                          </h6>
                          <p className="text-[10px] text-stone-500 mt-0.5">
                            {placedOrder.orderType === 'delivery'
                              ? 'Our eco-courier is pedaling through town with heat-sealed pods.'
                              : 'Your portions are resting beautifully in warm counter lockers.'}
                          </p>
                        </div>

                        {/* 4. DELIVERED */}
                        <div className="relative">
                          <span className={`absolute -left-6 top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 ${
                            placedOrder.status === 'delivered'
                              ? 'border-emerald-600 bg-emerald-600 text-white'
                              : 'border-stone-200 bg-white text-stone-300'
                          }`}>
                            {placedOrder.status === 'delivered' && <Check size={8} />}
                          </span>
                          <h6 className={`font-sans font-semibold text-xs ${
                            placedOrder.status === 'delivered' ? 'text-emerald-700' : 'text-stone-900'
                          }`}>
                            Enjoy Your Experience!
                          </h6>
                          <p className="text-[10px] text-stone-500 mt-0.5">Provisions handoff complete. Please leave us a review!</p>
                        </div>
                      </div>
                    </div>

                    {/* Receipt breakdown */}
                    <div className="rounded-xl border border-stone-200 bg-stone-100/50 p-4 text-xs space-y-2">
                      <div className="flex justify-between border-b border-stone-200 pb-1.5 font-semibold text-stone-900">
                        <span>Dish/Product Receipt</span>
                        <span className="font-mono">${placedOrder.total.toFixed(2)} Paid</span>
                      </div>
                      {placedOrder.items.map((i) => (
                        <div key={i.menuItem.id} className="flex justify-between text-stone-600">
                          <span>{i.quantity}x {i.menuItem.name}</span>
                          <span className="font-mono">${(i.menuItem.price * i.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-4 pt-2">
                      <button
                        onClick={() => {
                          setStep('mode');
                          setPlacedOrder(null);
                          onClose();
                        }}
                        className="w-full rounded-xl bg-[#0f2e21] py-3 text-xs font-semibold text-white hover:bg-[#1a4433] transition text-center"
                        id="tracker-done-btn"
                      >
                        Return to Bistro Screen
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Right/Summary Sidebar Pane (Receipt view during flow) */}
            {step !== 'tracking' && (
              <div className="w-full md:w-2/5 bg-stone-100 p-6 md:p-8 flex flex-col justify-between border-t md:border-t-0 md:border-l border-stone-200 overflow-y-auto max-h-[40vh] md:max-h-[85vh]">
                <div>
                  <h4 className="font-serif text-sm font-bold text-stone-950 mb-4 border-b border-stone-200 pb-2">Order Summary</h4>
                  
                  <div className="space-y-4 max-h-[25vh] overflow-y-auto pr-1 scrollbar-thin">
                    {cartItems.map((item) => (
                      <div key={item.menuItem.id} className="flex gap-3 text-xs" id={`summary-item-${item.menuItem.id}`}>
                        <div className="h-10 w-10 shrink-0 overflow-hidden rounded bg-stone-200">
                          <img
                            src={item.menuItem.image}
                            alt={item.menuItem.name}
                            className="h-full w-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="flex-grow">
                          <div className="flex justify-between gap-1.5 font-semibold text-stone-900">
                            <span className="line-clamp-1">{item.menuItem.name}</span>
                            <span className="font-mono">${(item.menuItem.price * item.quantity).toFixed(2)}</span>
                          </div>
                          <span className="text-stone-500">Qty: {item.quantity} | ${item.menuItem.price.toFixed(2)} ea</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-stone-200 pt-4 space-y-2 text-xs">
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
                  <div className="flex justify-between border-t border-stone-200 pt-3 text-sm font-bold text-stone-950">
                    <span className="font-serif">Total Charged:</span>
                    <span className="font-mono text-base text-[#0f2e21]">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
