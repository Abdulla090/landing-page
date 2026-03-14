import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Cpu } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

function CTAWavesSVG() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const paths = ref.current.querySelectorAll('.wave-path');
    gsap.set(paths, { strokeDashoffset: 2000 });

    ScrollTrigger.create({
      trigger: ref.current,
      start: 'top 80%',
      once: true,
      onEnter: () => {
        gsap.to(paths, {
          strokeDashoffset: 0,
          duration: 3,
          stagger: 0.3,
          ease: 'power2.inOut',
        });
      },
    });
  }, []);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden pointer-events-none rounded-[2.5rem] z-0 mix-blend-screen opacity-40">
      <svg viewBox="0 0 1000 400" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] object-cover opacity-60">
        <defs>
          <linearGradient id="waveGrad2" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="50%" stopColor="rgba(99,102,241,0.5)" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
        </defs>
        {[0, 1, 2, 3].map((i) => (
          <path
            key={`wave-${i}`}
            className="wave-path"
            d={`M 0,${200 + i * 15} Q 250,${150 - i*30} 500,${200 + i*15} T 1000,${200 + i*15}`}
            fill="none"
            stroke="url(#waveGrad2)"
            strokeWidth={2 + i}
            strokeDasharray="2000"
            strokeDashoffset="2000"
          />
        ))}
      </svg>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#09090b_80%)]" />
    </div>
  );
}

export function CTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contentRef.current) return;

    // Entire CTA block — dramatic scale + fade entrance
    gsap.set(contentRef.current, { y: 80, opacity: 0, scale: 0.96 });

    ScrollTrigger.create({
      trigger: contentRef.current,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        const tl = gsap.timeline();
        tl.to(contentRef.current, {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.4,
          ease: 'expo.out',
        });
        // Stagger inner elements
        const innerEls = contentRef.current!.querySelectorAll('.cta-anim');
        gsap.set(innerEls, { y: 30, opacity: 0 });
        tl.to(innerEls, {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
        }, '-=0.6');
      },
    });
  }, []);

  return (
    <section ref={sectionRef} className="w-full max-w-[1280px] mx-auto px-6 md:px-12 pb-32">
      <div
        ref={contentRef}
        className="group relative overflow-hidden rounded-[2.5rem] border border-[#6366f1]/20
                   bg-zinc-950/80 backdrop-blur-3xl p-12 md:p-24 flex flex-col items-center text-center shadow-2xl isolate"
      >
        <CTAWavesSVG />
        
        {/* Ambient Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] rounded-full bg-[#6366f1]/10 blur-[100px] pointer-events-none -z-10 group-hover:bg-[#6366f1]/20 transition-colors duration-1000" />

        <div className="noise-overlay absolute inset-0 pointer-events-none mix-blend-overlay opacity-30 z-0" />

        {/* Top line accent */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60%] h-[2px] bg-gradient-to-r from-transparent via-[#6366f1] to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-700" />
        
        {/* Icon */}
        <div className="cta-anim relative z-10 mb-8 w-16 h-16 rounded-2xl border border-[#6366f1]/30 bg-[#6366f1]/10 flex items-center justify-center text-[#6366f1]">
          <Cpu size={28} />
        </div>

        <div className="relative max-w-3xl z-10">
          <p className="cta-anim text-sm font-bold text-[#6366f1] tracking-[0.2em] uppercase mb-6">
            Get Started Today
          </p>
          <h2 className="cta-anim font-display text-5xl md:text-7xl font-bold text-zinc-100 text-balance leading-[1.05] mb-8">
            The future of AI is{' '}
            <span className="font-display-italic text-transparent bg-clip-text bg-gradient-to-r from-zinc-300 to-zinc-600">regional.</span>
          </h2>
          <p className="cta-anim text-zinc-400 text-lg md:text-xl mb-12 leading-relaxed text-balance max-w-2xl mx-auto font-medium">
            Join 40+ organizations already using Kurdistan AI to build intelligent products
            that speak the language of their users — natively.
          </p>

          <div className="cta-anim flex flex-col sm:flex-row items-center justify-center gap-5">
            <motion.button

              whileHover={{ 
                boxShadow: '0 0 30px -10px rgba(99,102,241,0.5)',
                transition: { duration: 0.3 }
              }}
              className="group/btn relative px-10 py-4 rounded-full bg-[#6366f1] text-white
                         font-bold text-[15px] shadow-[0_10px_40px_-10px_rgba(99,102,241,0.6)] overflow-hidden isolate"
            >
              <span className="relative z-10 flex items-center gap-2">
                Request a Demo
                <ArrowRight size={18} className="transition-transform duration-300" />
              </span>
            </motion.button>

            <motion.button

              whileHover={{ 
                borderColor: 'rgba(255,255,255,0.4)',
                backgroundColor: 'rgba(24,24,27,0.7)',
                transition: { duration: 0.3 }
              }}
              className="px-10 py-4 rounded-full border border-zinc-700 bg-zinc-950/50 backdrop-blur-md
                         text-zinc-300 hover:text-white font-bold text-[15px] transition-all duration-300 isolate relative overflow-hidden group/sec"
            >
              <span className="relative z-10">Talk to Sales</span>
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
