/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Volume2, VolumeX } from 'lucide-react';
import SurpriseScreen from './components/SurpriseScreen';
import MemoryLaneScreen from './components/MemoryLaneScreen';
import LoveLetterScreen from './components/LoveLetterScreen';
import HappyBirthday from './components/HappyBirthday';
import { Screen } from './types';
import bgMusic from './assets/bg_music.mp3';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('intro');
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const toggleMusic = async () => {
    if (!audioRef.current) return;

    if (isMusicPlaying) {
      audioRef.current.pause();
      setIsMusicPlaying(false);
      return;
    }

    try {
      await audioRef.current.play();
      setIsMusicPlaying(true);
    } catch {
      setIsMusicPlaying(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-background-light">
      <audio ref={audioRef} src={bgMusic} loop preload="auto" />

      <button
        type="button"
        onClick={toggleMusic}
        aria-label={isMusicPlaying ? 'Turn off background music' : 'Turn on background music'}
        className="fixed right-4 top-4 z-[100] flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-primary shadow-lg backdrop-blur-sm transition hover:scale-105"
      >
        {isMusicPlaying ? <Volume2 size={20} /> : <VolumeX size={20} />}
      </button>

      <AnimatePresence mode="wait">
        {currentScreen === 'intro' && (
          <motion.div
            key="intro"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
          >
            <HappyBirthday onFinish={() => setCurrentScreen('surprise')} />
          </motion.div>
        ) }

        {currentScreen === 'surprise' && (
          <motion.div
            key="surprise"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.5 }}
          >
            <SurpriseScreen onUnwrap={() => setCurrentScreen('memories')} />
          </motion.div>
        )}

        {currentScreen === 'memories' && (
          <motion.div
            key="memories"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
          >
            <MemoryLaneScreen 
              onBack={() => setCurrentScreen('surprise')} 
              onNext={() => setCurrentScreen('letter')}
            />
          </motion.div>
        )}

        {currentScreen === 'letter' && (
          <motion.div
            key="letter"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <LoveLetterScreen
              onBack={() => setCurrentScreen('memories')}
              onCelebrate={() => setCurrentScreen('intro')}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
