import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { motion } from 'framer-motion';

interface AmbientAudioContextValue {
  isPlaying: boolean;
  startWithAudio: () => void;
  toggleAudio: () => void;
}

const AmbientAudioContext = createContext<AmbientAudioContextValue | null>(null);

const TARGET_VOLUME = 0.35;
const FADE_IN_MS = 1500;
const FADE_OUT_MS = 600;
const AUDIO_SRC = '/aud/royal-ambience.mp3';

export function AmbientAudioProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeFrameRef = useRef<number | null>(null);
  const isAvailableRef = useRef<boolean>(true);
  const userMutedRef = useRef<boolean>(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const cancelFade = useCallback(() => {
    if (fadeFrameRef.current !== null) {
      cancelAnimationFrame(fadeFrameRef.current);
      fadeFrameRef.current = null;
    }
  }, []);

  const fadeVolumeTo = useCallback(
    (target: number, durationMs: number, onComplete?: () => void) => {
      const audio = audioRef.current;
      if (!audio) return;

      cancelFade();
      const startVol = audio.volume;
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / durationMs, 1);
        const eased = 1 - Math.pow(1 - progress, 2);
        audio.volume = Math.max(0, Math.min(1, startVol + (target - startVol) * eased));

        if (progress < 1) {
          fadeFrameRef.current = requestAnimationFrame(step);
        } else {
          fadeFrameRef.current = null;
          onComplete?.();
        }
      };

      fadeFrameRef.current = requestAnimationFrame(step);
    },
    [cancelFade]
  );

  const startWithAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !isAvailableRef.current || userMutedRef.current) {
      return;
    }

    // Preserve seamless playback if already playing
    if (!audio.paused) {
      setIsPlaying(true);
      return;
    }

    audio.volume = 0;
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
          fadeVolumeTo(TARGET_VOLUME, FADE_IN_MS);
        })
        .catch(() => {
          // Autoplay blocked; global interaction listeners remain primed
          setIsPlaying(false);
        });
    }
  }, [fadeVolumeTo]);

  useEffect(() => {
    const audio = new Audio();
    audio.src = AUDIO_SRC;
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0;

    const handleError = () => {
      isAvailableRef.current = false;
      setIsPlaying(false);
    };

    audio.addEventListener('error', handleError);
    audioRef.current = audio;

    // Attempt immediate unmuted playback on load
    startWithAudio();

    // Unlock & start seamlessly on first user gesture if autoplay was blocked
    const handleFirstGesture = () => {
      if (userMutedRef.current) return;
      if (audioRef.current && audioRef.current.paused) {
        startWithAudio();
      }
      if (audioRef.current && !audioRef.current.paused) {
        removeGestureListeners();
      }
    };

    const removeGestureListeners = () => {
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('touchstart', handleFirstGesture);
      window.removeEventListener('mousemove', handleFirstGesture);
      window.removeEventListener('scroll', handleFirstGesture);
    };

    window.addEventListener('pointerdown', handleFirstGesture, { passive: true });
    window.addEventListener('touchstart', handleFirstGesture, { passive: true });
    window.addEventListener('mousemove', handleFirstGesture, { passive: true });
    window.addEventListener('scroll', handleFirstGesture, { passive: true });

    return () => {
      cancelFade();
      removeGestureListeners();
      audio.removeEventListener('error', handleError);
      audio.pause();
      audio.src = '';
      audioRef.current = null;
    };
  }, [cancelFade, startWithAudio]);

  const toggleAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !isAvailableRef.current) {
      setIsPlaying((prev) => !prev);
      return;
    }

    if (isPlaying) {
      userMutedRef.current = true;
      setIsPlaying(false);
      fadeVolumeTo(0, FADE_OUT_MS, () => {
        audio.pause();
      });
    } else {
      userMutedRef.current = false;
      audio.volume = 0;
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
            fadeVolumeTo(TARGET_VOLUME, FADE_IN_MS);
          })
          .catch(() => {
            setIsPlaying(false);
          });
      }
    }
  }, [fadeVolumeTo, isPlaying]);

  return (
    <AmbientAudioContext.Provider value={{ isPlaying, startWithAudio, toggleAudio }}>
      {children}
    </AmbientAudioContext.Provider>
  );
}

export function useAmbientAudio() {
  const ctx = useContext(AmbientAudioContext);
  if (!ctx) {
    throw new Error('useAmbientAudio must be used within an AmbientAudioProvider');
  }
  return ctx;
}

interface AmbientAudioToggleProps {
  compact?: boolean;
}

export function AmbientAudioToggle({ compact = false }: AmbientAudioToggleProps) {
  const { isPlaying, toggleAudio } = useAmbientAudio();

  return (
    <button
      type="button"
      onClick={toggleAudio}
      aria-label={isPlaying ? 'Mute royal ambient audio' : 'Play royal ambient audio'}
      title={isPlaying ? 'Mute Royal Audio' : 'Play Royal Audio'}
      className={`group flex items-center justify-center gap-2 rounded-full border border-[#D4AF37]/40 bg-black/50 text-[#F3E5AB] backdrop-blur-md transition-all duration-300 hover:border-[#D4AF37] hover:bg-[#D4AF37]/15 hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] cursor-pointer ${
        compact ? 'h-9 w-9 p-0' : 'h-10 px-3.5'
      }`}
    >
      {/* 3 Animated Golden Soundwave Bars */}
      <span className="flex h-3.5 items-end gap-[2.5px]" aria-hidden="true">
        {[0, 1, 2].map((bar) => (
          <motion.span
            key={bar}
            className="w-[2.5px] rounded-full bg-gradient-to-t from-[#D4AF37] to-[#F3E5AB]"
            animate={
              isPlaying
                ? {
                    height: ['30%', '100%', '45%', '85%', '30%'],
                  }
                : { height: '28%' }
            }
            transition={
              isPlaying
                ? {
                    duration: 0.95 + bar * 0.18,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: bar * 0.15,
                  }
                : { duration: 0.25 }
            }
          />
        ))}
      </span>

      {!compact && (
        <span className="hidden text-[10px] font-semibold tracking-[0.18em] uppercase xl:inline">
          {isPlaying ? 'SOUND ON' : 'SOUND OFF'}
        </span>
      )}
    </button>
  );
}
