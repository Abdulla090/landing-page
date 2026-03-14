import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote } from 'lucide-react';
import { cn } from '../lib/utils';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    quote:
      "Kurdistan AI's models understand our content natively — no post-processing, no translation layer. The accuracy on Sorani script is simply unmatched.",
    author: 'Dilan Rashid',
    role: 'CTO, NRT Media Group',
    initials: 'DR',
  },
  {
    quote:
      "We migrated our entire customer-support NLP pipeline in under a week. The OpenAI-compatible API meant zero code changes on our end.",
    author: 'Sazan Mahmoud',
    role: 'Head of Engineering, Korek Telecom',
    initials: 'SM',
  },
  {
    quote:
      "Sovereign deployment was non-negotiable for us given our regulatory requirements. Kurdistan AI was the only provider that could meet that bar.",
    author: 'Hogar Ahmed',
    role: 'VP Technology, Zagros Bank',
    initials: 'HA',
  },
];

export function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!headerRef.current || !cardsRef.current) return;

    // Header — text lines slide up from a masked position
    const headerEls = headerRef.current.querySelectorAll('.t-anim');
    gsap.set(headerEls, { y: 40, opacity: 0, rotateX: -15 });

    ScrollTrigger.create({
      trigger: headerRef.current,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.to(headerEls, {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 1,
          stagger: 0.12,
          ease: 'expo.out',
        });
      },
    });

    // Cards — horizontal slide-in from alternating sides
    const cards = cardsRef.current.children;
    Array.from(cards).forEach((card, i) => {
      const direction = i === 0 ? -80 : i === 2 ? 80 : 0;
      gsap.set(card, { x: direction, y: direction === 0 ? 60 : 30, opacity: 0 });
    });

    ScrollTrigger.create({
      trigger: cardsRef.current,
      start: 'top 80%',
      once: true,
      onEnter: () => {
        gsap.to(cards, {
          x: 0,
          y: 0,
          opacity: 1,
          duration: 1.2,
          stagger: 0.12,
          ease: 'expo.out',
        });
      },
    });
  }, []);

  return (
    <section ref={sectionRef} className="w-full max-w-[1280px] mx-auto px-6 md:px-12 py-32 relative">
      <div ref={headerRef} className="mb-20 max-w-2xl mx-auto text-center" style={{ perspective: '800px' }}>
        <div className="t-anim inline-flex justify-center mb-6">
          <span className="text-xs font-bold text-[#6366f1] tracking-widest uppercase px-4 py-1.5 rounded-full border border-zinc-800 bg-zinc-900/50 backdrop-blur-md">
            Customer Stories
          </span>
        </div>
        <h2 className="font-display text-4xl md:text-5xl font-bold text-zinc-100 text-balance leading-tight">
          <span className="t-anim block">What our partners</span>
          <span className="t-anim block font-display-italic text-zinc-500">are saying.</span>
        </h2>
      </div>

      <div ref={cardsRef} className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 auto-rows-fr">
        {testimonials.map((t, i) => {
          const isMiddle = i === 1;
          return (
            <motion.div
              key={t.author}
              whileHover={{
                borderColor: isMiddle ? 'rgba(99,102,241,0.4)' : 'rgba(255,255,255,0.2)',
                boxShadow: isMiddle ? '0 0 60px -20px rgba(99,102,241,0.25)' : '0 15px 40px -15px rgba(0,0,0,0.6)',
                transition: { duration: 0.4, ease: 'circOut' },
              }}
              className={cn(
                "group relative overflow-hidden rounded-2xl border flex flex-col p-8 md:p-10 isolate transition-all duration-500",
                isMiddle 
                  ? "border-[#6366f1]/20 bg-[#6366f1]/[0.05] shadow-[0_0_40px_-15px_rgba(99,102,241,0.15)] lg:-translate-y-4" 
                  : "border-white/[0.06] bg-zinc-950/80"
              )}
            >
              <div className="noise-overlay absolute inset-0 pointer-events-none mix-blend-overlay opacity-30 z-0" />

              {/* Top stripe */}
              <div className={cn(
                "absolute top-0 left-0 w-full h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500",
                isMiddle ? "bg-gradient-to-r from-transparent via-[#6366f1] to-transparent" : "bg-gradient-to-r from-transparent via-white/30 to-transparent"
              )} />

              {/* Quote Icon */}
              <div className="relative z-10 mb-8 overflow-hidden inline-flex">
                <div className={cn(
                  "p-3 rounded-xl border backdrop-blur-md",
                  isMiddle ? "bg-[#6366f1]/20 border-[#6366f1]/30 text-[#6366f1]" : "bg-zinc-900 border-zinc-800 text-zinc-500"
                )}>
                  <Quote size={24} strokeWidth={2} className="group-hover:text-zinc-100 transition-colors duration-300" />
                </div>
              </div>

              <p className="relative z-10 text-zinc-300 leading-relaxed text-[17px] md:text-[19px] font-medium text-balance mb-12">
                "{t.quote}"
              </p>

              <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-4 mt-auto pt-6 border-t border-white/[0.06] group-hover:border-white/[0.12] transition-colors">
                <div className={cn(
                  "h-12 w-12 rounded-full border flex items-center justify-center text-sm font-bold flex-shrink-0 transition-colors duration-500 group-hover:border-zinc-500",
                  isMiddle 
                    ? "bg-[#6366f1]/10 border-[#6366f1]/30 text-white" 
                    : "bg-zinc-900 border-zinc-700 text-zinc-300"
                )}>
                  {t.initials}
                </div>
                <div>
                  <p className="text-[15px] font-bold text-zinc-100 tracking-tight">{t.author}</p>
                  <p className="text-sm font-medium text-zinc-500 uppercase tracking-widest mt-0.5">{t.role}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
