import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { EASE_OUT_EXPO } from '../lib/utils';

const footerLinks = {
  Product: ['Models', 'Fine-Tuning API', 'Inference Cloud', 'Pricing', 'Changelog'],
  Resources: ['Documentation', 'Research Papers', 'GitHub', 'Blog', 'Status'],
  Company: ['About', 'Careers', 'Press', 'Contact', 'Legal'],
};

/* Animated SVG Logo for Footer */
function FooterLogoSVG() {
  return (
    <div className="h-10 w-10 rounded-xl bg-[#6366f1]/10 border border-[#6366f1]/20 flex items-center justify-center relative overflow-hidden">
      <motion.svg viewBox="0 0 24 24" className="w-5 h-5">
        <motion.path
          d="M6 4 L6 20"
          stroke="#6366f1" strokeWidth="2.5" strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        />
        <motion.path
          d="M6 12 L14 4"
          stroke="#6366f1" strokeWidth="2.5" strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        />
        <motion.path
          d="M10 12 L18 20"
          stroke="#6366f1" strokeWidth="2.5" strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        />
        <motion.circle
          cx="18" cy="6" r="2"
          fill="#6366f1"
          initial={{ scale: 0 }}
          whileInView={{ scale: [0, 1.3, 1] }}
          transition={{ delay: 0.7, duration: 0.4 }}
        />
      </motion.svg>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="w-full border-t border-white/[0.06] relative overflow-hidden">
      {/* Subtle ambient background SVG */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
        <motion.svg viewBox="0 0 1440 300" className="absolute bottom-0 w-full h-auto">
          <motion.path
            d="M0,150 Q360,50 720,150 T1440,150"
            fill="none"
            stroke="rgba(99,102,241,0.2)"
            strokeWidth="1"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            transition={{ duration: 3, ease: "easeOut" }}
          />
          <motion.path
            d="M0,200 Q360,100 720,200 T1440,200"
            fill="none"
            stroke="rgba(99,102,241,0.15)"
            strokeWidth="1"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            transition={{ duration: 4, ease: "easeOut", delay: 0.3 }}
          />
        </motion.svg>
      </div>

      <div className="max-w-[1280px] mx-auto pt-24 pb-12 px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
          className="grid grid-cols-2 md:grid-cols-5 gap-12 mb-20"
        >
          {/* Brand Column */}
          <div className="col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <FooterLogoSVG />
              <span className="font-semibold text-[15px] text-zinc-100 tracking-tight">
                Kurdistan AI
              </span>
            </div>
            <p className="text-[15px] text-zinc-500 leading-relaxed max-w-[280px] mb-8">
              Sovereign intelligence for the Middle East. 
              Building the future of regional AI infrastructure.
            </p>
            
            {/* Newsletter Mini */}
            <div className="flex gap-2">
              <input 
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2.5 rounded-xl bg-zinc-900/80 border border-zinc-800 text-sm text-zinc-300 placeholder:text-zinc-600 focus:outline-none focus:border-[#6366f1]/40 transition-colors"
              />
              <motion.button
                whileHover={{ backgroundColor: '#4f46e5' }}
                transition={{ duration: 0.2 }}
                className="px-4 py-2.5 rounded-xl bg-[#6366f1] text-white text-sm font-bold shadow-lg shadow-indigo-900/30"
              >
                <ArrowUpRight size={16} />
              </motion.button>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([group, links], gi) => (
            <motion.div 
              key={group}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 + gi * 0.1, ease: EASE_OUT_EXPO }}
            >
              <p className="text-xs font-bold text-zinc-500 tracking-[0.15em] uppercase mb-6">
                {group}
              </p>
              <ul className="flex flex-col gap-3.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="link-underline text-[14px] text-zinc-500 hover:text-zinc-200 transition-colors duration-300 font-medium"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="pt-8 border-t border-white/[0.06] flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <p className="text-xs text-zinc-600 font-medium">
            © 2026 Kurdistan AI. All rights reserved.
          </p>
          <div className="flex items-center gap-8">
            {['Privacy Policy', 'Terms of Service', 'Security'].map((item) => (
              <a
                key={item}
                href="#"
                className="text-xs text-zinc-600 hover:text-zinc-400 transition-colors duration-300 font-medium"
              >
                {item}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
