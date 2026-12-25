import { motion } from 'framer-motion';
import { OrnateDivider } from './HeroSection';

const ceremonies = [
  {
    id: "muhurtham",
    title: "Mangala Muhurtham",
    subtitle: "The divine binding knot of three rounds under sacred chants.",
    date: "Sunday, 24 January 2027",
    time: "9:00 AM - 12:00 PM",
    venueName: "Shri Nandi Bhogeshwaran Temple",
    venueAddress: "Bangalore, Karnataka",
    googleMapsUrl: "https://maps.app.goo.gl/veKyVGdtjc3auwd97"
  },
  {
    id: "reception",
    title: "Reception",
    subtitle: "A celebratory gathering of love, blessings, and festive dining.",
    date: "Sunday, 24 January 2027",
    time: "12:00 PM onwards",
    venueName: "Nature Soul Resort",
    venueAddress: "Near Shri Nandi Bhogeshwaran Temple, Bangalore, Karnataka",
    googleMapsUrl: "https://maps.app.goo.gl/m3atTwVbDkRPhXpU9?g_st=aw"
  }
];

export default function WeddingCeremonies() {
  return (
    <section
      id="events_section"
      className="relative min-h-[100dvh] w-full flex flex-col items-center bg-[#150103] text-white py-24 px-6 md:px-12 overflow-hidden select-none"
    >
      {/* Background Overlays & rotating mandala line */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#120102] via-[#210205] to-[#140103]" />
        {/* Giant rotating mandala boundary */}
        <div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[120vw] h-[120vw] opacity-[0.015] border border-[#dfb15b] rounded-full pointer-events-none flex items-center justify-center animate-spin"
          style={{ animationDuration: '200s', willChange: 'transform' }}
        >
          <div className="w-[80%] h-[80%] border border-[#dfb15b] rounded-full" />
        </div>
        <div className="absolute top-1/3 left-1/3 w-[60vw] h-[60vw] bg-radial from-[#dfb15b]/4 to-transparent pointer-events-none filter blur-3xl animate-pulse" />
      </div>

      {/* Header */}
      <div className="relative w-full max-w-5xl z-10 flex flex-col items-center mb-20">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          style={{ willChange: 'transform, opacity' }}
          className="flex flex-col items-center text-center"
        >
          <div className="flex items-center gap-3 mb-2">
            <span className="h-[1px] w-6 bg-[#dfb15b]/30" />
            <span className="text-xs tracking-[0.3em] font-sans-luxury uppercase text-[#dfb15b]">
              Auspicious Schedule
            </span>
            <span className="h-[1px] w-6 bg-[#dfb15b]/30" />
          </div>
          <h2 className="text-4xl md:text-5xl font-serif-royal text-[#dfb15b] drop-shadow-[0_2px_10px_rgba(223,177,91,0.3)] pt-3">
            Wedding Ceremonies
          </h2>
          <OrnateDivider className="opacity-80" />
        </motion.div>
      </div>

      {/* Ceremonies Timeline */}
      <div className="relative w-full max-w-5xl z-10 px-4 md:px-8">
        {/* Central timeline bar */}
        <div className="absolute left-[24px] md:left-1/2 md:-translate-x-[0.75px] top-2 bottom-6 w-[1.5px] bg-gradient-to-b from-[#dfb15b]/45 via-[#dfb15b]/15 to-[#dfb15b]/45" />

        <div className="space-y-16 md:space-y-24">
          {ceremonies.map((c, i) => {
            const indexStr = String(i + 1).padStart(2, '0');
            const isLeft = i % 2 === 0;

            return (
              <div
                key={c.id}
                className={`relative w-full flex flex-col md:flex-row ${isLeft ? 'md:justify-start' : 'md:justify-end'}`}
              >
                {/* Timeline circle marker */}
                <span className="absolute left-[17px] md:left-1/2 md:-translate-x-1/2 top-1.5 md:top-2 w-3.5 h-3.5 rounded-full border-2 border-[#150103] bg-[#dfb15b] shadow-[0_0_8px_rgba(223,177,91,0.8)] z-10" />

                <motion.div
                  initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.8, ease: 'easeOut', delay: i * 0.05 }}
                  style={{ willChange: 'transform, opacity' }}
                  className={`relative pl-12 md:pl-0 w-full md:w-[calc(50%-32px)] flex flex-col items-start text-left
                    ${isLeft ? 'md:items-end md:text-right' : 'md:items-start md:text-left'}
                  `}
                >
                  <span className="text-[10px] md:text-xs font-sans-luxury font-semibold tracking-[0.3em] text-[#dfb15b]/80 uppercase">
                    Ceremony · {indexStr}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-serif-elegant text-[#fbf5df] mt-1.5 mb-1 font-medium tracking-wide">
                    {c.title}
                  </h3>
                  <p className={`text-sm md:text-base text-stone-300 italic font-quote my-2 py-0.5 leading-relaxed border-[#dfb15b]/45
                    ${isLeft ? 'border-l pl-3 md:border-l-0 md:border-r md:pl-0 md:pr-3' : 'border-l pl-3 md:border-l md:pl-3 md:pr-0'}
                  `}>
                    “{c.subtitle}”
                  </p>
                  
                  {/* Detailed event details */}
                  <div className={`mt-3.5 space-y-2.5 text-stone-200/90 text-sm md:text-base font-sans-luxury tracking-wide flex flex-col w-full
                    ${isLeft ? 'md:items-end' : 'md:items-start'}
                  `}>
                    {/* Date */}
                    <div className={`flex items-center gap-2.5 ${isLeft ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#dfb15b]/80 flex-shrink-0">
                        <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
                        <line x1="16" x2="16" y1="2" y2="6" />
                        <line x1="8" x2="8" y1="2" y2="6" />
                        <line x1="3" x2="21" y1="10" y2="10" />
                      </svg>
                      <span>{c.date}</span>
                    </div>

                    {/* Time */}
                    <div className={`flex items-center gap-2.5 ${isLeft ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#dfb15b]/80 flex-shrink-0">
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                      <span className="text-[#dfb15b] font-medium">{c.time}</span>
                    </div>

                    {/* Location */}
                    <div className={`flex items-start gap-2.5 ${isLeft ? 'md:flex-row-reverse md:text-right' : 'md:flex-row md:text-left'}`}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#dfb15b]/80 mt-1 flex-shrink-0">
                        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      <div className="flex flex-col">
                        <span className="font-semibold text-white">{c.venueName}</span>
                        <span className="text-xs text-stone-400 leading-tight mt-0.5">{c.venueAddress}</span>
                      </div>
                    </div>
                  </div>

                  {/* Google Map Link Button */}
                  <div className={`mt-6 flex w-full ${isLeft ? 'md:justify-end' : 'md:justify-start'}`}>
                    <a
                      href={c.googleMapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 text-[11px] md:text-xs tracking-widest font-sans-luxury font-medium border border-[#dfb15b]/30 hover:border-[#dfb15b]/82 bg-[#2c0407] hover:bg-[#dfb15b]/10 text-[#dfb15b] hover:text-white rounded-full transition-all duration-300"
                    >
                      <span>Google Map Location</span>
                      <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-80">
                        <path d="M15 3h6v6" />
                        <path d="M10 14 21 3" />
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      </svg>
                    </a>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
