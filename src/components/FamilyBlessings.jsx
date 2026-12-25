import { motion } from 'framer-motion';
import { OrnateDivider } from './HeroSection';

export default function FamilyBlessings() {
  return (
    <section
      id="parents_section"
      className="relative min-h-[100dvh] w-full flex flex-col justify-center items-center bg-[#01140d] text-white py-24 px-6 md:px-12 overflow-hidden select-none"
    >
      {/* Background Gradients */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#011810]/95 via-[#023321] to-[#01140d]" />
        {/* Border accents */}
        <div className="absolute top-0 bottom-0 left-0 w-2 md:w-4 bg-gradient-to-b from-[#dfb15b]/20 to-[#dfb15b]/40 opacity-30 border-r border-[#dfb15b]/20 pointer-events-none" />
        <div className="absolute top-0 bottom-0 right-0 w-2 md:w-4 bg-gradient-to-b from-[#dfb15b]/20 to-[#dfb15b]/40 opacity-30 border-l border-[#dfb15b]/20 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[70vh] bg-radial from-[#dfb15b]/5 via-transparent to-transparent pointer-events-none filter blur-3xl" />
      </div>

      <div className="relative w-full max-w-5xl z-10 flex flex-col items-center">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1.2 }}
          style={{ willChange: 'transform, opacity' }}
          className="flex flex-col items-center mb-10 text-center"
        >
          <div className="flex items-center gap-3 mb-2">
            <span className="h-[1px] w-6 bg-[#dfb15b]/30" />
            <span className="text-xs tracking-[0.3em] font-sans-luxury uppercase text-[#dfb15b]">
              Mangala Shubh
            </span>
            <span className="h-[1px] w-6 bg-[#dfb15b]/30" />
          </div>
          <h2 className="text-4xl md:text-6xl font-calligraphy text-[#dfb15b] drop-shadow-[0_2px_12px_rgba(223,177,91,0.4)] pt-4">
            Family & Blessings
          </h2>
          <OrnateDivider className="opacity-80" />
        </motion.div>

        {/* Ancestral description and columns */}
        <div className="w-full flex flex-col items-center text-center">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.85 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            style={{ willChange: 'transform, opacity' }}
            className="text-[11px] md:text-xs tracking-[0.3em] sm:tracking-[0.4em] uppercase text-[#dfb15b]/90 font-sans-luxury mb-12 font-semibold"
          >
            ✦ &nbsp; With the divine blessings of our ancestors &nbsp; ✦
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-8 w-full max-w-4xl relative mb-16 px-4">
            {/* Desktop Divider line */}
            <div className="hidden md:block absolute left-1/2 top-4 bottom-4 w-[1px] bg-gradient-to-b from-[#dfb15b]/10 via-[#dfb15b]/35 to-[#dfb15b]/10 -translate-x-1/2" />

            {/* Bride's Parents (Left Column) */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.1 }}
              style={{ willChange: 'transform, opacity' }}
              className="flex flex-col items-center"
            >
              <div className="w-10 h-10 rounded-full border border-[#dfb15b]/30 flex items-center justify-center mb-6 text-[#dfb15b] opacity-80 backdrop-blur-sm shadow-[0_4px_10px_rgba(0,0,0,0.3)]">
                <span className="font-serif-royal text-sm font-semibold">B</span>
              </div>
              <h3 className="text-xl md:text-2xl font-serif-elegant font-medium tracking-wide text-[#fbf5df]">
                Mr. Abanikanta Pal &amp; Mrs. Susama M. Pal
              </h3>
              <p className="text-[10px] md:text-xs tracking-[0.25em] font-sans-luxury text-[#dfb15b] uppercase mt-2 font-semibold">
                Parents of the Bride
              </p>
              <div className="h-[1px] w-12 bg-[#dfb15b]/30 my-4" />
              <p className="text-sm md:text-base text-[#faf6f0]/70 italic font-body max-w-xs leading-relaxed tracking-wider">
                Tracing ancestral roots from Odisha, offering their cherished daughter under pure love and divine warmth.
              </p>
            </motion.div>

            {/* Groom's Parents (Right Column) */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.2 }}
              style={{ willChange: 'transform, opacity' }}
              className="flex flex-col items-center"
            >
              <div className="w-10 h-10 rounded-full border border-[#dfb15b]/30 flex items-center justify-center mb-6 text-[#dfb15b] opacity-80 backdrop-blur-sm shadow-[0_4px_10px_rgba(0,0,0,0.3)]">
                <span className="font-serif-royal text-sm font-semibold">G</span>
              </div>
              <h3 className="text-xl md:text-2xl font-serif-elegant font-medium tracking-wide text-[#fbf5df]">
                Mr. Jawaharshah Fdo &amp; Mrs. Sahaya Yogarani
              </h3>
              <p className="text-[10px] md:text-xs tracking-[0.25em] font-sans-luxury text-[#dfb15b] uppercase mt-2 font-semibold">
                Parents of the Groom
              </p>
              <div className="h-[1px] w-12 bg-[#dfb15b]/30 my-4" />
              <p className="text-sm md:text-base text-[#faf6f0]/70 italic font-body max-w-xs leading-relaxed tracking-wider">
                Tracing ancestral roots from Tuticorin, seeking to unite two grand families with ancient traditional virtues.
              </p>
            </motion.div>
          </div>

          {/* Invitation text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.3 }}
            style={{ willChange: 'transform, opacity' }}
            className="flex flex-col items-center max-w-2xl px-4"
          >
            <p className="text-[#dfb15b] font-quote text-xl md:text-3xl italic tracking-wide drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)]">
              cordially request the honour of your esteemed presence
            </p>
            <p className="text-[#fbf5df]/90 font-sans-luxury text-[10px] md:text-xs tracking-[0.3em] uppercase font-semibold mt-3">
              to celebrate the auspicious wedding of their beloved children
            </p>
            <OrnateDivider className="opacity-70 !my-4" />
            <div className="mt-6 flex flex-col md:flex-row items-center gap-2 md:gap-6">
              <span className="text-2xl md:text-4xl font-serif-royal font-bold text-[#fbf5df] tracking-widest">
                SWAGATIKA
              </span>
              <span className="text-[#dfb15b] font-serif-elegant italic text-xl md:text-2xl">
                &
              </span>
              <span className="text-2xl md:text-4xl font-serif-royal font-bold text-[#fbf5df] tracking-widest">
                ALBERT
              </span>
            </div>
            <p className="text-xs md:text-sm text-[#faf6f0]/60 font-sans-luxury tracking-[0.2em] uppercase mt-10">
              Bangalore • Sunday
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
