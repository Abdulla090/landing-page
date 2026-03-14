import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import { gsap } from 'gsap';
import { EASE_OUT_EXPO } from '../lib/utils';

const navLinks = ['Models', 'Research', 'Enterprise', 'Blog'];

/* Animated SVG Logo Mark */
function LogoMark() {
  return (
    <motion.div
      whileHover={{ 
        boxShadow: '0 0 25px -5px rgba(99,102,241,0.7)',
        transition: { duration: 0.3 }
      }}
      className="h-9 w-9 rounded-xl bg-[#6366f1] flex items-center justify-center shadow-[0_4px_20px_-4px_rgba(99,102,241,0.6)] relative overflow-hidden group/logo"
    >
      <motion.svg viewBox="0 0 24 24" className="w-5 h-5 relative z-10">
        {/* Animated K-AI monogram */}
        <motion.path
          d="M6 4 L6 20"
          stroke="white" strokeWidth="2.5" strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        />
        <motion.path
          d="M6 12 L14 4"
          stroke="white" strokeWidth="2.5" strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        />
        <motion.path
          d="M10 12 L18 20"
          stroke="white" strokeWidth="2.5" strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        />
        {/* Animated dot accent */}
        <motion.circle
          cx="18" cy="6" r="2"
          fill="white"
          initial={{ scale: 0 }}
          animate={{ scale: [0, 1.3, 1] }}
          transition={{ delay: 1, duration: 0.4 }}
        />
      </motion.svg>
      {/* Subtle shimmer sweep */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/logo:translate-x-full transition-transform duration-700" />
    </motion.div>
  );
}

export function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!navRef.current) return;
    gsap.fromTo(
      navRef.current,
      { y: -40, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power4.out', delay: 0.1 }
    );

    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between
                   px-6 md:px-12 py-4 backdrop-blur-2xl border-b transition-all duration-500 
                   ${scrolled ? 'border-white/[0.08] shadow-[0_8px_32px_-8px_rgba(0,0,0,0.5)]' : 'border-transparent'}`}
        style={{ background: scrolled ? 'rgba(9,9,11,0.85)' : 'rgba(9,9,11,0.5)' }}
      >
        {/* Logo */}
        <div className="flex items-center gap-3">
          <LogoMark />
          <span className="font-semibold text-[15px] tracking-tight text-zinc-100">
            Kurdistan AI
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link, i) => (
            <motion.a
              key={link}
              href="#"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.08, ease: EASE_OUT_EXPO }}
              className="link-underline text-sm font-medium text-zinc-400 hover:text-zinc-100 transition-colors duration-300"
            >
              {link}
            </motion.a>
          ))}
        </div>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-4">
          <motion.button

            whileHover={{ 
              boxShadow: '0 0 20px -2px rgba(99,102,241,0.5)',
              transition: { duration: 0.3 }
            }}
            className="group relative hidden sm:flex items-center gap-2 px-6 py-2.5 rounded-full
                       bg-[#6366f1] text-white text-sm font-bold overflow-hidden isolate
                       shadow-[0_4px_20px_-4px_rgba(99,102,241,0.5)]"
          >
            <span className="relative z-10 flex items-center gap-2">
              Get Early Access
              <ArrowRight size={14} className="transition-transform duration-300" />
            </span>

          </motion.button>

          {/* Mobile Hamburger */}
          <motion.button

            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2.5 rounded-xl border border-zinc-800 bg-zinc-900/50 text-zinc-300 hover:text-white hover:border-zinc-600 transition-colors"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </motion.button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
            className="fixed inset-x-0 top-[68px] z-40 bg-zinc-950/95 backdrop-blur-3xl border-b border-white/[0.06] px-6 py-8 flex flex-col gap-6 md:hidden"
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link}
                href="#"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07, ease: EASE_OUT_EXPO }}
                className="text-lg font-semibold text-zinc-300 hover:text-white transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {link}
              </motion.a>
            ))}
            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="w-full py-3.5 rounded-xl bg-[#6366f1] text-white font-bold text-sm shadow-lg"
            >
              Get Early Access
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
