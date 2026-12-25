import { motion } from 'framer-motion';
import { playGongSound } from '../utils/audio';
import { GOOGLE_CALENDAR_URL, downloadWeddingIcs } from '../utils/calendar';

// Ornate Divider Component
export function OrnateDivider({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-4 my-8 w-full max-w-xl mx-auto ${className}`}>
      <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#dfb15b]/50 to-[#dfb15b]" />
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="flex items-center gap-2 text-[#dfb15b]"
      >
        <span className="text-[10px] opacity-70">✦</span>
        <svg
          viewBox="0 0 160 30"
          className="w-24 md:w-32 h-8 text-[#dfb15b] fill-current"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M 10,15 C 30,5 45,25 60,15 C 70,8 75,15 80,15 C 85,15 90,8 100,15 C 115,25 130,5 150,15"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path
            d="M 25,15 C 45,22 55,10 80,22 C 105,10 115,22 135,15"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.8"
            strokeDasharray="1,2"
            strokeLinecap="round"
            opacity="0.8"
          />
          <path d="M 80,4 C 77,10 74,12 80,18 C 86,12 83,10 80,4 Z" fill="currentColor" />
          <path d="M 80,14 C 73,12 71,15 80,18 C 89,15 87,12 80,14 Z" fill="currentColor" opacity="0.9" />
          <path d="M 80,14 C 75,15 76,8 80,12 C 84,8 85,15 80,14 Z" fill="currentColor" opacity="0.8" />
          <circle cx="50" cy="15" r="2.5" className="fill-current animate-pulse" />
          <circle cx="110" cy="15" r="2.5" className="fill-current animate-pulse" />
          <circle cx="30" cy="15" r="1.5" />
          <circle cx="130" cy="15" r="1.5" />
        </svg>
        <span className="text-[10px] opacity-70">✦</span>
      </motion.div>
      <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#dfb15b]/50 to-[#dfb15b]" />
    </div>
  );
}

export default function HeroSection() {
  const handleScrollDown = () => {
    const el = document.getElementById('countdown_section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero_section"
      className="relative min-h-[100dvh] w-full flex flex-col justify-between items-center bg-gradient-to-b from-[#1b0305] via-[#3d060c] to-[#120102] text-white overflow-hidden select-none px-4 sm:px-6 pt-20 pb-[max(2.5rem,env(safe-area-inset-bottom))]"
    >
      {/* Background and Overlays */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat md:hidden"
          style={{ backgroundImage: "url('/hero-bg-mobile.webp')" }}
        />
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat hidden md:block"
          style={{ backgroundImage: "url('/hero-bg-desktop.webp')" }}
        />
        {/* Radial Gradients */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(18,1,2,0.15)_0%,rgba(18,1,2,0.6)_50%,rgba(18,1,2,0.92)_100%)] z-[1]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_48%,rgba(27,3,5,0.65)_0%,rgba(27,3,5,0.25)_45%,transparent_80%)] z-[2]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1b0305]/70 via-transparent to-[#120102]/95 z-[3]" />
        {/* Fine gold mesh grid */}
        <div className="absolute inset-0 opacity-[0.015] bg-[radial-gradient(#dfb15b_1px,transparent_1px)] [background-size:20px_20px] z-[4]" />
        {/* Dynamic SVG noise overlay */}
        <div
          className="absolute inset-0 opacity-[0.03] z-[4]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.5'/%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Swaying Temple Bells */}
      <div className="absolute top-[48px] inset-x-12 z-10 flex justify-around opacity-40 pointer-events-none">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="flex flex-col items-center select-none animate-bell-sway"
            style={{
              opacity: 0.15 + (i % 2) * 0.15,
              animationDuration: `${3 + (i * 0.7)}s`,
              animationDelay: `${i * -0.5}s`,
              willChange: 'transform',
            }}
          >
            <div className="w-[1px] h-12 md:h-16 bg-gradient-to-b from-[#dfb15b] to-transparent" />
            <span className="text-[10px] text-[#dfb15b]">🔔</span>
          </div>
        ))}
      </div>

      {/* Twinkling background sparkles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-[2]">
        <div className="absolute top-1/3 left-1/5 w-1 h-1 rounded-full bg-[#dfb15b]/80 animate-ping" />
        <div className="absolute top-1/4 right-1/4 w-1.5 h-1.5 rounded-full bg-[#dfb15b]/40 blur-[1px] animate-pulse" />
        <div
          className="absolute bottom-1/3 left-[40%] w-2 h-2 rounded-full bg-[#fbf5df]/30 blur-[1.5px] animate-pulse"
          style={{ animationDelay: '2s' }}
        />
        <div
          className="absolute top-2/3 right-1/3 w-1.5 h-1.5 rounded-full bg-[#dfb15b]/40 blur-[0.5px] animate-pulse"
          style={{ animationDelay: '3s' }}
        />
      </div>

      {/* Content Area */}
      <div className="w-full flex-grow flex flex-col justify-center items-center text-center z-10 max-w-4xl py-6 md:py-12 mt-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center w-full"
        >
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 0.95, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-[#dfb15b]/90 tracking-[0.35em] text-[10px] md:text-xs font-sans-luxury uppercase mb-8 font-semibold"
          >
            TOGETHER WITH FAMILIES
          </motion.p>

          {/* Couple Names */}
          <div className="flex flex-col items-center justify-center py-4 w-full px-4 relative z-10">
            <motion.h1
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25, ease: 'easeOut' }}
              style={{ willChange: 'transform, opacity' }}
              className="text-6xl sm:text-8xl md:text-[9.5rem] font-normal font-wedding-names text-[#fbf5df] drop-shadow-[0_4px_20px_rgba(0,0,0,0.98)] drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] select-all tracking-normal leading-none py-3"
            >
              Swagatika
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.45, type: 'spring' }}
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.85 }}
              onClick={playGongSound}
              className="group relative cursor-pointer my-2 select-none"
              title="Strike traditional temple gong"
            >
              <div className="absolute inset-x-[-24px] inset-y-[-10px] rounded-full border border-dashed border-[#dfb15b]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 scale-110" />
              <h2 className="text-[#fbf5df] text-4xl sm:text-5xl font-wedding-names drop-shadow-[0_4px_10px_rgba(0,0,0,0.95)] select-none">
                &
              </h2>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, scale: 0.95, y: -12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35, ease: 'easeOut' }}
              style={{ willChange: 'transform, opacity' }}
              className="text-6xl sm:text-8xl md:text-[9.5rem] font-normal font-wedding-names text-[#fbf5df] drop-shadow-[0_4px_20px_rgba(0,0,0,0.98)] drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] select-all tracking-normal leading-none py-3"
            >
              Albert
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.95 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="text-base sm:text-lg md:text-2xl text-[#fbf5df]/92 italic font-quote tracking-normal max-w-xl mt-8 px-6 leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)] animate-gold-glow"
          >
            “Two hearts, one beautiful journey.”
          </motion.p>

          <div className="h-[1.5px] w-20 bg-gradient-to-r from-transparent via-[#dfb15b]/40 to-transparent my-6" />

          {/* Date Block & Add to Calendar */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.75 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="relative px-5 sm:px-10 py-3.5 sm:py-4 border-t border-b border-[#dfb15b]/50 bg-[#1b0305]/85 backdrop-blur-md flex items-center justify-center gap-3 sm:gap-5 text-[#fbf5df] font-serif-royal tracking-[0.2em] sm:tracking-[0.3em] font-medium shadow-[0_10px_35px_rgba(0,0,0,0.6)] rounded-[2px]">
              <span className="text-[#dfb15b] text-sm sm:text-base select-none">✦</span>
              <div className="flex flex-col items-center gap-0.5">
                <span className="text-[10px] font-sans-luxury tracking-[0.35em] sm:tracking-[0.5em] text-[#dfb15b]/80 uppercase">
                  Save the Date
                </span>
                <span className="text-sm sm:text-lg md:text-xl tracking-[0.18em] sm:tracking-[0.3em] whitespace-nowrap">
                  24 · JANUARY · 2027
                </span>
              </div>
              <span className="text-[#dfb15b] text-sm sm:text-base select-none">✦</span>
              {/* Gold borders */}
              <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#dfb15b]/70" />
              <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#dfb15b]/70" />
              <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#dfb15b]/70" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#dfb15b]/70" />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 mt-1">
              <motion.a
                href={GOOGLE_CALENDAR_URL}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03, boxShadow: '0 0 15px rgba(223, 177, 91, 0.3)' }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full border border-[#dfb15b]/35 hover:border-[#dfb15b]/80 bg-gradient-to-r from-[#2c0407] to-[#120102] text-[#dfb15b] hover:text-[#fbf5df] font-sans-luxury text-[10px] sm:text-[11px] tracking-[0.15em] sm:tracking-[0.18em] uppercase transition-all duration-300 shadow-[0_5px_15px_rgba(0,0,0,0.4)] cursor-pointer"
              >
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-none stroke-current" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                  <path d="M8 14h8v4H8z" fill="currentColor" fillOpacity="0.2" />
                </svg>
                <span>Google Calendar</span>
              </motion.a>

              <motion.button
                type="button"
                onClick={downloadWeddingIcs}
                whileHover={{ scale: 1.03, boxShadow: '0 0 15px rgba(223, 177, 91, 0.3)' }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full border border-[#dfb15b]/35 hover:border-[#dfb15b]/80 bg-gradient-to-r from-[#2c0407] to-[#120102] text-[#dfb15b] hover:text-[#fbf5df] font-sans-luxury text-[10px] sm:text-[11px] tracking-[0.15em] sm:tracking-[0.18em] uppercase transition-all duration-300 shadow-[0_5px_15px_rgba(0,0,0,0.4)] cursor-pointer"
              >
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-none stroke-current" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                <span>Apple / Outlook (.ics)</span>
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll to Explore Section */}
      <div className="w-full flex-shrink-0 flex flex-col items-center text-center z-10 pt-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.45, 0.9, 0.45] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-1 cursor-pointer select-none group"
          onClick={handleScrollDown}
        >
          <span className="text-[11px] uppercase font-sans-luxury tracking-[0.3em] font-semibold text-[#dfb15b] group-hover:text-white transition-colors">
            Scroll to Explore
          </span>
          {/* Chevron down icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-[#dfb15b] group-hover:translate-y-0.5 transition-transform"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
