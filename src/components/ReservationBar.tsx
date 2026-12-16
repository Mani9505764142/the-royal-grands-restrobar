import { FormEvent, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, CheckCircle2, Clock, Sparkles, Users, X } from 'lucide-react';

export interface ReservationDetails {
  date: string;
  time: string;
  guests: string;
  zone: 'Fine Dining' | 'Restrobar Lounge' | 'VIP Booth';
}

interface ReservationBarProps {
  externalTriggerCount?: number;
}

const EXPERIENCE_ZONES: ReservationDetails['zone'][] = [
  'Fine Dining',
  'Restrobar Lounge',
  'VIP Booth',
];

const GUEST_OPTIONS = [
  '1 Guest',
  '2 Guests',
  '3 Guests',
  '4 Guests',
  '5 Guests',
  '6 Guests',
  '8 Guests',
  '10 Guests',
  '12+ Guests',
];

const TIME_SLOTS = [
  '12:30 PM',
  '02:00 PM',
  '05:30 PM',
  '07:00 PM',
  '08:00 PM',
  '09:00 PM',
  '10:15 PM',
];

export function ReservationBar({ externalTriggerCount = 0 }: ReservationBarProps) {
  const todayIso = new Date().toISOString().split('T')[0];

  const [details, setDetails] = useState<ReservationDetails>({
    date: todayIso,
    time: '08:00 PM',
    guests: '2 Guests',
    zone: 'Fine Dining',
  });

  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const code = `RG-${Math.floor(100000 + Math.random() * 900000)}`;
    setConfirmedRef(code);
  };

  return (
    <>
      {/* Desktop: Full 4-Field Horizontal Glass Reservation Bar */}
      <form
        key={`desktop-${externalTriggerCount}`}
        onSubmit={handleSubmit}
        className="royal-glass mx-auto hidden w-full max-w-5xl rounded-2xl p-3.5 md:block"
      >
        <div className="grid grid-cols-[1fr_1fr_1fr_1.15fr_auto] items-center gap-3">
          {/* Date */}
          <label className="flex flex-col gap-1 rounded-xl border border-white/10 bg-black/40 px-3.5 py-2.5 text-left transition-colors focus-within:border-[#D4AF37]/60">
            <span className="flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.22em] text-[#D4AF37] uppercase">
              <Calendar className="h-3 w-3" />
              Date
            </span>
            <input
              type="date"
              min={todayIso}
              value={details.date}
              onChange={(e) => setDetails((prev) => ({ ...prev, date: e.target.value }))}
              required
              className="w-full bg-transparent text-sm font-medium text-[#E5E7EB] outline-none [color-scheme:dark]"
            />
          </label>

          {/* Time */}
          <label className="flex flex-col gap-1 rounded-xl border border-white/10 bg-black/40 px-3.5 py-2.5 text-left transition-colors focus-within:border-[#D4AF37]/60">
            <span className="flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.22em] text-[#D4AF37] uppercase">
              <Clock className="h-3 w-3" />
              Time
            </span>
            <select
              value={details.time}
              onChange={(e) => setDetails((prev) => ({ ...prev, time: e.target.value }))}
              className="w-full cursor-pointer bg-transparent text-sm font-medium text-[#E5E7EB] outline-none"
            >
              {TIME_SLOTS.map((slot) => (
                <option key={slot} value={slot} className="bg-[#050507] text-[#E5E7EB]">
                  {slot}
                </option>
              ))}
            </select>
          </label>

          {/* Guests */}
          <label className="flex flex-col gap-1 rounded-xl border border-white/10 bg-black/40 px-3.5 py-2.5 text-left transition-colors focus-within:border-[#D4AF37]/60">
            <span className="flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.22em] text-[#D4AF37] uppercase">
              <Users className="h-3 w-3" />
              Guests
            </span>
            <select
              value={details.guests}
              onChange={(e) => setDetails((prev) => ({ ...prev, guests: e.target.value }))}
              className="w-full cursor-pointer bg-transparent text-sm font-medium text-[#E5E7EB] outline-none"
            >
              {GUEST_OPTIONS.map((opt) => (
                <option key={opt} value={opt} className="bg-[#050507] text-[#E5E7EB]">
                  {opt}
                </option>
              ))}
            </select>
          </label>

          {/* Experience Zone */}
          <label className="flex flex-col gap-1 rounded-xl border border-white/10 bg-black/40 px-3.5 py-2.5 text-left transition-colors focus-within:border-[#D4AF37]/60">
            <span className="flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.22em] text-[#D4AF37] uppercase">
              <Sparkles className="h-3 w-3" />
              Experience Zone
            </span>
            <select
              value={details.zone}
              onChange={(e) =>
                setDetails((prev) => ({
                  ...prev,
                  zone: e.target.value as ReservationDetails['zone'],
                }))
              }
              className="w-full cursor-pointer bg-transparent text-sm font-medium text-[#E5E7EB] outline-none"
            >
              {EXPERIENCE_ZONES.map((zone) => (
                <option key={zone} value={zone} className="bg-[#050507] text-[#E5E7EB]">
                  {zone}
                </option>
              ))}
            </select>
          </label>

          {/* Submit CTA */}
          <button
            type="submit"
            className="btn-gold-shimmer flex h-full min-h-[54px] items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-xs font-bold tracking-[0.2em] text-[#050507] uppercase cursor-pointer"
          >
            <span>FIND A TABLE</span>
            <span>→</span>
          </button>
        </div>
      </form>

      {/* Mobile: Sleek Compact Bottom Strip (Date + Guests + Find a Table) */}
      <form
        key={`mobile-${externalTriggerCount}`}
        onSubmit={handleSubmit}
        className="mx-auto w-full max-w-md rounded-2xl border border-[#D4AF37]/30 bg-black/45 p-2.5 backdrop-blur-md shadow-[0_12px_36px_rgba(0,0,0,0.6)] md:hidden"
      >
        <div className="grid grid-cols-2 gap-2">
          {/* Mini Date */}
          <label className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/50 px-2.5 py-2 text-left">
            <Calendar className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
            <input
              type="date"
              min={todayIso}
              value={details.date}
              onChange={(e) => setDetails((prev) => ({ ...prev, date: e.target.value }))}
              required
              aria-label="Reservation date"
              className="w-full min-w-0 bg-transparent text-[11px] font-medium text-[#E5E7EB] outline-none [color-scheme:dark]"
            />
          </label>

          {/* Mini Guests */}
          <label className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/50 px-2.5 py-2 text-left">
            <Users className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
            <select
              value={details.guests}
              onChange={(e) => setDetails((prev) => ({ ...prev, guests: e.target.value }))}
              aria-label="Number of guests"
              className="w-full min-w-0 cursor-pointer bg-transparent text-[11px] font-medium text-[#E5E7EB] outline-none"
            >
              {GUEST_OPTIONS.map((opt) => (
                <option key={opt} value={opt} className="bg-[#050507] text-[#E5E7EB]">
                  {opt}
                </option>
              ))}
            </select>
          </label>
        </div>

        <button
          type="submit"
          className="btn-gold-shimmer mt-2 flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-[11px] font-bold tracking-[0.2em] text-[#050507] uppercase cursor-pointer"
        >
          <span>FIND A TABLE</span>
          <span>→</span>
        </button>
      </form>

      {/* Instant Confirmation Modal */}
      <AnimatePresence>
        {confirmedRef && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 backdrop-blur-md"
            onClick={() => setConfirmedRef(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="royal-glass relative w-full max-w-md rounded-3xl p-6 text-center sm:p-7"
            >
              <button
                type="button"
                onClick={() => setConfirmedRef(null)}
                aria-label="Close confirmation modal"
                className="absolute top-4 right-4 rounded-full border border-white/15 p-1.5 text-[#E5E7EB]/70 transition-colors hover:border-[#D4AF37]/60 hover:text-[#F3E5AB] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mx-auto mb-3.5 flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/15 text-[#F3E5AB] sm:h-14 sm:w-14">
                <CheckCircle2 className="h-6 w-6 sm:h-7 sm:w-7" />
              </div>

              <p className="text-[10px] font-semibold tracking-[0.3em] text-[#D4AF37] uppercase">
                Royal Table Request Received
              </p>
              <h3 className="font-display mt-1.5 text-xl font-bold text-gold-gradient sm:text-2xl">
                AWAITING YOU IN GRANDEUR
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#E5E7EB]/75">
                Your preferred seating in our{' '}
                <strong className="text-[#F3E5AB]">{details.zone}</strong> is held for priority
                concierge confirmation.
              </p>

              {/* Allow quick Time & Zone adjustment on mobile inside modal */}
              <div className="mt-4 grid grid-cols-2 gap-2 text-left md:hidden">
                <label className="rounded-xl border border-white/10 bg-black/50 px-2.5 py-2">
                  <span className="block text-[9px] tracking-[0.18em] text-[#D4AF37] uppercase">
                    Time
                  </span>
                  <select
                    value={details.time}
                    onChange={(e) => setDetails((prev) => ({ ...prev, time: e.target.value }))}
                    className="mt-0.5 w-full bg-transparent text-xs font-medium text-[#E5E7EB] outline-none"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot} className="bg-[#050507]">
                        {slot}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="rounded-xl border border-white/10 bg-black/50 px-2.5 py-2">
                  <span className="block text-[9px] tracking-[0.18em] text-[#D4AF37] uppercase">
                    Zone
                  </span>
                  <select
                    value={details.zone}
                    onChange={(e) =>
                      setDetails((prev) => ({
                        ...prev,
                        zone: e.target.value as ReservationDetails['zone'],
                      }))
                    }
                    className="mt-0.5 w-full bg-transparent text-xs font-medium text-[#E5E7EB] outline-none"
                  >
                    {EXPERIENCE_ZONES.map((zone) => (
                      <option key={zone} value={zone} className="bg-[#050507]">
                        {zone}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5 rounded-2xl border border-[#D4AF37]/25 bg-black/50 p-3.5 text-left text-xs sm:p-4">
                <div>
                  <span className="block text-[10px] tracking-[0.18em] text-[#D4AF37]/80 uppercase">
                    Date
                  </span>
                  <span className="font-semibold text-[#E5E7EB]">{details.date}</span>
                </div>
                <div>
                  <span className="block text-[10px] tracking-[0.18em] text-[#D4AF37]/80 uppercase">
                    Time
                  </span>
                  <span className="font-semibold text-[#E5E7EB]">{details.time}</span>
                </div>
                <div>
                  <span className="block text-[10px] tracking-[0.18em] text-[#D4AF37]/80 uppercase">
                    Party Size
                  </span>
                  <span className="font-semibold text-[#E5E7EB]">{details.guests}</span>
                </div>
                <div>
                  <span className="block text-[10px] tracking-[0.18em] text-[#D4AF37]/80 uppercase">
                    Reference
                  </span>
                  <span className="font-semibold text-[#F3E5AB]">{confirmedRef}</span>
                </div>
              </div>

              <p className="mt-3.5 text-[11px] text-[#E5E7EB]/60">
                VIP Concierge:{' '}
                <a
                  href="tel:+447448110361"
                  className="text-[#F3E5AB] underline-offset-4 hover:underline"
                >
                  +44 7448 110361
                </a>
              </p>

              <button
                type="button"
                onClick={() => setConfirmedRef(null)}
                className="btn-gold-shimmer mt-4 w-full rounded-full py-3 text-xs font-bold tracking-[0.2em] text-[#050507] uppercase cursor-pointer"
              >
                DONE
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
