import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { AmbientAudioProvider } from './components/AmbientAudio';
import { IntroLoader } from './components/IntroLoader';
import { Hero3D } from './components/Hero3D';
import { Footer } from './components/Footer';

export function App() {
  const [introDone, setIntroDone] = useState(false);

  return (
    <AmbientAudioProvider>
      <div className="min-h-screen bg-[#050507] text-[#E5E7EB]">
        <AnimatePresence mode="wait">
          {!introDone && <IntroLoader onComplete={() => setIntroDone(true)} />}
        </AnimatePresence>

        <main>
          <Hero3D introDone={introDone} />
        </main>

        <Footer />
      </div>
    </AmbientAudioProvider>
  );
}

export default App;
