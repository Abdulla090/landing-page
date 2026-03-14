import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

const companies = [
  { name: 'Korek Telecom', abbr: 'KT' },
  { name: 'Kurdistan Region Gov', abbr: 'KRG' },
  { name: 'NRT Media', abbr: 'NRT' },
  { name: 'Zagros Bank', abbr: 'ZB' },
  { name: 'Erbil Int\'l Airport', abbr: 'EIA' },
  { name: 'Rwanga Foundation', abbr: 'RWG' },
  { name: 'Basheer Group', abbr: 'BSH' },
  { name: 'MassCorp', abbr: 'MSC' },
];

const marqueeItems = [...companies, ...companies];

function CompanyLogoSVG({ abbr, name }: { abbr: string; name: string }) {
  return (
    <motion.div
      whileHover={{ 
        borderColor: 'rgba(99,102,241,0.4)',
        backgroundColor: 'rgba(24,24,27,0.8)',
        transition: { duration: 0.3, ease: 'circOut' }
      }}
      className="flex-shrink-0 flex items-center gap-4 px-7 py-4 rounded-2xl group/logo
                 border border-white/[0.06] bg-zinc-950/60 backdrop-blur-md
                 cursor-default select-none transition-all duration-500 hover:bg-zinc-900/60"
    >
      <div className="h-10 w-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center relative overflow-hidden group-hover/logo:border-zinc-600 transition-colors">
        <svg viewBox="0 0 32 32" className="w-5 h-5">
          <text
            x="16" y="20"
            textAnchor="middle"
            fill="#a1a1aa"
            fontSize="11"
            fontWeight="700"
            fontFamily="DM Sans, sans-serif"
          >
            {abbr}
          </text>
          <line
            x1="6" y1="24" x2="26" y2="24"
            stroke="#6366f1"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.5"
          />
        </svg>
        <div className="absolute inset-0 bg-[#6366f1]/0 group-hover/logo:bg-[#6366f1]/10 transition-colors duration-500" />
      </div>
      <span className="text-sm font-medium text-zinc-500 whitespace-nowrap group-hover/logo:text-zinc-300 transition-colors duration-300">
        {name}
      </span>
    </motion.div>
  );
}

export function TrustedBy() {
  const trackRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const divider1Ref = useRef<HTMLDivElement>(null);
  const divider2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!trackRef.current) return;
    const totalWidth = trackRef.current.scrollWidth / 2;
    gsap.fromTo(
      trackRef.current,
      { x: 0 },
      {
        x: -totalWidth,
        duration: 40,
        ease: 'none',
        repeat: -1,
        modifiers: {
          x: (x) => `${parseFloat(x) % totalWidth}px`,
        },
      }
    );
  }, []);

  useEffect(() => {
    // Dividers — width expansion
    [divider1Ref, divider2Ref].forEach((ref) => {
      if (!ref.current) return;
      gsap.set(ref.current, { scaleX: 0 });
      ScrollTrigger.create({
        trigger: ref.current,
        start: 'top 90%',
        once: true,
        onEnter: () => {
          gsap.to(ref.current, { scaleX: 1, duration: 1.2, ease: 'expo.out' });
        },
      });
    });

    // Header — slide up
    if (headerRef.current) {
      const els = headerRef.current.children;
      gsap.set(els, { y: 40, opacity: 0 });
      ScrollTrigger.create({
        trigger: headerRef.current,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          gsap.to(els, {
            y: 0,
            opacity: 1,
            duration: 1,
            stagger: 0.1,
            ease: 'expo.out',
          });
        },
      });
    }

    // Stats — counter-style entrance
    if (statsRef.current) {
      const items = statsRef.current.children;
      gsap.set(items, { y: 50, opacity: 0, scale: 0.9 });
      ScrollTrigger.create({
        trigger: statsRef.current,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          gsap.to(items, {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 1,
            stagger: 0.15,
            ease: 'back.out(1.4)',
          });
        },
      });
    }
  }, []);

  return (
    <section className="w-full py-28 overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/50 via-transparent to-zinc-950/50 pointer-events-none" />
      
      {/* Top divider */}
      <div className="relative w-full max-w-[1280px] mx-auto px-12">
        <div ref={divider1Ref} className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent origin-center" />
      </div>

      {/* Header */}
      <div ref={headerRef} className="text-center mb-16 mt-16 px-6 relative z-10">
        <div className="inline-flex items-center justify-center mb-6">
          <span className="text-xs font-bold text-zinc-600 tracking-[0.2em] uppercase">
            Trusted by Industry Leaders
          </span>
        </div>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-zinc-100 leading-tight">
          Powering Kurdistan's{' '}
          <span className="font-display-italic text-zinc-500">digital economy.</span>
        </h2>
      </div>

      {/* Marquee */}
      <div className="relative">
        <div className="pointer-events-none absolute left-0 top-0 h-full w-40 z-10"
             style={{ background: 'linear-gradient(90deg, #09090b, transparent)' }} />
        <div className="pointer-events-none absolute right-0 top-0 h-full w-40 z-10"
             style={{ background: 'linear-gradient(270deg, #09090b, transparent)' }} />

        <div className="overflow-hidden">
          <div ref={trackRef} className="flex gap-5 w-max">
            {marqueeItems.map((c, i) => (
              <CompanyLogoSVG key={`${c.abbr}-${i}`} {...c} />
            ))}
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div ref={statsRef} className="mt-20 flex flex-col md:flex-row items-center justify-center gap-16 px-6 relative z-10">
        {[
          { stat: '40+', label: 'Enterprise Partners' },
          { stat: '99.9%', label: 'Uptime SLA' },
          { stat: '$0', label: 'Data Egress' },
        ].map(({ stat, label }) => (
          <div
            key={label}
            className="flex flex-col items-center gap-2 group"
          >
            <span className="font-display text-5xl md:text-6xl font-bold text-zinc-100 tracking-tight tabular-nums group-hover:text-white transition-colors">
              {stat}
            </span>
            <span className="text-sm text-zinc-600 font-bold tracking-widest uppercase group-hover:text-zinc-400 transition-colors">
              {label}
            </span>
          </div>
        ))}
      </div>

      {/* Bottom divider */}
      <div className="mt-16 relative w-full max-w-[1280px] mx-auto px-12">
        <div ref={divider2Ref} className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent origin-center" />
      </div>
    </section>
  );
}
