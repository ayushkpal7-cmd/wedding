import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { OrnateDivider } from './HeroSection';

const AKSHATHAI_COLORS = ["#ffbc00", "#ffa600", "#ffc700", "#ffd700", "#ff9d00", "#ffd94a", "#ffa000"];
const GOLD_DUST_COLORS = ["#fbbf24", "#f59e0b", "#fef08a", "#fffbeb", "#fcd34d"];
const JASMINE_COLORS = ["#fafaf9", "#f5f5f4", "#fffdf5", "#fafaf6"];

function spawnTrailParticles(list, x, y) {
  for (let i = 0; i < 3; i++) {
    list.push({
      x,
      y,
      vx: (Math.random() - 0.5) * 3,
      vy: (Math.random() - 0.5) * 3 - 0.5,
      size: Math.random() * 2 + 1,
      color: GOLD_DUST_COLORS[Math.floor(Math.random() * GOLD_DUST_COLORS.length)],
      alpha: 1,
      decay: Math.random() * 0.04 + 0.02,
    });
  }
}

// Circular Scratch Card Child Component
function ScratchCard({ label, value, isScratched, onScratched }) {
  const canvasRef = useRef(null);
  const isDrawing = useRef(false);
  const isScratchedRef = useRef(isScratched);
  const strokeCount = useRef(0);

  const trailCanvasRef = useRef(null);
  const trailParticles = useRef([]);
  const animFrame = useRef(null);

  useEffect(() => {
    isScratchedRef.current = isScratched;
  }, [isScratched]);

  const startTrailLoop = useCallback(() => {
    if (animFrame.current) return;
    const update = () => {
      const canvas = trailCanvasRef.current;
      if (!canvas) {
        animFrame.current = null;
        return;
      }
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        animFrame.current = null;
        return;
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const parts = trailParticles.current;
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.04; // small gravity
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          parts.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        // Extra premium shimmer
        if (Math.random() > 0.8) {
          ctx.strokeStyle = '#fff';
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(p.x - p.size * 1.5, p.y);
          ctx.lineTo(p.x + p.size * 1.5, p.y);
          ctx.moveTo(p.x, p.y - p.size * 1.5);
          ctx.lineTo(p.x, p.y + p.size * 1.5);
          ctx.stroke();
        }
        ctx.restore();
      }

      if (parts.length > 0 || isDrawing.current) {
        animFrame.current = requestAnimationFrame(update);
      } else {
        animFrame.current = null;
      }
    };
    animFrame.current = requestAnimationFrame(update);
  }, []);

  // Set up canvas overlay
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const size = 180;
    canvas.width = size;
    canvas.height = size;

    const tCanvas = trailCanvasRef.current;
    if (tCanvas) {
      tCanvas.width = size;
      tCanvas.height = size;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (isScratched) {
      ctx.clearRect(0, 0, size, size);
      return;
    }

    ctx.save();
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size / 2 - 2, 0, Math.PI * 2);
    ctx.clip();

    // Metallic gold radial gradient
    const grad = ctx.createRadialGradient(size / 2 - 15, size / 2 - 15, 8, size / 2, size / 2, size / 2);
    grad.addColorStop(0, '#fffdf5');
    grad.addColorStop(0.2, '#fbf5df');
    grad.addColorStop(0.5, '#dfb15b');
    grad.addColorStop(0.85, '#b88c32');
    grad.addColorStop(1, '#8e6b1e');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    // Draw random gold sparkle speckles
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    for (let i = 0; i < 40; i++) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      const r = Math.random() * 2 + 0.8;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = 'rgba(251, 245, 223, 0.6)';
    for (let i = 0; i < 40; i++) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      const r = Math.random() * 2.5 + 0.5;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = 'rgba(184, 140, 50, 0.4)';
    for (let i = 0; i < 30; i++) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      const r = Math.random() * 2.5 + 0.5;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Traditional four-point star sparkles
    for (let i = 0; i < 15; i++) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      const len = Math.random() * 4 + 2;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.95)';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(x - len, y);
      ctx.lineTo(x + len, y);
      ctx.moveTo(x, y - len);
      ctx.lineTo(x, y + len);
      ctx.stroke();
    }

    ctx.restore();
  }, [isScratched]);

  const getCoordinates = useCallback((e) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: ((clientX - rect.left) / rect.width) * canvas.width,
      y: ((clientY - rect.top) / rect.height) * canvas.height,
    };
  }, []);

  // Check if foil is sufficiently scratched off
  const checkFoilRatio = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || isScratchedRef.current) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    try {
      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let total = 0;
      let transparent = 0;
      // sample every 4th pixel's alpha channel to save processing
      for (let i = 3; i < imgData.length; i += 16) {
        total++;
        if (imgData[i] === 0) {
          transparent++;
        }
      }
      // If > 30% is scratched, unlock completely
      if (transparent / total > 0.3) {
        isScratchedRef.current = true;
        onScratched();
      }
    } catch (err) {
      console.warn('Foil check error:', err);
    }
  }, [onScratched]);

  const handleDraw = useCallback((e) => {
    if (!isDrawing.current || isScratchedRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const pos = getCoordinates(e);

    // Scratch off overlay
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 18, 0, Math.PI * 2);
    ctx.fill();

    // Spawn glitter particles
    if (trailCanvasRef.current) {
      spawnTrailParticles(trailParticles.current, pos.x, pos.y);
      startTrailLoop();
    }

    strokeCount.current += 1;
    if (strokeCount.current % 10 === 0) {
      checkFoilRatio();
    }
  }, [getCoordinates, startTrailLoop, checkFoilRatio]);

  const handleDrawStart = useCallback((e) => {
    if (isScratchedRef.current) return;
    isDrawing.current = true;
    handleDraw(e);
  }, [handleDraw]);

  const handleDrawEnd = useCallback(() => {
    if (isDrawing.current) {
      isDrawing.current = false;
      checkFoilRatio();
    }
  }, [checkFoilRatio]);

  // Touch handlers
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || isScratched) return;

    const onTouchStart = (e) => {
      if (isScratchedRef.current) return;
      isDrawing.current = true;
      if (e.cancelable) e.preventDefault();
      handleDraw(e);
    };

    const onTouchMove = (e) => {
      if (!isDrawing.current || isScratchedRef.current) return;
      if (e.cancelable) e.preventDefault();
      handleDraw(e);
    };

    const onTouchEnd = () => {
      if (isDrawing.current) {
        isDrawing.current = false;
        checkFoilRatio();
      }
    };

    canvas.addEventListener('touchstart', onTouchStart, { passive: false });
    canvas.addEventListener('touchmove', onTouchMove, { passive: false });
    canvas.addEventListener('touchend', onTouchEnd, { passive: true });

    return () => {
      canvas.removeEventListener('touchstart', onTouchStart);
      canvas.removeEventListener('touchmove', onTouchMove);
      canvas.removeEventListener('touchend', onTouchEnd);
    };
  }, [isScratched, handleDraw, checkFoilRatio]);

  return (
    <div className="flex flex-col items-center" id={`scratch-circle-parent-${label}`}>
      <div className="w-[118px] h-[118px] sm:w-[130px] sm:h-[130px] md:w-44 md:h-44 lg:w-48 lg:h-48 rounded-full p-[3px] bg-gradient-to-br from-[#dfb15b] via-[#043321] to-[#b38428] relative flex items-center justify-center shadow-[0_8px_20px_rgba(0,0,0,0.6)] group overflow-hidden">
        {/* Underneath value display */}
        <div className="w-full h-full rounded-full bg-gradient-to-br from-[#021f14] to-[#01140d] flex flex-col items-center justify-center p-2 text-center">
          <div className="absolute inset-1.5 sm:inset-2 border border-[#dfb15b]/15 rounded-full pointer-events-none" />
          {/* Small star icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-3.5 h-3.5 text-[#dfb15b]/40 mb-1 animate-pulse hidden sm:block"
          >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
          <motion.span
            key={value}
            className="text-2xl sm:text-3xl md:text-4xl font-bold font-serif-royal text-[#fbf5df] tracking-wider drop-shadow-[0_2px_8px_rgba(223,177,91,0.35)]"
            initial={{ scale: 0.84, opacity: 0.6 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            {value.toString().padStart(2, '0')}
          </motion.span>
          <span className="text-[10px] sm:text-[11px] md:text-xs font-sans-luxury tracking-[0.18em] sm:tracking-[0.2em] text-[#dfb15b] font-medium mt-1">
            {label}
          </span>
        </div>

        {/* Scratchable Canvas overlay */}
        <AnimatePresence>
          {!isScratched && (
            <>
              <motion.canvas
                ref={canvasRef}
                onMouseDown={handleDrawStart}
                onMouseMove={handleDraw}
                onMouseUp={handleDrawEnd}
                onMouseLeave={handleDrawEnd}
                exit={{ opacity: 0, scale: 0.8, y: 15 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="absolute inset-[3px] rounded-full z-10 cursor-crosshair touch-none select-none w-[calc(100%-6px)] h-[calc(100%-6px)]"
              />
              <canvas
                ref={trailCanvasRef}
                className="absolute inset-[3px] rounded-full z-20 pointer-events-none w-[calc(100%-6px)] h-[calc(100%-6px)]"
              />
            </>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// Main Countdown Component
export default function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isWeddingDay, setIsWeddingDay] = useState(false);
  const [scratched, setScratched] = useState({
    days: false,
    hours: false,
    minutes: false,
    seconds: false,
  });
  const scratchedRef = useRef({
    days: false,
    hours: false,
    minutes: false,
    seconds: false,
  });
  const hasCelebratedRef = useRef(false);

  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const animationFrameId = useRef(null);
  const spriteCanvasRef = useRef(null);
  const spriteLoaded = useRef(false);

  const targetDate = '2027-01-24T09:00:00+05:30'; // Target wedding date (IST)

  // Time ticks
  useEffect(() => {
    const tick = () => {
      const now = new Date().getTime();
      const difference = new Date(targetDate).getTime() - now;
      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        setIsWeddingDay(true);
        return;
      }
      setIsWeddingDay(false);
      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);
      setTimeLeft({ days, hours, minutes, seconds });
    };

    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);

  // Set up particle system sprite canvas for rendering akshathai, gold dust and jasmine
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const sprite = document.createElement('canvas');
    sprite.width = 512;
    sprite.height = 192;
    const sCtx = sprite.getContext('2d');

    if (sCtx) {
      // Draw Akshathai colors (yellow grains)
      AKSHATHAI_COLORS.forEach((color, i) => {
        sCtx.save();
        sCtx.translate(i * 64 + 32, 32);
        sCtx.fillStyle = color;
        const w = 14;
        const h = 14 * 2.3;
        sCtx.beginPath();
        sCtx.moveTo(0, -h / 2);
        sCtx.quadraticCurveTo(w / 2, 0, 0, h / 2);
        sCtx.quadraticCurveTo(-w / 2, 0, 0, -h / 2);
        sCtx.fill();
        sCtx.strokeStyle = 'rgba(253, 224, 71, 0.65)';
        sCtx.lineWidth = 2;
        sCtx.stroke();
        sCtx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
        sCtx.lineWidth = 1.2;
        sCtx.beginPath();
        sCtx.moveTo(0, -h / 2 + 2);
        sCtx.quadraticCurveTo(-w / 4, 0, 0, h / 2 - 2);
        sCtx.stroke();
        sCtx.restore();
      });

      // Draw Gold Dust sparkles
      GOLD_DUST_COLORS.forEach((color, i) => {
        sCtx.save();
        sCtx.translate(i * 64 + 32, 96);
        const radius = 8;
        const grad = sCtx.createRadialGradient(0, 0, 0, 0, 0, radius * 2.5);
        grad.addColorStop(0, 'rgba(253, 224, 71, 0.95)');
        grad.addColorStop(0.35, 'rgba(245, 158, 11, 0.55)');
        grad.addColorStop(1, 'rgba(245, 158, 11, 0)');
        sCtx.fillStyle = grad;
        sCtx.beginPath();
        sCtx.arc(0, 0, radius * 2.5, 0, Math.PI * 2);
        sCtx.fill();

        sCtx.strokeStyle = '#fffbeb';
        sCtx.lineWidth = 1;
        const lineLen = radius * 1.5;
        sCtx.beginPath();
        sCtx.moveTo(-lineLen, 0);
        sCtx.lineTo(lineLen, 0);
        sCtx.moveTo(0, -lineLen);
        sCtx.lineTo(0, lineLen);
        sCtx.stroke();
        sCtx.restore();
      });

      // Draw Jasmine flower petals
      JASMINE_COLORS.forEach((color, i) => {
        sCtx.save();
        sCtx.translate(i * 64 + 32, 160);
        sCtx.fillStyle = color;
        const size = 10;
        sCtx.beginPath();
        sCtx.moveTo(0, -size);
        sCtx.bezierCurveTo(size * 1.1, -size * 0.5, size * 0.6, size * 1.1, 0, size);
        sCtx.bezierCurveTo(-size * 0.6, size * 1.1, -size * 1.1, -size * 0.5, 0, -size);
        sCtx.fill();
        sCtx.restore();
      });

      spriteCanvasRef.current = sprite;
      spriteLoaded.current = true;
    }

    const resizeCanvas = () => {
      if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    let isIntersecting = true;
    const updatePhysicsLoop = () => {
      if (!canvas || !ctx) return;
      const list = particlesRef.current;

      if (!isIntersecting && list.length === 0) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        if (animationFrameId.current) {
          cancelAnimationFrame(animationFrameId.current);
          animationFrameId.current = null;
        }
        return;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
        p.vx *= p.friction;
        p.vy *= p.friction;
        p.vy += p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.angle += p.spin;
        p.phase += 0.07;

        if (p.type === 'gold_dust') {
          p.x += Math.sin(p.phase + p.id) * 0.35;
          p.opacity -= 0.0022;
        } else if (p.type === 'jasmine') {
          p.x += Math.sin(p.phase + p.id) * 0.45;
          p.opacity -= 0.0035;
        } else {
          p.opacity -= 0.0042;
        }

        if (p.opacity <= 0 || p.y > canvas.height + 40) {
          list.splice(i, 1);
          continue;
        }

        const sprite = spriteCanvasRef.current;
        if (sprite) {
          ctx.save();
          ctx.translate(p.x, p.y);

          if (p.type === 'akshathai') {
            ctx.rotate((p.angle * Math.PI) / 180);
            ctx.globalAlpha = p.opacity;
            const colorIdx = AKSHATHAI_COLORS.indexOf(p.color);
            const sourceX = (colorIdx >= 0 ? colorIdx : 0) * 64;
            const sz = p.size * 4.57;
            ctx.drawImage(sprite, sourceX, 0, 64, 64, -sz / 2, -sz / 2, sz, sz);
          } else if (p.type === 'gold_dust') {
            ctx.globalAlpha = p.opacity * (0.55 + 0.45 * Math.sin(p.phase));
            const colorIdx = GOLD_DUST_COLORS.indexOf(p.color);
            const sourceX = (colorIdx >= 0 ? colorIdx : 0) * 64;
            const sz = p.size * 8;
            ctx.drawImage(sprite, sourceX, 64, 64, 64, -sz / 2, -sz / 2, sz, sz);
          } else if (p.type === 'jasmine') {
            ctx.rotate((p.angle * Math.PI) / 180);
            ctx.globalAlpha = p.opacity;
            const colorIdx = JASMINE_COLORS.indexOf(p.color);
            const sourceX = (colorIdx >= 0 ? colorIdx : 0) * 64;
            const sz = p.size * 6.4;
            ctx.drawImage(sprite, sourceX, 128, 64, 64, -sz / 2, -sz / 2, sz, sz);
          }
          ctx.restore();
        }
      }

      animationFrameId.current = requestAnimationFrame(updatePhysicsLoop);
    };

    const intersectObserver = new IntersectionObserver(
      ([entry]) => {
        isIntersecting = entry.isIntersecting;
        if (isIntersecting) {
          if (!animationFrameId.current) updatePhysicsLoop();
        } else {
          // Clear canvas when scrolled out of view to prevent frozen particles
          if (canvas && ctx) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
          }
        }
      },
      { threshold: 0.01 }
    );

    const sectionEl = document.getElementById('countdown_section');
    if (sectionEl) {
      intersectObserver.observe(sectionEl);
    }

    updatePhysicsLoop();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      intersectObserver.disconnect();
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, []);

  // Trigger celebration confetti shower
  const emitCelebrationConfetti = useCallback(() => {
    const width = window.innerWidth;
    const count = 280;
    const list = [];

    for (let i = 0; i < count; i++) {
      const rand = Math.random();
      let type;
      let color;
      let sz;
      let grav;
      let fric;
      let sp;

      const x = width * 0.1 + Math.random() * (width * 0.8);
      const y = -40 - Math.random() * 240;

      if (rand < 0.78) {
        type = 'akshathai';
        color = AKSHATHAI_COLORS[Math.floor(Math.random() * AKSHATHAI_COLORS.length)];
        sz = Math.random() * 2 + 4.5;
        grav = 0.075 + Math.random() * 0.025;
        fric = 0.988 + Math.random() * 0.005;
        sp = Math.random() * 2 - 1;
      } else if (rand < 0.9) {
        type = 'gold_dust';
        color = GOLD_DUST_COLORS[Math.floor(Math.random() * GOLD_DUST_COLORS.length)];
        sz = Math.random() * 1.5 + 1.2;
        grav = 0.04 + Math.random() * 0.015;
        fric = 0.99 + Math.random() * 0.004;
        sp = 0;
      } else {
        type = 'jasmine';
        color = JASMINE_COLORS[Math.floor(Math.random() * JASMINE_COLORS.length)];
        sz = Math.random() * 2 + 2.5;
        grav = 0.055 + Math.random() * 0.02;
        fric = 0.988 + Math.random() * 0.005;
        sp = Math.random() * 1.6 - 0.8;
      }

      list.push({
        id: Math.random() + i,
        x,
        y,
        vx: Math.random() * 1.6 - 0.8,
        vy: Math.random() * 3.5 + 4,
        size: sz,
        angle: Math.random() * 360,
        spin: sp,
        opacity: Math.random() * 0.15 + 0.85,
        type,
        gravity: grav,
        friction: fric,
        color,
        phase: Math.random() * 100,
      });
    }

    particlesRef.current.push(...list);
  }, []);

  const markScratched = useCallback((key) => {
    if (scratchedRef.current[key]) return;
    scratchedRef.current = { ...scratchedRef.current, [key]: true };
    setScratched(scratchedRef.current);

    const { days, hours, minutes, seconds } = scratchedRef.current;
    if (days && hours && minutes && seconds && !hasCelebratedRef.current) {
      hasCelebratedRef.current = true;
      // Confetti shower with multiple bursts
      setTimeout(() => {
        emitCelebrationConfetti();
        setTimeout(() => emitCelebrationConfetti(), 500);
        setTimeout(() => emitCelebrationConfetti(), 1100);
      }, 500);
    }
  }, [emitCelebrationConfetti]);

  const handleDaysScratched = useCallback(() => markScratched('days'), [markScratched]);
  const handleHoursScratched = useCallback(() => markScratched('hours'), [markScratched]);
  const handleMinutesScratched = useCallback(() => markScratched('minutes'), [markScratched]);
  const handleSecondsScratched = useCallback(() => markScratched('seconds'), [markScratched]);

  return (
    <section
      id="countdown_section"
      className="relative min-h-[100dvh] w-full flex flex-col justify-center items-center bg-gradient-to-b from-[#01140e] via-[#043321] to-[#01140e] text-white py-24 px-4 overflow-hidden select-none"
    >
      {/* Floating Canvas for Confetti */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-50 w-full h-full block" />

      {/* Decorative Ornate Borders & Vignettes */}
      <div className="absolute inset-0 z-0 bg-radial-[circle_at_center] from-[#dfb15b]/8 via-transparent to-transparent pointer-events-none" />
      <div className="absolute bottom-[-150px] left-1/4 w-[400px] h-[400px] opacity-[0.05] bg-[#dfb15b] rounded-full blur-[100px] pointer-events-none" />

      {/* Ornate border lines */}
      <div className="absolute inset-4 sm:inset-6 md:inset-8 border border-[#dfb15b]/15 pointer-events-none z-10" />
      <div className="absolute inset-5 sm:inset-8 md:inset-[38px] border-2 border-double border-[#dfb15b]/10 pointer-events-none z-10" />

      {/* Headers */}
      <div className="relative w-full max-w-4xl z-10 flex flex-col items-center mb-8 text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="flex flex-col items-center w-full"
        >
          <div className="flex items-center gap-3 mb-2 text-[#dfb15b]/90">
            <span className="h-[1px] w-6 bg-gradient-to-r from-transparent to-[#dfb15b]" />
            <span className="text-[10px] tracking-[0.3em] font-sans-luxury uppercase font-medium">
              SHUBHA MUHURTHAM
            </span>
            <span className="h-[1px] w-6 bg-gradient-to-l from-transparent to-[#dfb15b]" />
          </div>

          <h2 className="text-4xl md:text-6xl font-calligraphy text-[#dfb15b] drop-shadow-[0_2px_12px_rgba(223,177,91,0.35)] mb-2 pt-4">
            The Auspicious Countdown
          </h2>
          <p className="text-base sm:text-lg text-[#faf6f0]/85 italic font-quote max-w-lg leading-relaxed tracking-wide px-4">
            “Under the divine canopy of stars, we count down the moments leading to a beautiful lifetime together.”
          </p>

          <OrnateDivider className="opacity-80 max-w-[280px] !my-4" />
        </motion.div>
      </div>

      {isWeddingDay ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9 }}
          className="relative z-10 max-w-xl mx-auto px-8 py-10 rounded-2xl border border-[#dfb15b]/40 bg-[#022116]/80 backdrop-blur-md text-center shadow-[0_10px_35px_rgba(0,0,0,0.45)] mb-12"
        >
          <p className="text-[10px] sm:text-xs font-sans-luxury tracking-[0.35em] text-[#dfb15b] uppercase font-semibold mb-3">
            ✦ Subhamastu ✦
          </p>
          <h3 className="text-3xl sm:text-5xl font-calligraphy text-[#fbf5df] mb-3">
            Today is the Day!
          </h3>
          <p className="text-sm sm:text-base font-quote italic text-[#faf6f0]/80 leading-relaxed">
            The auspicious moment has arrived. Join us with your love and blessings as Swagatika &amp; Albert begin their forever.
          </p>
        </motion.div>
      ) : (
        <>
          {/* Scratch Instructions */}
          <div className="relative z-10 mb-10 flex items-center gap-2 px-4 py-2 bg-[#022116]/80 backdrop-blur-md rounded-full border border-[#dfb15b]/20 pointer-events-none text-[10px] sm:text-xs text-[#dfb15b] font-sans-luxury tracking-[0.2em] uppercase shadow-[0_4px_15px_rgba(0,0,0,0.3)]">
            {/* Info Icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-[#dfb15b]"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 16v-4" />
              <path d="M12 8h.01" />
            </svg>
            <span>Gently scratch the golden seals to reveal the time</span>
          </div>

          {/* 4 Scratchable Cards Grid */}
          <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 lg:gap-10 w-full max-w-4xl px-4 sm:px-6 mb-12">
            <ScratchCard
              label="DAYS"
              value={timeLeft.days}
              isScratched={scratched.days}
              onScratched={handleDaysScratched}
            />
            <ScratchCard
              label="HOURS"
              value={timeLeft.hours}
              isScratched={scratched.hours}
              onScratched={handleHoursScratched}
            />
            <ScratchCard
              label="MINUTES"
              value={timeLeft.minutes}
              isScratched={scratched.minutes}
              onScratched={handleMinutesScratched}
            />
            <ScratchCard
              label="SECONDS"
              value={timeLeft.seconds}
              isScratched={scratched.seconds}
              onScratched={handleSecondsScratched}
            />
          </div>
        </>
      )}
    </section>
  );
}
