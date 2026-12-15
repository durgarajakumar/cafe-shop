import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Users, Sparkles, CheckCircle2, RotateCcw, MessageCircle } from 'lucide-react';
import {
  PRIVATE_SUITES,
  RESERVATION_TIME_SLOTS,
  SEATING_ZONES,
  CONCIERGE_PHONE_DISPLAY,
  buildWhatsAppUrl,
} from '../../data/aurelleData';
import { useAurelleStore } from '../../store/useAurelleStore';

interface BookingReceipt {
  refCode: string;
  fullName: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  seating: string;
  room: string;
  requests: string;
}

export function Section8Concierge() {
  const preferredSeating = useAurelleStore((s) => s.preferredSeating);
  const setPreferredSeating = useAurelleStore((s) => s.setPreferredSeating);
  const preferredRoom = useAurelleStore((s) => s.preferredRoom);
  const setPreferredRoom = useAurelleStore((s) => s.setPreferredRoom);

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  });
  const [timeSlot, setTimeSlot] = useState(RESERVATION_TIME_SLOTS[3]);
  const [guests, setGuests] = useState(2);
  const [requests, setRequests] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);

  const roomOptions = ['Main Sanctuary Dining', ...PRIVATE_SUITES.map((s) => s.name)];

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name for the concierge register.';
    }
    const cleanedPhone = phone.replace(/[\s\-+]/g, '');
    const indianMobileRegex = /^(91)?[6-9]\d{9}$/;
    if (!indianMobileRegex.test(cleanedPhone)) {
      nextErrors.phone = 'Enter a valid 10-digit Indian mobile number (e.g. +91 98201 44512).';
    }
    if (!date) {
      nextErrors.date = 'Please select your preferred arrival date.';
    }
    if (guests < 1 || guests > 14) {
      nextErrors.guests = 'Party size must be between 1 and 14 guests.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const formatBookingWhatsAppText = (data: {
    refCode?: string;
    fullName: string;
    phone: string;
    date: string;
    time: string;
    guests: number;
    seating: string;
    room: string;
    requests: string;
  }) => {
    const lines = [
      '✨ *AURELLE — Concierge Reservation Request*',
      data.refCode ? `Reference: ${data.refCode}` : null,
      `Guest Name: ${data.fullName || 'Guest'}`,
      `Phone: ${data.phone || 'Not provided'}`,
      `Date: ${data.date}`,
      `Time: ${data.time}`,
      `Guests: ${data.guests}`,
      `Room / Salon: ${data.room}`,
      `Seating Preference: ${data.seating}`,
      data.requests ? `Special Requests: ${data.requests}` : null,
    ].filter(Boolean);
    return lines.join('\n');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const code = `AUR-${Math.random().toString(36).substring(2, 6).toUpperCase()}-${Math.floor(
      100 + Math.random() * 899
    )}`;
    const nextReceipt: BookingReceipt = {
      refCode: code,
      fullName: fullName.trim(),
      phone: phone.trim(),
      date,
      time: timeSlot,
      guests,
      seating: preferredSeating,
      room: preferredRoom,
      requests: requests.trim(),
    };
    setReceipt(nextReceipt);
  };

  return (
    <section
      id="concierge"
      className="relative border-t border-[#C6A46C]/20 bg-[#120E0C] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <div className="mb-14 text-center">
          <p className="micro-label text-[#C6A46C]">Section VIII — Concierge Desk</p>
          <h2 className="mt-2 font-editorial text-4xl font-light text-[#F6F1E9] sm:text-6xl">
            Private Table <span className="italic text-[#C6A46C]">Reservation</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#E7DEC8]/70">
            Allow our Maître d’ to prepare your table, preferred architectural seating, or private
            salon ahead of your arrival.
          </p>
        </div>

        {receipt ? (
          /* Bespoke Digital Invitation Pass */
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden rounded-3xl border border-[#C6A46C]/50 bg-gradient-to-br from-[#1E1714] via-[#17110E] to-[#120E0C] p-8 shadow-[0_24px_80px_rgba(0,0,0,0.6)] sm:p-12"
          >
            {/* Transparent Prototype Demo Badge */}
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#C6A46C]/25 pb-6">
              <div className="inline-flex items-center gap-2.5 text-[#C6A46C]">
                <CheckCircle2 className="h-5 w-5" />
                <span className="micro-label text-[11px]">Digital Invitation Pass</span>
              </div>
              <span className="rounded-full border border-[#C6A46C]/45 bg-[#C6A46C]/15 px-4 py-1.5 text-[11px] font-medium text-[#F6F1E9]">
                Prototype Demo Confirmation — No live reservation has been booked.
              </span>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
              <div className="md:col-span-7">
                <p className="micro-label text-[10px] text-[#E7DEC8]/60">Guest of Honor</p>
                <h3 className="mt-1 font-editorial text-4xl text-[#F6F1E9]">{receipt.fullName}</h3>
                <p className="mt-1 text-xs text-[#E7DEC8]/65">{receipt.phone}</p>

                <div className="mt-8 grid grid-cols-2 gap-5 border-t border-[#E7DEC8]/10 pt-6">
                  <div>
                    <p className="micro-label text-[9.5px] text-[#C6A46C]">Date & Hour</p>
                    <p className="mt-1 font-editorial text-xl text-[#F6F1E9]">
                      {receipt.date} • {receipt.time}
                    </p>
                  </div>
                  <div>
                    <p className="micro-label text-[9.5px] text-[#C6A46C]">Party Size</p>
                    <p className="mt-1 font-editorial text-xl text-[#F6F1E9]">
                      {receipt.guests} {receipt.guests === 1 ? 'Guest' : 'Guests'}
                    </p>
                  </div>
                  <div>
                    <p className="micro-label text-[9.5px] text-[#C6A46C]">Salon / Room</p>
                    <p className="mt-1 text-sm text-[#F6F1E9]">{receipt.room}</p>
                  </div>
                  <div>
                    <p className="micro-label text-[9.5px] text-[#C6A46C]">Seating Vignette</p>
                    <p className="mt-1 text-sm text-[#F6F1E9]">{receipt.seating}</p>
                  </div>
                </div>

                {receipt.requests && (
                  <div className="mt-5 rounded-xl border border-[#E7DEC8]/10 bg-[#120E0C]/60 p-4">
                    <p className="micro-label text-[9.5px] text-[#C6A46C]">Concierge Notes</p>
                    <p className="mt-1 text-xs italic text-[#E7DEC8]/80">{receipt.requests}</p>
                  </div>
                )}
              </div>

              <div className="flex flex-col items-center justify-between rounded-2xl border border-[#C6A46C]/30 bg-[#120E0C]/80 p-6 text-center md:col-span-5">
                <div>
                  <Sparkles className="mx-auto mb-3 h-6 w-6 text-[#C6A46C]" />
                  <p className="micro-label text-[9.5px] text-[#E7DEC8]/60">Pass Reference</p>
                  <p className="mt-2 font-mono text-2xl tracking-[0.18em] text-[#C6A46C]">
                    {receipt.refCode}
                  </p>
                </div>

                <div className="my-6 w-full border-t border-dashed border-[#C6A46C]/30" />

                <div className="w-full space-y-3">
                  <p className="text-[11px] leading-relaxed text-[#E7DEC8]/65">
                    AURELLE Sanctuary • 14 Pali Hill Courtyard, Bandra West, Mumbai
                  </p>
                  <a
                    href={buildWhatsAppUrl(formatBookingWhatsAppText(receipt))}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="WHATSAPP"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C6A46C] py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#120E0C] transition hover:bg-[#d8b882]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" /> Send to WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setReceipt(null)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#C6A46C]/50 py-2.5 text-xs uppercase tracking-[0.18em] text-[#F6F1E9] transition hover:bg-[#C6A46C] hover:text-[#120E0C]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Modify Reservation
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          /* Luxury Concierge Desk Form */
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-3xl border border-[#C6A46C]/25 bg-[#1E1714]/75 p-7 shadow-2xl backdrop-blur-md sm:p-10"
          >
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {/* Full Name */}
              <div>
                <label
                  htmlFor="res-name"
                  className="micro-label mb-2 block text-[10px] text-[#E7DEC8]/75"
                >
                  Full Name *
                </label>
                <input
                  id="res-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Aarav Mehta"
                  className="w-full rounded-xl border border-[#C6A46C]/25 bg-[#120E0C]/80 px-4 py-3 text-sm text-[#F6F1E9] placeholder:text-[#E7DEC8]/30 focus:border-[#C6A46C] focus:outline-none"
                />
                {errors.fullName && (
                  <p className="mt-1.5 text-xs text-[#e88b7d]">{errors.fullName}</p>
                )}
              </div>

              {/* Indian Mobile Number */}
              <div>
                <label
                  htmlFor="res-phone"
                  className="micro-label mb-2 block text-[10px] text-[#E7DEC8]/75"
                >
                  Phone Number (India) *
                </label>
                <input
                  id="res-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98201 44512"
                  className="w-full rounded-xl border border-[#C6A46C]/25 bg-[#120E0C]/80 px-4 py-3 text-sm text-[#F6F1E9] placeholder:text-[#E7DEC8]/30 focus:border-[#C6A46C] focus:outline-none"
                />
                {errors.phone && (
                  <p className="mt-1.5 text-xs text-[#e88b7d]">{errors.phone}</p>
                )}
              </div>

              {/* Date Picker */}
              <div>
                <label
                  htmlFor="res-date"
                  className="micro-label mb-2 flex items-center gap-2 text-[10px] text-[#E7DEC8]/75"
                >
                  <Calendar className="h-3.5 w-3.5 text-[#C6A46C]" /> Date *
                </label>
                <input
                  id="res-date"
                  type="date"
                  value={date}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-xl border border-[#C6A46C]/25 bg-[#120E0C]/80 px-4 py-3 text-sm text-[#F6F1E9] focus:border-[#C6A46C] focus:outline-none"
                />
                {errors.date && (
                  <p className="mt-1.5 text-xs text-[#e88b7d]">{errors.date}</p>
                )}
              </div>

              {/* Guest Counter (1 - 14) */}
              <div>
                <span className="micro-label mb-2 flex items-center gap-2 text-[10px] text-[#E7DEC8]/75">
                  <Users className="h-3.5 w-3.5 text-[#C6A46C]" /> Guests (1–14)
                </span>
                <div className="flex items-center justify-between rounded-xl border border-[#C6A46C]/25 bg-[#120E0C]/80 px-4 py-2">
                  <button
                    type="button"
                    onClick={() => setGuests((g) => Math.max(1, g - 1))}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C6A46C]/30 text-[#E7DEC8] transition hover:border-[#C6A46C] hover:text-[#C6A46C]"
                  >
                    −
                  </button>
                  <span className="font-editorial text-2xl text-[#F6F1E9]">
                    {guests} {guests === 1 ? 'Guest' : 'Guests'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setGuests((g) => Math.min(14, g + 1))}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C6A46C]/30 text-[#E7DEC8] transition hover:border-[#C6A46C] hover:text-[#C6A46C]"
                  >
                    +
                  </button>
                </div>
                {errors.guests && (
                  <p className="mt-1.5 text-xs text-[#e88b7d]">{errors.guests}</p>
                )}
              </div>
            </div>

            {/* Time Slot Pills */}
            <div className="mt-7">
              <span className="micro-label mb-3 flex items-center gap-2 text-[10px] text-[#E7DEC8]/75">
                <Clock className="h-3.5 w-3.5 text-[#C6A46C]" /> Preferred Seating Hour
              </span>
              <div className="flex flex-wrap gap-2">
                {RESERVATION_TIME_SLOTS.map((slot) => {
                  const selected = timeSlot === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTimeSlot(slot)}
                      className={`rounded-full border px-4 py-2 text-xs tracking-wider transition ${
                        selected
                          ? 'border-[#C6A46C] bg-[#C6A46C] font-semibold text-[#120E0C]'
                          : 'border-[#C6A46C]/25 bg-[#120E0C]/70 text-[#E7DEC8]/80 hover:border-[#C6A46C]'
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Seating & Private Room Synced Selectors */}
            <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="res-seating"
                  className="micro-label mb-2 block text-[10px] text-[#E7DEC8]/75"
                >
                  Seating Preference
                </label>
                <select
                  id="res-seating"
                  value={preferredSeating}
                  onChange={(e) => setPreferredSeating(e.target.value)}
                  className="w-full rounded-xl border border-[#C6A46C]/25 bg-[#120E0C]/90 px-4 py-3 text-sm text-[#F6F1E9] focus:border-[#C6A46C] focus:outline-none"
                >
                  {SEATING_ZONES.map((z) => (
                    <option key={z.id} value={z.name}>
                      {z.name} ({z.capacity})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="res-room"
                  className="micro-label mb-2 block text-[10px] text-[#E7DEC8]/75"
                >
                  Private Room Selection
                </label>
                <select
                  id="res-room"
                  value={preferredRoom}
                  onChange={(e) => setPreferredRoom(e.target.value)}
                  className="w-full rounded-xl border border-[#C6A46C]/25 bg-[#120E0C]/90 px-4 py-3 text-sm text-[#F6F1E9] focus:border-[#C6A46C] focus:outline-none"
                >
                  {roomOptions.map((room) => (
                    <option key={room} value={room}>
                      {room}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Special Requests */}
            <div className="mt-6">
              <label
                htmlFor="res-requests"
                className="micro-label mb-2 block text-[10px] text-[#E7DEC8]/75"
              >
                Special Requests (Dietary Notes / Celebrations)
              </label>
              <textarea
                id="res-requests"
                rows={3}
                value={requests}
                onChange={(e) => setRequests(e.target.value)}
                placeholder="Anniversary candlelit styling, nut allergy, or oat-milk preference..."
                className="w-full rounded-xl border border-[#C6A46C]/25 bg-[#120E0C]/80 px-4 py-3 text-sm text-[#F6F1E9] placeholder:text-[#E7DEC8]/30 focus:border-[#C6A46C] focus:outline-none"
              />
            </div>

            <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-[#E7DEC8]/10 pt-6 sm:flex-row">
              <p className="text-xs text-[#E7DEC8]/60">
                WhatsApp Concierge: {CONCIERGE_PHONE_DISPLAY} • Valet courtyard arrival
              </p>

              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <a
                  href={buildWhatsAppUrl(
                    formatBookingWhatsAppText({
                      fullName: fullName.trim(),
                      phone: phone.trim(),
                      date,
                      time: timeSlot,
                      guests,
                      seating: preferredSeating,
                      room: preferredRoom,
                      requests: requests.trim(),
                    })
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="WHATSAPP"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#C6A46C]/60 px-6 py-4 text-xs font-medium uppercase tracking-[0.18em] text-[#F6F1E9] transition hover:border-[#C6A46C] hover:bg-[#C6A46C]/15"
                >
                  <MessageCircle className="h-4 w-4 text-[#C6A46C]" />
                  <span>Direct WhatsApp</span>
                </a>

                <button
                  type="submit"
                  data-cursor="RESERVE"
                  className="rounded-full bg-[#C6A46C] px-9 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#120E0C] transition hover:bg-[#d8b882]"
                >
                  Issue Digital Invitation Pass
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
