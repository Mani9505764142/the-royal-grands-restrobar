import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { AmbientAudioToggle } from './AmbientAudio';

interface RoyalNavbarProps {
  onReserveClick: () => void;
}

const LEFT_LINKS = [
  { label: 'THE EXPERIENCE', href: '#experience' },
  { label: 'CULINARY', href: '#culinary' },
  { label: 'BAR & MIXOLOGY', href: '#mixology' },
];

const RIGHT_LINKS = [
  { label: 'VIP LOUNGES', href: '#vip-lounges' },
  { label: 'LIVE EVENTS', href: '#events' },
  { label: 'CONTACT', href: '#contact' },
];

export function RoyalNavbar({ onReserveClick }: RoyalNavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="relative z-30 mx-auto w-full max-w-[1400px] px-3 sm:px-6 lg:px-10">
      <nav
        aria-label="Primary Navigation"
        className="royal-glass relative flex items-center justify-between rounded-2xl px-3 py-2 sm:px-6 sm:py-2.5 lg:px-8"
      >
        {/* Mobile Left: Compact Horizontal Crest */}
        <a
          href="#top"
          className="flex items-center lg:hidden"
          aria-label="The Royal Grand's Restrobar Home"
        >
          <div className="h-9 w-28 overflow-hidden rounded-lg border border-[#D4AF37]/40 bg-black p-0.5 shadow-[0_0_16px_rgba(212,175,55,0.22)]">
            <img
              src="/img/ROYAL GRANDS.jpeg"
              alt="The Royal Grand's Restrobar"
              className="h-full w-full object-contain"
            />
          </div>
        </a>

        {/* Left Navigation Links (Desktop) */}
        <ul className="hidden items-center gap-5 xl:gap-7 lg:flex">
          {LEFT_LINKS.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="text-[11px] font-medium tracking-[0.2em] text-[#E5E7EB]/85 transition-colors duration-200 hover:text-[#F3E5AB]"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop Centered Horizontal Crest (No Duplicate Text) */}
        <a
          href="#top"
          className="group hidden items-center lg:mx-4 lg:flex"
          aria-label="The Royal Grand's Restrobar Home"
        >
          <div className="h-11 w-40 overflow-hidden rounded-xl border border-[#D4AF37]/40 bg-black p-1 shadow-[0_0_22px_rgba(212,175,55,0.28)] transition-all duration-300 group-hover:border-[#F3E5AB] group-hover:shadow-[0_0_30px_rgba(212,175,55,0.48)]">
            <img
              src="/img/ROYAL GRANDS.jpeg"
              alt="The Royal Grand's Restrobar Crest"
              className="h-full w-full object-contain brightness-105 contrast-110"
            />
          </div>
        </a>

        {/* Right Navigation Links + Audio Toggle + CTA (Desktop) */}
        <div className="hidden items-center gap-4 xl:gap-6 lg:flex">
          <ul className="flex items-center gap-4 xl:gap-6">
            {RIGHT_LINKS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="text-[11px] font-medium tracking-[0.2em] text-[#E5E7EB]/85 transition-colors duration-200 hover:text-[#F3E5AB]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <AmbientAudioToggle />

          <button
            type="button"
            onClick={onReserveClick}
            className="btn-gold-shimmer rounded-full px-5 py-2.5 text-[11px] font-semibold tracking-[0.18em] text-[#050507] uppercase shadow-[0_0_20px_rgba(212,175,55,0.3)] cursor-pointer"
          >
            RESERVE A TABLE
          </button>
        </div>

        {/* Mobile Right: Compact Audio Equalizer + Reserve Pill + Hamburger */}
        <div className="flex items-center gap-2 lg:hidden">
          <AmbientAudioToggle compact />

          <button
            type="button"
            onClick={onReserveClick}
            className="btn-gold-shimmer rounded-full px-3 py-2 text-[10px] font-bold tracking-[0.14em] text-[#050507] uppercase cursor-pointer"
          >
            RESERVE
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37]/35 bg-black/50 text-[#F3E5AB] transition-colors hover:border-[#D4AF37] cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="royal-glass mt-2.5 rounded-2xl p-5 lg:hidden"
          >
            <ul className="flex flex-col gap-3.5">
              {[...LEFT_LINKS, ...RIGHT_LINKS].map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={handleLinkClick}
                    className="block border-b border-[#D4AF37]/15 pb-2.5 text-xs font-medium tracking-[0.22em] text-[#E5E7EB] transition-colors hover:text-[#F3E5AB]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onReserveClick();
              }}
              className="btn-gold-shimmer mt-4 w-full rounded-full py-2.5 text-xs font-semibold tracking-[0.2em] text-[#050507] uppercase cursor-pointer"
            >
              RESERVE A TABLE
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
