import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ArrowRight, ChevronRight, Activity } from 'lucide-react';
import { EASE_OUT_EXPO } from '../lib/utils';

function TopoGridSVG() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30 mix-blend-screen isolate z-0">
      <motion.svg
        viewBox="0 0 1440 800"
        className="w-full h-full object-cover origin-center opacity-60 drop-shadow-[0_0_15px_rgba(99,102,241,0.3)]"
        initial={{ rotateX: 60, scale: 1.5, y: -200 }}
        animate={{ rotateX: 60, scale: 1.5, y: -100 }}
        transition={{ duration: 20, repeat: Infinity, repeatType: 'reverse', ease: 'linear' }}
      >
        <defs>
          <linearGradient id="gridGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="50%" stopColor="rgba(99,102,241,0.5)" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
          <pattern id="gridPattern" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="url(#gridGrad)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#gridPattern)" />
        
        {/* Animated scanning line across the grid */}
        <motion.line 
          x1="-400" y1="-200" x2="1840" y2="1000" 
          stroke="#fafafa" strokeWidth="2"
          initial={{ opacity: 0, pathLength: 0 }}
          animate={{ opacity: [0, 1, 0], pathLength: [0, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'linear', repeatDelay: 1 }}
        />
        <motion.line 
          x1="1840" y1="-200" x2="-400" y2="1000" 
          stroke="rgba(99,102,241,0.8)" strokeWidth="4" filter="blur(4px)"
          initial={{ opacity: 0, pathLength: 0 }}
          animate={{ opacity: [0, 1, 0], pathLength: [0, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', repeatDelay: 2 }}
        />
      </motion.svg>

      {/* Radial vignette mask so the grid fades out at edges */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#09090b_70%)] pointer-events-none" />
    </div>
  );
}

export function Hero() {
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.2 });

    tl.fromTo(
      badgeRef.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
    )
      .fromTo(
        headlineRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power4.out' },
        '-=0.5'
      )
      .fromTo(
        subRef.current,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out' },
        '-=0.6'
      );
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-24 px-6 md:px-12 text-center overflow-hidden z-10">
      
      {/* Immersive 3D Grid SVG Animation */}
      <TopoGridSVG />

      <div className="relative z-10 flex flex-col items-center">
        {/* Badge */}
        <div
          ref={badgeRef}
          className="mb-8 inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-white/[0.08] bg-zinc-950/40 backdrop-blur-xl shadow-[0_0_20px_rgba(99,102,241,0.15)] group hover:border-[#6366f1]/40 transition-colors duration-500 cursor-pointer"
        >
          <Activity size={12} className="text-[#6366f1] group-hover:animate-pulse" />
          <span className="text-xs font-semibold text-zinc-300 tracking-widest uppercase relative overflow-hidden">
             Kurdish LLM Beta — Now Available
          </span>
          <ChevronRight size={12} className="text-zinc-500 group-hover:text-zinc-300 transition-colors" />
        </div>

        {/* Hero Headline */}
        <h1
          ref={headlineRef}
          className="font-display text-balance max-w-[1100px] text-5xl sm:text-6xl md:text-[5rem] lg:text-[6.5rem] font-bold text-zinc-100 leading-[1.05] mb-8 tracking-[-0.02em]"
        >
          Sovereign AI built for <br />
          <span className="font-display-italic text-transparent bg-clip-text bg-gradient-to-r from-zinc-300 to-zinc-600">the Middle East.</span>
        </h1>

        <p
          ref={subRef}
          className="max-w-2xl mx-auto text-[17px] md:text-xl text-zinc-400/90 leading-relaxed mb-14 text-balance font-medium"
        >
          Kurdistan AI builds foundation models natively trained on Sorani and Kurmanji. Deployed on your infrastructure, with zero data leaving your borders.
        </p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1, ease: EASE_OUT_EXPO }}
          className="flex flex-col sm:flex-row items-center gap-5"
        >
          <motion.button

            whileHover={{ 
              boxShadow: '0 0 40px -10px rgba(99,102,241,0.5)',
              transition: { duration: 0.3 }
            }}
            className="group relative px-9 py-4 rounded-full bg-[#6366f1] text-white font-semibold text-[15px] shadow-[0_10px_40px_-10px_rgba(99,102,241,0.6)] overflow-hidden isolate"
          >
            <span className="relative z-10 flex items-center gap-2">
              Deploy Now
              <ArrowRight size={16} className="transition-transform duration-300" />
            </span>
          </motion.button>

          <motion.button

            whileHover={{ 
              borderColor: 'rgba(255,255,255,0.4)',
              backgroundColor: 'rgba(24,24,27,0.7)',
              transition: { duration: 0.3 }
            }}
            className="group relative px-9 py-4 rounded-full border border-zinc-700 bg-zinc-950/40 backdrop-blur-md text-zinc-300 font-semibold text-[15px] transition-all duration-300 hover:text-white overflow-hidden isolate"
          >
            <span className="relative z-10">Read Research Paper</span>
          </motion.button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 pointer-events-none"
      >
        <span className="text-[10px] font-bold text-zinc-600 tracking-[0.2em] uppercase">Scroll</span>
        <div className="w-[1px] h-[30px] bg-zinc-800 relative overflow-hidden">
          <motion.div
            animate={{ y: [-30, 30] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
            className="w-[1px] h-[15px] bg-[#6366f1]"
          />
        </div>
      </motion.div>
    </section>
  );
}
