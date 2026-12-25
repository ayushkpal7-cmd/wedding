import { useState, useEffect } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import IntroScreen from './components/IntroScreen';
import { playMusic, pauseMusic } from './utils/audio';
import AudioPlayer from './components/AudioPlayer';
import HeroSection from './components/HeroSection';
import CountdownSection from './components/CountdownSection';
import FamilyBlessings from './components/FamilyBlessings';
import WeddingCeremonies from './components/WeddingCeremonies';
import RSVPSection from './components/RSVPSection';

export default function App() {
  const [unlocked, setUnlocked] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(true);

  // Manage music play/pause on tab visibility change
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        // Pause if tab is hidden and music was active
        if (unlocked && isMusicPlaying) {
          pauseMusic();
        }
      } else {
        // Resume if tab is active and music was active
        if (unlocked && isMusicPlaying) {
          playMusic();
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [unlocked, isMusicPlaying]);

  // Clean up audio on unmount
  useEffect(() => {
    return () => {
      pauseMusic();
    };
  }, []);

  const handleUnlock = () => {
    setUnlocked(true);
  };

  const handleToggleMusic = () => {
    if (isMusicPlaying) {
      pauseMusic();
      setIsMusicPlaying(false);
    } else {
      playMusic();
      setIsMusicPlaying(true);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
    <div id="wedding_invitation_app" className="min-h-[100dvh] bg-[#320308] select-none text-white antialiased">
      <AnimatePresence mode="wait">
        {unlocked ? (
          <motion.main
            key="main_content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            className="w-full relative"
          >
            {/* Background Audio Toggle */}
            <AudioPlayer isMusicPlaying={isMusicPlaying} onToggleMusic={handleToggleMusic} />

            {/* Sections */}
            <HeroSection />
            <CountdownSection />
            <FamilyBlessings />
            <WeddingCeremonies />
            <RSVPSection />

            {/* Traditional Tamil Footer */}
            <footer className="relative bg-[#1a0103] text-white/50 text-xs py-16 text-center select-none border-t border-[#dfb15b]/10">
              <div className="flex justify-center items-center gap-3 mb-8 text-[#dfb15b]/40">
                <span className="h-[1px] w-16 bg-gradient-to-r from-transparent to-current" />
                <span className="font-serif-royal text-sm">✦</span>
                <span className="h-[1px] w-16 bg-gradient-to-l from-transparent to-current" />
              </div>
              <div className="max-w-md mx-auto px-6 space-y-4">
                <p className="font-serif-royal text-sm md:text-base text-[#dfb15b]/80 tracking-[0.25em] font-medium leading-relaxed">
                  Loka Samastha Sukhino Bhavantu
                </p>
                <p className="text-sm md:text-base font-quote italic text-[#faf6f0]/55 tracking-wide leading-relaxed">
                  Thank you for being a part of our sacred union.
                </p>
                <div className="h-[1px] w-12 bg-[#dfb15b]/20 mx-auto my-4" />
                <p className="text-[10px] font-sans-luxury opacity-45 uppercase tracking-[0.2em] pt-2">
                  © 2027 Swagatika & Albert Wedding • Crafted with devotion
                </p>
              </div>
            </footer>
          </motion.main>
        ) : (
          <IntroScreen key="intro" onUnlock={handleUnlock} />
        )}
      </AnimatePresence>
    </div>
    </MotionConfig>
  );
}
