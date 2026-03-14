import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle2, Zap, Shield, Sparkles } from 'lucide-react';
import { cn } from '../lib/utils';

gsap.registerPlugin(ScrollTrigger);

const plans = [
  {
    name: 'Starter',
    price: '$0',
    period: '/month',
    description: 'For developers and small teams exploring Kurdish AI capabilities.',
    cta: 'Start Free',
    featured: false,
    icon: Zap,
    features: [
      '5M tokens / month',
      'KRD-7B model access',
      'REST API endpoints',
      'Community support access',
      '99.5% uptime SLA',
    ],
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'Full-scale deployment for organizations requiring sovereign infrastructure.',
    cta: 'Talk to Sales',
    featured: true,
    icon: Shield,
    features: [
      'Unlimited generation tokens',
      'KRD-20B flagship model access',
      'On-premises / VPC deployment',
      'Fine-tuning API included',
      'Dedicated support engineering',
      'Air-gapped cluster option',
      '99.99% uptime SLA',
    ],
  },
  {
    name: 'Research',
    price: '$299',
    period: '/month',
    description: 'Expanded access and tooling for academic institutions and research labs.',
    cta: 'Apply for Access',
    featured: false,
    icon: Sparkles,
    features: [
      '500M tokens / month',
      'KRD-20B complete access',
      'Batch inference API',
      'Priority email & ticket support',
      '99.9% uptime SLA',
    ],
  },
];

export function Pricing() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!headerRef.current || !cardsRef.current) return;

    // Header — slide from left with clip
    const headerChildren = headerRef.current.children;
    gsap.set(headerChildren, { y: 50, opacity: 0 });

    ScrollTrigger.create({
      trigger: headerRef.current,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.to(headerChildren, {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.12,
          ease: 'expo.out',
        });
      },
    });

    // Cards — staggered rise from bottom with slight rotation
    const cards = cardsRef.current.children;
    gsap.set(cards, { y: 100, opacity: 0, rotateY: -5 });

    ScrollTrigger.create({
      trigger: cardsRef.current,
      start: 'top 80%',
      once: true,
      onEnter: () => {
        gsap.to(cards, {
          y: 0,
          opacity: 1,
          rotateY: 0,
          duration: 1.2,
          stagger: 0.15,
          ease: 'expo.out',
        });
      },
    });
  }, []);

  return (
    <section ref={sectionRef} className="w-full max-w-[1280px] mx-auto px-6 md:px-12 py-32 relative">
      <div ref={headerRef} className="mb-20 text-center flex flex-col items-center">
        <div className="inline-flex items-center justify-center px-4 py-1.5 mb-6 rounded-full bg-[#6366f1]/10 border border-[#6366f1]/20">
          <span className="text-xs font-bold text-[#6366f1] tracking-[0.2em] uppercase">
            Pricing Models
          </span>
        </div>
        <h2 className="font-display text-4xl md:text-5xl font-bold text-zinc-100 text-balance leading-[1.1] mb-6">
          Simple, transparent pricing. <br className="hidden md:block" />
          <span className="font-display-italic text-zinc-500">Scale without limits.</span>
        </h2>
        <p className="text-lg text-zinc-400 max-w-xl mx-auto leading-relaxed">
          Start for free to explore the models. Deploy sovereign infrastructure when your enterprise demands it.
        </p>
      </div>

      <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10" style={{ perspective: '1200px' }}>
        {plans.map((plan) => {
          const Icon = plan.icon;
          return (
            <motion.div
              key={plan.name}
              whileHover={{
                borderColor: plan.featured ? 'rgba(99,102,241,0.6)' : 'rgba(255,255,255,0.2)',
                boxShadow: plan.featured ? '0 0 80px -15px rgba(99,102,241,0.3)' : '0 25px 50px -12px rgba(0,0,0,0.8)',
                transition: { duration: 0.4, ease: 'circOut' },
              }}
              className={cn(
                'group relative overflow-hidden rounded-[2rem] border backdrop-blur-2xl flex flex-col p-8 lg:p-10 isolate',
                plan.featured
                  ? 'border-[#6366f1]/40 bg-[#6366f1]/[0.05] shadow-[0_0_80px_-15px_rgba(99,102,241,0.15)] ring-1 ring-white/10'
                  : 'border-white/[0.08] bg-zinc-950/80 shadow-2xl'
              )}
            >
              <div className="noise-overlay absolute inset-0 pointer-events-none mix-blend-overlay opacity-30 z-0" />

              {/* Top accent line */}
              <div className={cn(
                "absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500",
                plan.featured && "via-[#6366f1]"
              )} />

              {plan.featured && (
                <div className="absolute top-6 right-6 px-4 py-1.5 rounded-full bg-[#6366f1] text-white text-xs font-bold tracking-widest uppercase shadow-[0_0_20px_rgba(99,102,241,0.5)] z-20">
                  Most Popular
                </div>
              )}

              <div className="relative z-10 flex-col flex h-full">
                <div className={cn(
                  "h-12 w-12 rounded-xl flex items-center justify-center mb-6 border transition-colors duration-500",
                  plan.featured ? "bg-[#6366f1]/20 border-[#6366f1]/40 text-[#6366f1]" : "bg-zinc-900 border-zinc-800 text-zinc-400 group-hover:text-zinc-200"
                )}>
                  <Icon size={24} strokeWidth={1.5} />
                </div>

                <p className="text-sm font-bold text-zinc-400 tracking-widest uppercase mb-4">{plan.name}</p>
                
                <div className="flex items-baseline gap-1.5 mb-4">
                  <span className={cn(
                    "font-display text-5xl lg:text-6xl font-bold tracking-tight",
                    plan.featured ? "text-white" : "text-zinc-100"
                  )}>
                    {plan.price}
                  </span>
                  {plan.period && <span className="text-zinc-500 font-medium text-lg">{plan.period}</span>}
                </div>
                
                <p className="text-[15px] text-zinc-400 mb-10 leading-relaxed min-h-[44px]">{plan.description}</p>

                <motion.button
                  whileHover={{ borderColor: plan.featured ? 'transparent' : 'rgba(255,255,255,0.3)' }}
                  transition={{ duration: 0.3 }}
                  className={cn(
                    'w-full py-4 rounded-xl text-[15px] font-bold transition-all duration-300 relative overflow-hidden group/btn isolate',
                    plan.featured
                      ? 'bg-[#6366f1] text-white shadow-lg'
                      : 'bg-zinc-900 border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-white'
                  )}
                >
                  <span className="relative z-10">{plan.cta}</span>

                </motion.button>

                <div className="my-10 h-px bg-white/[0.08] w-full relative">
                  <div className="absolute left-0 top-0 h-full w-0 bg-gradient-to-r from-[#6366f1] to-transparent group-hover:w-full transition-all duration-1000 opacity-50" />
                </div>

                <ul className="flex flex-col gap-4 mt-auto pb-2">
                  {plan.features.map((feat) => (
                    <li 
                      key={feat} 
                      className="flex items-start gap-3 group/feat cursor-default"
                    >
                      <CheckCircle2
                        size={18}
                        className={cn(
                          "mt-0.5 flex-shrink-0 transition-transform duration-300",
                          plan.featured ? 'text-[#6366f1]' : 'text-zinc-600 group-hover/feat:text-zinc-400'
                        )}
                      />
                      <span className="text-[15px] text-zinc-300 font-medium leading-snug transition-colors duration-300 group-hover/feat:text-white">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
