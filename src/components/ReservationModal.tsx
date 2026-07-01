import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Users, Clock, MessageSquare, Check, Sparkles } from 'lucide-react';
import { ReservationDetails } from '../types';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ReservationModal({ isOpen, onClose }: ReservationModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    guests: 2,
    date: '',
    time: '',
    specialRequests: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookedDetails, setBookedDetails] = useState<ReservationDetails | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate server action
    setTimeout(() => {
      const newReservation: ReservationDetails = {
        id: `res-${Math.floor(1000 + Math.random() * 9000)}`,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        guests: formData.guests,
        date: formData.date,
        time: formData.time,
        specialRequests: formData.specialRequests || undefined,
        status: 'confirmed'
      };
      setBookedDetails(newReservation);
      setIsSubmitting(false);
    }, 1500);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      guests: 2,
      date: '',
      time: '',
      specialRequests: ''
    });
    setBookedDetails(null);
  };

  const handleClose = () => {
    resetForm();
    onClose();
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
            onClick={handleClose}
            className="absolute inset-0 bg-neutral-950/70 backdrop-blur-sm"
            id="reservation-backdrop"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-neutral-800 bg-[#0f2e21] text-stone-100 shadow-2xl"
            id="reservation-modal-container"
          >
            {/* Header decor */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-amber-500/80" />

            <button
              onClick={handleClose}
              className="absolute top-4 right-4 rounded-full p-1.5 text-stone-400 transition hover:bg-white/10 hover:text-stone-100"
              aria-label="Close modal"
              id="close-reservation-btn"
            >
              <X size={18} />
            </button>

            {!bookedDetails ? (
              <form onSubmit={handleSubmit} className="p-6 md:p-8" id="reservation-form">
                <div className="mb-6">
                  <span className="font-mono text-xs uppercase tracking-widest text-amber-500">EXPERIENCE EPICUREAN</span>
                  <h3 className="mt-1 text-2xl font-semibold text-white">Reserve a Table</h3>
                  <p className="mt-1.5 text-sm text-stone-300">
                    Savor pristine culinary moments. Fill out the details below to secure your sensory dining experience.
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Name */}
                  <div>
                    <label htmlFor="res-name" className="block text-xs font-medium text-stone-300">Full Name</label>
                    <input
                      type="text"
                      id="res-name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Jane Doe"
                      className="mt-1 w-full rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-sm text-white placeholder-stone-400 focus:border-amber-500/80 focus:outline-none focus:ring-1 focus:ring-amber-500/80"
                    />
                  </div>

                  {/* Contact Info (Row) */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="res-email" className="block text-xs font-medium text-stone-300">Email Address</label>
                      <input
                        type="email"
                        id="res-email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="jane@example.com"
                        className="mt-1 w-full rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-sm text-white placeholder-stone-400 focus:border-amber-500/80 focus:outline-none focus:ring-1 focus:ring-amber-500/80"
                      />
                    </div>
                    <div>
                      <label htmlFor="res-phone" className="block text-xs font-medium text-stone-300">Phone Number</label>
                      <input
                        type="tel"
                        id="res-phone"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="(555) 000-0000"
                        className="mt-1 w-full rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-sm text-white placeholder-stone-400 focus:border-amber-500/80 focus:outline-none focus:ring-1 focus:ring-amber-500/80"
                      />
                    </div>
                  </div>

                  {/* Reservation Details (Row) */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {/* Guests */}
                    <div>
                      <label htmlFor="res-guests" className="flex items-center gap-1.5 text-xs font-medium text-stone-300">
                        <Users size={12} className="text-amber-500" />
                        <span>Guests</span>
                      </label>
                      <select
                        id="res-guests"
                        value={formData.guests}
                        onChange={(e) => setFormData({ ...formData, guests: Number(e.target.value) })}
                        className="mt-1 w-full rounded-lg border border-white/15 bg-[#0a1f16] px-3 py-2 text-sm text-white focus:border-amber-500/80 focus:outline-none focus:ring-1 focus:ring-amber-500/80"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                          <option key={n} value={n}>
                            {n} {n === 1 ? 'Guest' : 'Guests'}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Date */}
                    <div className="sm:col-span-1">
                      <label htmlFor="res-date" className="flex items-center gap-1.5 text-xs font-medium text-stone-300">
                        <Calendar size={12} className="text-amber-500" />
                        <span>Date</span>
                      </label>
                      <input
                        type="date"
                        id="res-date"
                        required
                        min={new Date().toISOString().split('T')[0]}
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        className="mt-1 w-full rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-sm text-white focus:border-amber-500/80 focus:outline-none focus:ring-1 focus:ring-amber-500/80 [color-scheme:dark]"
                      />
                    </div>

                    {/* Time */}
                    <div>
                      <label htmlFor="res-time" className="flex items-center gap-1.5 text-xs font-medium text-stone-300">
                        <Clock size={12} className="text-amber-500" />
                        <span>Time</span>
                      </label>
                      <select
                        id="res-time"
                        required
                        value={formData.time}
                        onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                        className="mt-1 w-full rounded-lg border border-white/15 bg-[#0a1f16] px-3 py-2 text-sm text-white focus:border-amber-500/80 focus:outline-none focus:ring-1 focus:ring-amber-500/80"
                      >
                        <option value="">Select Time</option>
                        {['17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00'].map((t) => {
                          const [h, m] = t.split(':');
                          const hourNum = parseInt(h);
                          const ampm = hourNum >= 12 ? 'PM' : 'AM';
                          const displayHour = hourNum > 12 ? hourNum - 12 : hourNum;
                          return (
                            <option key={t} value={t}>
                              {displayHour}:{m} {ampm}
                            </option>
                          );
                        })}
                      </select>
                    </div>
                  </div>

                  {/* Special Requests */}
                  <div>
                    <label htmlFor="res-notes" className="flex items-center gap-1.5 text-xs font-medium text-stone-300">
                      <MessageSquare size={12} className="text-amber-500" />
                      <span>Special Requests (Optional)</span>
                    </label>
                    <textarea
                      id="res-notes"
                      rows={2}
                      value={formData.specialRequests}
                      onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                      placeholder="Dietary restrictions, allergies, or dynamic table setup (booth/window, celebration details)..."
                      className="mt-1 w-full rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-sm text-white placeholder-stone-400 focus:border-amber-500/80 focus:outline-none focus:ring-1 focus:ring-amber-500/80 resize-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-3 font-medium text-neutral-950 transition hover:bg-amber-400 disabled:opacity-50"
                  id="submit-reservation-btn"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="h-5 w-5 animate-spin text-neutral-950" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      <span>Securing Table...</span>
                    </>
                  ) : (
                    <span>Confirm Booking</span>
                  )}
                </button>
              </form>
            ) : (
              /* Success Screen */
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-8 text-center"
                id="reservation-success-container"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-500/20 text-amber-500">
                  <Check size={32} />
                </div>

                <h3 className="mt-4 text-2xl font-semibold text-white">Reservation Confirmed</h3>
                <p className="mt-2 text-sm text-stone-300">
                  We are delighted to host you, <span className="font-semibold text-amber-400">{bookedDetails.name}</span>! Your table has been reserved successfully.
                </p>

                {/* Booking receipt details card */}
                <div className="mt-6 rounded-xl bg-neutral-950/40 p-4 text-left text-sm text-stone-200 border border-white/5">
                  <div className="flex justify-between border-b border-white/10 pb-2 mb-2">
                    <span className="text-stone-400 font-mono text-xs uppercase">Booking Code</span>
                    <span className="font-mono text-amber-400 font-bold">{bookedDetails.id}</span>
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex justify-between">
                      <span className="text-stone-400">Date:</span>
                      <span className="font-medium text-white">{new Date(bookedDetails.date).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' })}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-stone-400">Time:</span>
                      <span className="font-medium text-white">
                        {(() => {
                          const [h, m] = bookedDetails.time.split(':');
                          const hn = parseInt(h);
                          return `${hn > 12 ? hn - 12 : hn}:${m} ${hn >= 12 ? 'PM' : 'AM'}`;
                        })()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-stone-400">Party Size:</span>
                      <span className="font-medium text-white">{bookedDetails.guests} {bookedDetails.guests === 1 ? 'Person' : 'People'}</span>
                    </div>
                    {bookedDetails.specialRequests && (
                      <div className="pt-2 border-t border-white/10 mt-2 text-xs italic text-stone-400">
                        " {bookedDetails.specialRequests} "
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-2 flex items-center justify-center gap-1.5 text-xs text-stone-400">
                  <Sparkles size={12} className="text-amber-500" />
                  <span>A confirmation email was sent to {bookedDetails.email}</span>
                </div>

                <button
                  onClick={handleClose}
                  className="mt-6 rounded-lg border border-amber-500/50 bg-transparent px-6 py-2.5 text-sm font-medium text-amber-500 transition hover:bg-amber-500/10 hover:border-amber-500"
                  id="close-success-res-btn"
                >
                  Done
                </button>
              </motion.div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
