import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// GOPURAM BACKGROUND IMAGES
const gopuramMobile = '/assets/gopuram_mobile.png';
const gopuramDesktop = '/assets/gopuram_desktop.png';

// Global audio control helper variables
let audioCtx = null;
let bgAudio = null;

export function playChimeSound() {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    const now = ctx.currentTime;
    const freqs = [587.33, 880, 1174.66, 1318.51, 1567.98]; // D5, A5, D6, E6, G6
    freqs.forEach((freq, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq + (Math.random() * 4 - 2), now + 1.5);
      const decayTime = 1.2 - index * 0.15;
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.15 / freqs.length, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + decayTime);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + decayTime + 0.1);
    });
  } catch (err) {
    console.warn('Chime synthesis failed:', err);
  }
}

export function playMusic() {
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    if (!bgAudio) {
      bgAudio = new Audio('/song.mp3');
      bgAudio.loop = true;
      bgAudio.volume = 0.5;
    }
    bgAudio.play().catch((err) => {
      console.warn('Audio play failed or blocked:', err);
    });
  } catch (err) {
    console.warn('Web Audio error:', err);
  }
}

export function pauseMusic() {
  if (bgAudio) {
    try {
      bgAudio.pause();
    } catch (err) {
      console.warn('Audio pause failed:', err);
    }
  }
}

// Particle Effect Component (Falling petals, jasmine flowers, sparkles, leaves)
function ParticleCanvas({ count = 45, interactive = true }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const animationFrameId = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? Math.min(count, 15) : count;

    const resizeCanvas = () => {
      if (!canvas || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };

    const resizeObserver = new ResizeObserver(() => {
      requestAnimationFrame(resizeCanvas);
    });

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }
    resizeCanvas();

    // Generate initial particles
    const createParticle = (width, height, isInitial = false) => {
      const rand = Math.random();
      let type = 'rose';
      if (rand > 0.7) type = 'jasmine';
      else if (rand > 0.85) type = 'sparkle';
      else if (rand > 0.95) type = 'leaf';

      return {
        id: Math.random(),
        x: Math.random() * width,
        y: isInitial ? Math.random() * height : -20,
        size: type === 'sparkle' ? Math.random() * 2 + 1 : Math.random() * 12 + 8,
        angle: Math.random() * 360,
        speedX: Math.random() * 0.6 - 0.3,
        speedY: type === 'sparkle' ? Math.random() * 0.3 + 0.2 : Math.random() * 1 + 0.5,
        rotSpeed: Math.random() * 0.015 - 0.0075,
        type,
        opacity: Math.random() * 0.4 + 0.3,
      };
    };

    const list = [];
    for (let i = 0; i < particleCount; i++) {
      list.push(createParticle(canvas.width, canvas.height, true));
    }
    particlesRef.current = list;

    // Mouse interactive effect: push particles away on hover
    const handlePointerMove = (e) => {
      if (isMobile || !interactive || !canvas) return;
      const rect = canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      particlesRef.current.forEach((p) => {
        const dx = p.x - mouseX;
        const dy = p.y - mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          const angle = Math.atan2(dy, dx);
          const force = (100 - dist) * 0.04;
          p.x += Math.cos(angle) * force;
          p.y += Math.sin(angle) * force;
        }
      });
    };

    if (!isMobile) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
    }

    let isVisible = true;
    const drawLoop = () => {
      if (!canvas || !ctx || !isVisible) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesRef.current.forEach((p) => {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.angle * Math.PI) / 180);
        ctx.globalAlpha = p.opacity;

        if (p.type === 'rose') {
          // Drawing rose petals
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.bezierCurveTo(-p.size / 2, -p.size / 2, -p.size, p.size / 3, 0, p.size);
          ctx.bezierCurveTo(p.size, p.size / 3, p.size / 2, -p.size / 2, 0, 0);

          const grad = ctx.createRadialGradient(-2, p.size / 3, 1, 0, p.size / 2, p.size);
          grad.addColorStop(0, '#e11d48');
          grad.addColorStop(0.5, '#be123c');
          grad.addColorStop(1, '#6b071a');
          ctx.fillStyle = grad;
          ctx.fill();
        } else if (p.type === 'jasmine') {
          // Drawing jasmine petals
          ctx.beginPath();
          for (let k = 0; k < 4; k++) {
            ctx.rotate((90 * Math.PI) / 180);
            ctx.ellipse(0, p.size / 2.5, p.size / 4, p.size / 2.5, 0, 0, Math.PI * 2);
          }
          const grad = ctx.createRadialGradient(0, 0, p.size / 8, 0, 0, p.size);
          grad.addColorStop(0, '#fefcbf');
          grad.addColorStop(0.3, '#ffffff');
          grad.addColorStop(1, '#f7f4eb');
          ctx.fillStyle = grad;
          ctx.fill();
        } else if (p.type === 'sparkle') {
          // Drawing golden star sparkles
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size);
          grad.addColorStop(0, '#ffffff');
          grad.addColorStop(0.3, '#fbf5df');
          grad.addColorStop(1, 'rgba(223, 177, 91, 0)');
          ctx.fillStyle = grad;
          ctx.fill();
        } else if (p.type === 'leaf') {
          // Drawing green leaves
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.quadraticCurveTo(-p.size / 2, p.size / 2, 0, p.size);
          ctx.quadraticCurveTo(p.size / 2, p.size / 2, 0, 0);
          const grad = ctx.createLinearGradient(0, 0, 0, p.size);
          grad.addColorStop(0, '#0db362');
          grad.addColorStop(1, '#063c27');
          ctx.fillStyle = grad;
          ctx.fill();
        }

        ctx.restore();

        // Update particle physics
        p.x += p.speedX;
        p.y += p.speedY;
        p.angle += p.rotSpeed * 10;

        // Reset particle if off bottom screen
        if (p.y > canvas.height + 20) {
          Object.assign(p, createParticle(canvas.width, canvas.height, false));
        }

        // Loop horizontally
        if (p.x < -20) p.x = canvas.width + 10;
        if (p.x > canvas.width + 20) p.x = -10;
      });

      animationFrameId.current = requestAnimationFrame(drawLoop);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          if (!animationFrameId.current) drawLoop();
        } else {
          if (animationFrameId.current) {
            cancelAnimationFrame(animationFrameId.current);
            animationFrameId.current = null;
          }
        }
      },
      { threshold: 0.01 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    drawLoop();

    return () => {
      resizeObserver.disconnect();
      observer.disconnect();
      if (!isMobile) {
        window.removeEventListener('pointermove', handlePointerMove);
      }
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [count, interactive]);

  return (
    <div id="particles_container" ref={containerRef} className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
      <canvas id="particles_canvas" ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}

// Lock Screen / Intro Screen Component
export default function IntroScreen({ onUnlock }) {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [layoutMode, setLayoutMode] = useState('desktop');

  useEffect(() => {
    const checkViewport = () => {
      setLayoutMode(window.innerWidth < 768 ? 'mobile' : 'desktop');
    };
    checkViewport();
    window.addEventListener('resize', checkViewport);
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  const handleUnlock = () => {
    if (isUnlocked) return;
    setIsUnlocked(true);
    // Play chime sound effect
    playChimeSound();
    // Play music after a short delay
    setTimeout(() => {
      playMusic();
    }, 500);
    // Trigger callback to mount main page after entry animations
    setTimeout(() => {
      onUnlock();
    }, 2200);
  };

  return (
    <motion.div
      id="intro_screen_container"
      className="fixed inset-0 h-screen w-screen z-50 overflow-hidden bg-black select-none"
      initial={{ clipPath: 'circle(150% at 50% 75%)' }}
      exit={{ clipPath: 'circle(0% at 50% 75%)', opacity: 0 }}
      transition={{ duration: 1.6, ease: [0.76, 0, 0.24, 1] }}
    >
      {/* Background Gopuram Image */}
      <motion.div
        id="cinematic_background_gopuram"
        className="absolute inset-0 w-full h-full"
        style={{ willChange: 'transform, opacity' }}
        initial={{ scale: 1.02 }}
        animate={{ scale: isUnlocked ? 1.09 : 1.03, opacity: isUnlocked ? 0 : 1 }}
        transition={{ duration: isUnlocked ? 2.2 : 20, ease: 'easeInOut', repeat: isUnlocked ? 0 : Infinity, repeatType: 'mirror' }}
      >
        <img
          src={layoutMode === 'mobile' ? gopuramMobile : gopuramDesktop}
          alt="Royal Tamil Gopuram Landscape"
          className="w-full h-full object-cover pointer-events-none"
          referrerPolicy="no-referrer"
        />
        {/* Ornate Vignette gradients */}
        <div id="golden_traditional_vignette" className="absolute inset-0 bg-gradient-to-t from-[#2c0408]/90 via-[#320308]/20 to-black/50" />
        <div id="warm_sunrise_glow" className="absolute inset-x-0 bottom-1/4 h-1/3 bg-radial from-[#dfb15b]/20 via-transparent to-transparent pointer-events-none filter blur-xl animate-pulse" />
      </motion.div>

      {/* Atmospheric Cloud Overlays */}
      {layoutMode !== 'mobile' && (
        <div id="atmospheric_overlay" className="absolute inset-0 pointer-events-none z-10 mix-blend-screen opacity-40">
          <motion.div
            id="cloud_1"
            className="absolute w-[200vw] h-[50vh] bg-radial from-white/10 to-transparent blur-3xl"
            style={{ top: '10%', willChange: 'transform' }}
            animate={{ x: ['-50%', '0%'] }}
            transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
          />
          <motion.div
            id="cloud_2"
            className="absolute w-[200vw] h-[40vh] bg-radial from-[#dfb15b]/5 to-transparent blur-3xl"
            style={{ bottom: '20%', willChange: 'transform' }}
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
          />
        </div>
      )}

      {/* Decorative Falling Particles */}
      <ParticleCanvas count={layoutMode === 'mobile' ? 25 : 55} interactive={!isUnlocked} />

      {/* Header greetings */}
      <div id="greetings_header" className="absolute top-12 inset-x-0 flex flex-col items-center justify-center text-center z-20 px-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.3 }}
          className="flex flex-col items-center gap-2"
        >
          <div className="flex items-center gap-3 mb-1">
            <span className="h-[1px] w-8 bg-gradient-to-r from-transparent to-[#dfb15b]" />
            <span className="text-[#dfb15b]/60 text-[8px] font-sans-luxury tracking-[0.5em] uppercase">Sacred Union</span>
            <span className="h-[1px] w-8 bg-gradient-to-l from-transparent to-[#dfb15b]" />
          </div>
          <span className="text-[#dfb15b] text-lg md:text-2xl tracking-[0.15em] font-serif-royal drop-shadow-[0_2px_8px_rgba(223,177,91,0.4)]">
            शुभ विवाह
          </span>
        </motion.div>
      </div>

      {/* Royal Wax Seal Click Area */}
      <div id="interactive_wax_seal_area" className="absolute bottom-20 inset-x-0 flex flex-col items-center justify-center z-30 px-6 text-center">
        <div className="relative flex items-center justify-center">
          <AnimatePresence>
            {!isUnlocked && (
              <>
                {/* Pulsing ring behind the seal */}
                <motion.div
                  id="wax_seal_corona"
                  className="absolute w-44 h-44 rounded-full bg-radial from-[#dfb15b]/25 via-transparent to-transparent -z-10 pointer-events-none"
                  animate={{ scale: [0.95, 1.15, 0.95], opacity: [0.6, 0.9, 0.6] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.div
                  className="absolute w-36 h-36 border border-[#dfb15b]/20 border-dashed rounded-full pointer-events-none"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                />
              </>
            )}
          </AnimatePresence>

          {/* Golden burst animation when unlocked */}
          <AnimatePresence>
            {isUnlocked && (
              <motion.div
                id="unlocked_golden_burst"
                className="absolute w-[400vmax] h-[400vmax] rounded-full bg-gradient-to-r from-[#dfb15b]/80 via-[#fbf5df] to-[#dfb15b]/90 -z-20 pointer-events-none mix-blend-screen"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 2, ease: 'easeOut' }}
              />
            )}
          </AnimatePresence>

          {/* Grand Ganesha Wax Seal Button */}
          <motion.button
            id="grand_ganesha_wax_seal"
            onClick={handleUnlock}
            disabled={isUnlocked}
            aria-label="Crack royal wax seal"
            className="group relative cursor-pointer outline-none select-none touch-manipulation focus:scale-105 active:scale-95 transition-transform duration-300"
            animate={
              isUnlocked
                ? {
                    scale: [1, 0.93, 2.5],
                    rotate: [0, -12, 12, -6, 6, 0],
                    opacity: [1, 1, 0],
                    filter: [
                      'drop-shadow(0 0 10px rgba(223,177,91,0.5))',
                      'drop-shadow(0 0 50px rgba(251,245,223,1))',
                      'drop-shadow(0 0 5px rgba(0,0,0,0))',
                    ],
                  }
                : { y: [0, -4, 0] }
            }
            transition={
              isUnlocked
                ? {
                    scale: { duration: 1.8, ease: 'linear' },
                    rotate: { duration: 0.6, ease: 'easeInOut' },
                    opacity: { duration: 1.8, delay: 0.2, ease: 'easeIn' },
                    filter: { duration: 1.8, ease: 'linear' },
                  }
                : { y: { duration: 4, repeat: Infinity, ease: 'easeInOut' } }
            }
          >
            {/* Ornate Wax Seal Shape */}
            <div
              className={`w-28 h-28 md:w-32 md:h-32 rounded-[52%_48%_55%_45%_/_48%_52%_45%_55%] p-2 relative flex items-center justify-center select-none
                          bg-gradient-to-br from-[#800b14] via-[#540c14] to-[#2c0408]
                          shadow-[inset_2px_2px_8px_rgba(255,255,255,0.2),_inset_-2px_-2px_8px_rgba(0,0,0,0.6),_0_10px_25px_rgba(0,0,0,0.6),_0_0_15px_rgba(84,12,20,0.4)]
                          border border-[#a81c28]/40 overflow-hidden transform group-hover:rotate-6 transition-transform duration-500`}
            >
              {/* Highlight flare */}
              <div className="absolute top-1 left-2 w-16 h-12 rounded-[50%] bg-gradient-to-b from-white/15 to-transparent filter blur-[1px] -rotate-12 pointer-events-none" />
              {/* Dotted Gold Ring inside */}
              <div className="absolute inset-2 border border-dashed border-[#dfb15b]/25 rounded-full pointer-events-none opacity-45" />

              {/* Ganesha Centerpiece */}
              <div
                className={`w-[84%] h-[84%] rounded-full bg-gradient-to-tl from-[#4a0209] via-[#6e0d16] to-[#8c1822] 
                            flex items-center justify-center relative shadow-[inset_1px_1px_4px_rgba(0,0,0,0.8),_1px_1px_3px_rgba(255,255,255,0.1)]`}
              >
                <svg
                  viewBox="0 0 100 100"
                  className="w-[74%] h-[74%] fill-none text-[#dfb15b] filter drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]"
                >
                  <defs>
                    <linearGradient id="gold-metallic" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#dfb15b" />
                      <stop offset="35%" stopColor="#fbf5df" />
                      <stop offset="65%" stopColor="#b38428" />
                      <stop offset="100%" stopColor="#dfb15b" />
                    </linearGradient>
                    <radialGradient id="gold-glow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#fbf5df" stopOpacity="1" />
                      <stop offset="100%" stopColor="#b38428" stopOpacity="0.1" />
                    </radialGradient>
                  </defs>

                  <circle cx="50" cy="50" r="43" fill="url(#gold-glow)" opacity="0.12" />

                  {/* Gopuram top silhouette */}
                  <path d="M 50 12 L 44 26 L 56 26 Z" fill="url(#gold-metallic)" stroke="url(#gold-metallic)" strokeWidth="1.5" strokeLinejoin="round" />
                  <line x1="43" y1="20" x2="57" y2="20" stroke="url(#gold-metallic)" strokeWidth="1" />
                  <circle cx="50" cy="11" r="2" fill="url(#gold-metallic)" />

                  {/* Ganesha Ears */}
                  <path d="M 44 26 C 30 24, 25 36, 42 42" stroke="url(#gold-metallic)" strokeWidth="2" strokeLinecap="round" />
                  <path d="M 56 26 C 70 24, 75 36, 58 42" stroke="url(#gold-metallic)" strokeWidth="2" strokeLinecap="round" />

                  {/* Crown forehead line */}
                  <path d="M 50 26 L 50 33" stroke="url(#gold-metallic)" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M 47 28 L 53 28" stroke="url(#gold-metallic)" strokeWidth="1" />

                  {/* Ganesha Face & Trunk */}
                  <path d="M 50 31 C 41 33, 41 50, 47 52 C 51 53, 58 48, 59 55 C 60 62, 45 68, 42 63" stroke="url(#gold-metallic)" strokeWidth="3" strokeLinecap="round" fill="none" />
                  <path d="M 40 64 C 38 64, 38 61, 40 60 C 42 61, 42 64, 40 64 Z" fill="url(#gold-metallic)" />

                  {/* Ganesha Eyes */}
                  <path d="M 45 40 L 41 41" stroke="url(#gold-metallic)" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M 55 40 L 60 41" stroke="url(#gold-metallic)" strokeWidth="1.5" strokeLinecap="round" />

                  {/* Ganesha Belly boundary */}
                  <path d="M 33 55 C 25 65, 32 78, 50 78 C 68 78, 75 65, 67 55" stroke="url(#gold-metallic)" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                  <path d="M 38 52 C 45 60, 55 64, 66 70" stroke="url(#gold-metallic)" strokeWidth="1" strokeDasharray="1 1.5" fill="none" />
                </svg>
              </div>

              {/* Pulsing overlay */}
              <div className="absolute inset-0 bg-radial from-transparent via-[#dfb15b]/5 to-transparent animate-pulse rounded-full pointer-events-none" />
            </div>

            {/* Hover shadow ring */}
            <div className="absolute inset-0 rounded-full bg-radial from-[#dfb15b]/10 to-transparent scale-125 filter blur-sm group-hover:scale-150 transition-transform duration-500 pointer-events-none" />
          </motion.button>
        </div>

        {/* Lock Screen Action prompt */}
        <motion.div
          animate={isUnlocked ? { opacity: 0, scale: 0.95 } : { opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mt-6 flex flex-col items-center gap-3"
        >
          <p className="text-[#dfb15b] text-[10px] md:text-xs tracking-[0.45em] font-sans-luxury uppercase font-semibold animate-pulse">
            Tap to Open the Invitation
          </p>
          <div className="flex items-center gap-2">
            <span className="h-[1px] w-8 bg-gradient-to-r from-transparent to-[#dfb15b]/60" />
            <span className="text-[#dfb15b]/40 text-[8px]">✦</span>
            <span className="h-[1px] w-8 bg-gradient-to-l from-transparent to-[#dfb15b]/60" />
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
