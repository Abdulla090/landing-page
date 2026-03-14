import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Brain,
  Globe2,
  ShieldCheck,
  Activity,
  Layers,
  Code2,
} from 'lucide-react';
import { cn } from '../lib/utils';

gsap.registerPlugin(ScrollTrigger);

/* ─────────────────────────────────────────── */
/*  Shared BentoCell — hover only via Framer   */
/* ─────────────────────────────────────────── */
function BentoCell({
  children,
  className,
  accent = false,
}: {
  children: React.ReactNode;
  className?: string;
  accent?: boolean;
}) {
  return (
    <motion.div
      className={cn(
        'bento-cell relative overflow-hidden rounded-2xl',
        'border border-white/[0.06] backdrop-blur-xl',
        accent ? 'bg-[#6366f1]/[0.08]' : 'bg-zinc-950/80',
        'p-6 md:p-8 flex flex-col group',
        className
      )}
      whileHover={{
        borderColor: accent ? 'rgba(99,102,241,0.4)' : 'rgba(255,255,255,0.15)',
        backgroundColor: accent ? 'rgba(99,102,241,0.1)' : 'rgba(24,24,27,0.85)',
        transition: { duration: 0.3, ease: 'easeOut' },
      }}
    >
      <div className="noise-overlay absolute inset-0 pointer-events-none" />
      {children}
    </motion.div>
  );
}

/* ─────────────────────────────────────────── */
/*  Animated SVGs for Cards                    */
/* ─────────────────────────────────────────── */

function NeuralNetSVG() {
  const svgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;
    const paths = svgRef.current.querySelectorAll('.nn-path');
    const nodes = svgRef.current.querySelectorAll('.nn-node');

    gsap.set([...paths, ...nodes], { opacity: 0 });
    
    ScrollTrigger.create({
      trigger: svgRef.current,
      start: 'top 80%',
      once: true,
      onEnter: () => {
        gsap.to(nodes, {
          opacity: 0.8,
          scale: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: 'back.out(1.7)',
        });
        gsap.to(paths, {
          opacity: 0.5,
          strokeDashoffset: 0,
          duration: 1.2,
          stagger: 0.06,
          ease: 'power3.inOut',
          delay: 0.3,
        });
      },
    });
  }, []);

  return (
    <div ref={svgRef} className="absolute top-0 right-0 w-[60%] h-full pointer-events-none overflow-hidden opacity-30 group-hover:opacity-100 transition-opacity duration-700">
      <svg
        viewBox="0 0 400 300"
        className="absolute top-1/2 -translate-y-1/2 right-[-10%] w-[120%] h-auto drop-shadow-[0_0_15px_rgba(99,102,241,0.5)]"
      >
        {[
          [350, 50], [320, 150], [350, 250],
          [250, 80], [220, 150], [250, 220],
          [150, 100], [150, 200], [50, 150]
        ].map((pos, i) => (
          <circle
            key={`node-${i}`}
            className="nn-node"
            cx={pos[0]} cy={pos[1]} r="4"
            fill="#6366f1"
          />
        ))}

        {[
          "M50,150 Q100,125 150,100", "M50,150 Q100,175 150,200",
          "M150,100 Q185,125 220,150", "M150,100 Q200,90 250,80",
          "M150,200 Q185,175 220,150", "M150,200 Q200,210 250,220",
          "M220,150 Q270,100 320,150", "M250,80 Q300,65 350,50",
          "M250,220 Q300,235 350,250", "M250,80 Q285,115 320,150",
          "M250,220 Q285,185 320,150"
        ].map((d, i) => (
          <path
            key={`path-${i}`}
            className="nn-path"
            d={d}
            fill="transparent"
            stroke="rgba(99,102,241,0.5)"
            strokeWidth="1.5"
            strokeDasharray="200"
            strokeDashoffset="200"
          />
        ))}
      </svg>
    </div>
  );
}

function ServerStackSVG() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const rects = ref.current.querySelectorAll('.srv-unit');
    gsap.set(rects, { y: 30, opacity: 0 });

    ScrollTrigger.create({
      trigger: ref.current,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.to(rects, {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: 'expo.out',
        });
      },
    });
  }, []);

  return (
    <div ref={ref} className="absolute bottom-6 right-6 w-[120px] pointer-events-none opacity-25 group-hover:opacity-70 transition-opacity duration-700 z-0">
      <div className="absolute -inset-8 bg-gradient-to-t from-zinc-950/90 via-zinc-950/40 to-transparent pointer-events-none" />
      <svg viewBox="0 0 200 240" className="w-full relative drop-shadow-[0_0_20px_rgba(255,255,255,0.05)]">
        {[0, 1, 2].map((i) => (
          <g key={`server-${i}`} className="srv-unit" transform={`translate(0, ${i * 70})`}>
            <rect x="10" y="10" width="180" height="40" rx="6" fill="#18181b" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />
            <rect x="25" y="27" width="40" height="6" rx="3" fill="#27272a" />
            <circle cx="160" cy="30" r="3" fill={i === 1 ? "#6366f1" : "#10b981"} className="animate-pulse" />
            <circle cx="175" cy="30" r="3" fill="#10b981" className="animate-pulse" style={{ animationDelay: `${i * 0.3}s` }} />
          </g>
        ))}
      </svg>
    </div>
  );
}

function SpeedPulseSVG() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const path = ref.current.querySelector('.pulse-line');
    if (!path) return;
    
    gsap.set(path, { strokeDashoffset: 300 });

    ScrollTrigger.create({
      trigger: ref.current,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 1.5,
          ease: 'power2.inOut',
          onComplete: () => {
            gsap.to(path, {
              strokeDashoffset: -300,
              duration: 1.5,
              ease: 'power2.inOut',
              repeat: -1,
              repeatDelay: 1.5,
            });
          },
        });
      },
    });
  }, []);

  return (
    <div ref={ref} className="absolute right-0 top-4 w-[140px] h-[60px] overflow-hidden opacity-15 group-hover:opacity-60 transition-opacity duration-700 pointer-events-none z-0">
      <div className="absolute -inset-4 bg-gradient-to-b from-transparent via-transparent to-zinc-950/80 pointer-events-none" />
      <svg viewBox="0 0 200 100" className="w-full relative">
        <path
          className="pulse-line"
          d="M0,50 L40,50 L55,20 L75,80 L90,50 L200,50"
          fill="none"
          stroke="#fafafa"
          strokeWidth="3"
          strokeLinejoin="round"
          strokeLinecap="round"
          strokeDasharray="300"
          strokeDashoffset="300"
        />
        <path
          d="M0,50 L40,50 L55,20 L75,80 L90,50 L200,50"
          fill="none"
          stroke="rgba(99,102,241,0.3)"
          strokeWidth="10"
          strokeLinejoin="round"
          strokeLinecap="round"
          filter="blur(6px)"
          className="pulse-line"
          strokeDasharray="300"
          strokeDashoffset="300"
        />
      </svg>
    </div>
  );
}

/* ─────────────────────────────────────────── */
/*  Subcomponents                              */
/* ─────────────────────────────────────────── */
function IconTag({ icon: Icon, accent = false }: { icon: React.ElementType; accent?: boolean }) {
  return (
    <motion.div
      whileHover={{ borderColor: accent ? 'rgba(99,102,241,0.6)' : 'rgba(212,212,216,0.5)' }}
      transition={{ duration: 0.3 }}
      className={cn(
        'h-12 w-12 rounded-xl border flex items-center justify-center mb-6 flex-shrink-0 z-10 relative isolate overflow-hidden',
        accent
          ? 'bg-[#6366f1]/20 border-[#6366f1]/30 text-[#6366f1]'
          : 'bg-zinc-900 border-zinc-800 text-zinc-300'
      )}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      <Icon size={22} strokeWidth={1.5} className="relative z-10" />
    </motion.div>
  );
}

/* ─────────────────────────────────────────── */
/*  Main Bento Section                         */
/* ─────────────────────────────────────────── */
export function BentoFeatures() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !headerRef.current || !gridRef.current) return;

    // Header — clip-reveal from bottom
    const headerEls = headerRef.current.children;
    gsap.set(headerEls, { y: 60, opacity: 0, rotateX: -15 });

    ScrollTrigger.create({
      trigger: headerRef.current,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.to(headerEls, {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 1.2,
          stagger: 0.15,
          ease: 'expo.out',
        });
      },
    });

    // Grid cells — staggered slide-up with rotation
    const cells = gridRef.current.querySelectorAll('.bento-cell');
    gsap.set(cells, { y: 80, opacity: 0, scale: 0.97 });

    ScrollTrigger.create({
      trigger: gridRef.current,
      start: 'top 80%',
      once: true,
      onEnter: () => {
        gsap.to(cells, {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1,
          stagger: 0.1,
          ease: 'expo.out',
        });
      },
    });
  }, []);

  return (
    <section ref={sectionRef} className="w-full max-w-[1280px] mx-auto px-6 md:px-12 py-32">
      <div ref={headerRef} className="mb-16 max-w-xl" style={{ perspective: '800px' }}>
        <p className="text-xs font-semibold text-[#6366f1] tracking-widest uppercase mb-4">
          Core Infrastructure
        </p>
        <h2 className="font-display text-4xl md:text-5xl font-bold text-zinc-100 leading-[1.15] text-balance">
          Sovereign intelligence,{' '}
          <span className="font-display-italic text-zinc-400">deployed at scale.</span>
        </h2>
      </div>

      {/* ─── Asymmetric 12-column bento grid ─── */}
      <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-12 grid-rows-[auto] gap-5 auto-rows-[minmax(0,auto)]">

        {/* HERO CELL — col 8, row 2 */}
        <BentoCell className="md:col-span-8 md:row-span-2 min-h-[460px] justify-between" accent>
          <NeuralNetSVG />
          <div className="relative z-10 max-w-lg">
            <IconTag icon={Brain} accent />
            <h3 className="font-display text-3xl md:text-4xl font-bold text-zinc-100 mb-4 leading-tight">
              Native Language Models
            </h3>
            <p className="text-zinc-400 text-lg leading-relaxed text-balance">
              The first foundation model trained from scratch on a proprietary 20-billion token high-quality
              Sorani and Kurmanji corpus. <span className="text-zinc-200">Ground-up architecture.</span>
            </p>
          </div>
          <div className="mt-8 relative z-10 grid grid-cols-2 md:grid-cols-3 gap-6 pt-8 border-t border-white/10">
            {[
              { label: 'Sorani Accuracy', v: '96.2%' },
              { label: 'Kurmanji Accuracy', v: '91.8%' },
              { label: 'Params', v: '20B' }
            ].map((s) => (
               <div key={s.label}>
                 <div className="text-3xl font-display font-bold text-white mb-1">{s.v}</div>
                 <div className="text-xs text-zinc-500 font-medium tracking-wide uppercase">{s.label}</div>
               </div>
            ))}
          </div>
        </BentoCell>

        {/* TALL CELL — col 4, row 2 */}
        <BentoCell className="md:col-span-4 md:row-span-2 min-h-[460px] justify-between">
          <ServerStackSVG />
          <div className="relative z-10">
            <IconTag icon={ShieldCheck} />
            <h3 className="text-2xl font-semibold text-zinc-100 mb-3 tracking-tight">VPC Sovereign</h3>
            <p className="text-zinc-400 leading-relaxed text-balance">
              Zero data leaves your borders. Full enterprise air-gapped deployments.
            </p>
          </div>
          <div className="mt-auto relative z-10 flex flex-col gap-5 pt-8">
            {[
              { t: 'On-Premises Hardware', d: 'Bare-metal install' },
              { t: 'Private Cloud', d: 'AWS, Azure, GCP VPC' },
              { t: 'Air-Gapped', d: 'No internet required' }
            ].map((item) => (
              <div
                key={item.t}
                className="flex items-start gap-4 group/item cursor-default"
              >
                <div className="h-2 w-2 rounded-full bg-zinc-700 mt-2 flex-shrink-0 group-hover/item:bg-[#6366f1] transition-colors duration-300" />
                <div className="group-hover/item:translate-x-1 transition-transform duration-300">
                  <div className="text-sm font-semibold text-zinc-200">{item.t}</div>
                  <div className="text-xs text-zinc-500 mt-0.5">{item.d}</div>
                </div>
              </div>
            ))}
          </div>
        </BentoCell>

        {/* SHORT CELL — col 4 */}
        <BentoCell className="md:col-span-4 min-h-[260px] justify-between overflow-hidden">
          <SpeedPulseSVG />
          <IconTag icon={Activity} />
          <div className="flex flex-col relative z-10">
            <span className="text-6xl md:text-[80px] tabular-nums tracking-[-0.04em] font-bold text-zinc-100 leading-none">
              0.4<span className="text-3xl font-display font-medium ml-1 text-zinc-500 italic">ms</span>
            </span>
            <span className="text-sm text-zinc-500 mt-4 font-medium uppercase tracking-widest">Time to first token</span>
          </div>
        </BentoCell>

        {/* SHORT CELL — col 4 */}
        <BentoCell className="md:col-span-4 min-h-[260px] justify-between relative">
          {/* Depth visualizer */}
          <div className="absolute right-4 top-4 flex flex-col gap-2 opacity-15 group-hover:opacity-50 transition-opacity duration-700 z-0">
             <div className="absolute -inset-6 bg-gradient-to-b from-transparent to-zinc-950/60 pointer-events-none" />
             {[180, 120, 60].map((w,i) => (
               <div 
                 key={i}
                 className="h-1.5 bg-gradient-to-r from-[#6366f1]/60 to-transparent rounded-l-full relative"
                 style={{ width: w }}
               />
             ))}
          </div>
          <IconTag icon={Layers} />
          <div className="relative z-10 flex flex-col">
            <span className="text-6xl md:text-[80px] tabular-nums tracking-[-0.04em] font-bold text-zinc-100 leading-none">
              128<span className="text-4xl text-zinc-500 font-display italic">k</span>
            </span>
            <span className="text-sm text-zinc-500 mt-4 font-medium uppercase tracking-widest">Context Window</span>
          </div>
        </BentoCell>

        {/* SHORT CELL — col 4 */}
        <BentoCell className="md:col-span-4 min-h-[260px] justify-between">
          <IconTag icon={Globe2} />
          <div className="grid grid-cols-2 gap-4 relative z-10 w-full mb-2">
            <div>
               <div className="text-3xl font-bold text-white mb-1">Sorani</div>
               <div className="text-xs text-zinc-500 uppercase">Native</div>
            </div>
            <div>
               <div className="text-3xl font-bold text-white mb-1">Kurmanji</div>
               <div className="text-xs text-zinc-500 uppercase">Native</div>
            </div>
          </div>
          <span className="text-sm text-zinc-500 font-medium uppercase tracking-widest mt-auto">Language Support</span>
        </BentoCell>

        {/* WIDE CELL — col 12 */}
        <BentoCell className="md:col-span-12 min-h-[300px]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center h-full">
            <div className="relative z-10">
              <IconTag icon={Code2} />
              <h3 className="font-display text-3xl font-bold text-zinc-100 mb-4 tracking-tight">Fine-Tuning API</h3>
              <p className="text-zinc-400 leading-relaxed text-balance text-lg">
                Adapt the foundation model to your proprietary domain data in hours, not weeks.
                Simple REST endpoints with strict access control.
              </p>
            </div>
            
            <div 
              className="relative w-full rounded-xl bg-zinc-950 border border-zinc-800 p-6 overflow-hidden hidden md:block transition-colors duration-500 hover:border-zinc-700 hover:bg-[#09090b]"
            >
              <div className="flex gap-2 mb-4">
                <div className="h-3 w-3 rounded-full bg-zinc-800" />
                <div className="h-3 w-3 rounded-full bg-zinc-800" />
                <div className="h-3 w-3 rounded-full bg-zinc-800" />
              </div>
              <div className="font-mono text-sm leading-relaxed">
                <div><span className="text-pink-500">import</span> <span className="text-zinc-300">KurdistanAI</span></div>
                <div className="h-3" />
                <div><span className="text-zinc-500">// Initialize fine-tuning job</span></div>
                <div><span className="text-cyan-400">client</span>.<span className="text-blue-400">fine_tunes</span>.<span className="text-yellow-200">create</span>{'({'}</div>
                <div><span className="text-zinc-300 ml-4">model:</span> <span className="text-amber-300">"krd-20b-core"</span>,</div>
                <div><span className="text-zinc-300 ml-4">training_file:</span> <span className="text-amber-300">"file-xyz123"</span>,</div>
                <div><span className="text-zinc-600">{'}'}</span>)</div>
              </div>
            </div>
          </div>
        </BentoCell>

      </div>
    </section>
  );
}
