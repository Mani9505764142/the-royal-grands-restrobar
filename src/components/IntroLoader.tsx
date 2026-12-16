import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useAmbientAudio } from './AmbientAudio';

interface IntroLoaderProps {
  onComplete: () => void;
}

const INTRO_DURATION_MS = 3000;

export function IntroLoader({ onComplete }: IntroLoaderProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const completedRef = useRef(false);
  const { startWithAudio } = useAmbientAudio();

  const [videoSrc] = useState<string>(() => {
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      return '/vid/intro mobile.mp4';
    }
    return '/vid/intro pc.mp4';
  });

  const finishIntro = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete();
  };

  useEffect(() => {
    startWithAudio();

    const videoEl = videoRef.current;
    if (videoEl) {
      videoEl.muted = true;
      const playPromise = videoEl.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Strict 3000ms timer below still handles transition cleanly
        });
      }
    }

    const introTimer = window.setTimeout(finishIntro, INTRO_DURATION_MS);
    return () => window.clearTimeout(introTimer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <motion.div
      key="intro-loader"
      initial={{ opacity: 1, scale: 1 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{
        opacity: 0,
        scale: 1.08,
        filter: 'blur(8px)',
        transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
      }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#050507]"
    >
      {/* Fullscreen Unskippable Intro Video (3.0s strict duration) */}
      <video
        ref={videoRef}
        src={videoSrc}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="h-full w-full object-cover"
      />

      {/* Subtle cinematic vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(5,5,7,0.75)_100%)]"
      />

      {/* Top subtle royal crest watermark */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 0.85, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="pointer-events-none absolute top-6 left-1/2 -translate-x-1/2 text-center"
      >
        <p className="font-display text-[10px] tracking-[0.42em] text-[#D4AF37]/80 uppercase sm:text-xs">
          The Royal Grand&apos;s Restrobar
        </p>
      </motion.div>
    </motion.div>
  );
}
