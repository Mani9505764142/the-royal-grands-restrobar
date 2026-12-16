import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { HeroSceneCanvas } from './HeroSceneCanvas';
import { RoyalNavbar } from './RoyalNavbar';
import { ReservationBar } from './ReservationBar';

interface Hero3DProps {
  introDone?: boolean;
}

const REVEAL_DELAY_MS = 4000;
const EASE_LUXURY = [0.22, 1, 0.36, 1] as const;

export function Hero3D({ introDone = true }: Hero3DProps) {
  const [reservePulse, setReservePulse] = useState(0);
  const [showHeroUI, setShowHeroUI] = useState(false);

  useEffect(() => {
    if (!introDone || showHeroUI) return;

    const timer = window.setTimeout(() => {
      setShowHeroUI(true);
    }, REVEAL_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, [introDone, showHeroUI]);

  const handleReserveClick = () => {
    setReservePulse((c) => c + 1);
    const el = document.getElementById('reserve');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section
      id="top"
      className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-hidden bg-[#050507] pt-3 pb-4 md:pt-5 md:pb-5"
    >
      {/* Interactive 3D Video & Golden Embers Canvas */}
      <HeroSceneCanvas />

      {/* Staged Vignette: 0-4s ultra-light (bg-black/10) -> 4s+ balanced reading contrast */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-10 transition-colors duration-1000 ease-out ${
          showHeroUI ? 'bg-black/30' : 'bg-black/10'
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-black/75 via-transparent to-black/80 transition-opacity duration-1000 ease-out ${
          showHeroUI ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* 0.0s Delay: Floating Royal Glass Navbar (includes Sound Toggle) */}
      {showHeroUI ? (
        <motion.div
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.85, delay: 0, ease: EASE_LUXURY }}
          className="relative z-30 w-full"
        >
          <RoyalNavbar onReserveClick={handleReserveClick} />
        </motion.div>
      ) : (
        <div className="h-14 md:h-16" aria-hidden="true" />
      )}

      {/* Centerpiece Typography & Reservation Bar */}
      <div className="relative z-20 mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-between px-4 py-4 text-center sm:px-6 md:justify-center md:py-8">
        {/* 0.25s Delay: Eyebrow Badge, Cinzel Gold Headline & Subheadline */}
        {showHeroUI && (
          <motion.div
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.25, ease: EASE_LUXURY }}
            className="mt-2 flex flex-col items-center md:mt-0"
          >
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-black/50 px-3 py-1 backdrop-blur-md md:mb-5 md:px-4 md:py-1.5">
              <span className="text-[9px] font-semibold tracking-[0.16em] text-[#F3E5AB] uppercase md:text-xs md:tracking-[0.3em]">
                ✦ AN UNRIVALED INDIAN CULINARY ODYSSEY ✦
              </span>
            </div>

            <h1 className="font-display max-w-5xl text-2xl leading-tight font-extrabold tracking-[0.06em] text-gold-gradient drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)] sm:text-4xl md:text-6xl md:leading-[1.12] lg:text-[64px]">
              WHERE ROYAL LUXURY MEETS MASTERFUL MIXOLOGY
            </h1>

            <p className="mx-auto mt-2.5 line-clamp-2 max-w-xs text-xs leading-relaxed font-light text-[#E5E7EB]/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)] md:mt-4 md:line-clamp-none md:max-w-2xl md:text-base lg:text-lg">
              Indulge in authentic royal Indian delicacies, aromatic dum biryanis, handcrafted
              signature cocktails, and an elite restrobar atmosphere.
            </p>
          </motion.div>
        )}

        {/* Spacer on mobile so center showcases the 3D hero video */}
        <div className="min-h-[12vh] flex-1 md:hidden" aria-hidden="true" />

        {/* 0.5s Delay: Floating Glass Reservation Bar */}
        {showHeroUI && (
          <motion.div
            id="reserve"
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.5, ease: EASE_LUXURY }}
            className="w-full md:mt-8"
          >
            <ReservationBar externalTriggerCount={reservePulse} />
          </motion.div>
        )}
      </div>

      {/* 0.5s Delay: Bottom Hero Status Strip */}
      {showHeroUI ? (
        <motion.div
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.5, ease: EASE_LUXURY }}
          className="relative z-20 mx-auto w-full max-w-[1400px] px-4 pt-2 sm:px-6 lg:px-10"
        >
          <div className="flex flex-col items-center justify-between gap-1.5 border-t border-[#D4AF37]/20 pt-3 text-[9px] font-medium tracking-[0.2em] text-[#E5E7EB]/80 uppercase sm:flex-row sm:text-[11px] sm:tracking-[0.24em]">
            <span>DAILY: 5:00 AM – 11:00 PM (MON TILL 12:00 AM)</span>
            <span className="hidden text-[#D4AF37]/85 md:inline">MIDDLESBROUGH FLAGSHIP</span>
            <a
              href="#footer"
              className="flex items-center gap-1.5 text-[#F3E5AB] transition-colors hover:text-[#D4AF37]"
            >
              <span>SCROLL TO DISCOVER</span>
              <span className="animate-bounce">↓</span>
            </a>
          </div>
        </motion.div>
      ) : (
        <div className="h-10" aria-hidden="true" />
      )}
    </section>
  );
}
