import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, FolderKanban, Layers, Sparkles } from 'lucide-react';
import { PROJECTS, SKILL_CATEGORIES } from '../data/portfolioData';

const TOTAL_TECHNOLOGIES = SKILL_CATEGORIES.reduce(
  (sum, category) => sum + category.items.length,
  0
);

const STATS = [
  {
    id: 'projects-built',
    label: 'Projects Built',
    value: PROJECTS.length,
    suffix: '',
    detail: 'Full-Stack, React, Django & Web Apps',
    icon: FolderKanban,
    accent: 'from-cyan-500/20 to-blue-500/10 border-cyan-400/35 text-cyan-300',
    glowColor: 'rgba(34, 211, 238, 0.45)',
  },
  {
    id: 'technologies-used',
    label: 'Technologies Used',
    value: TOTAL_TECHNOLOGIES,
    suffix: '',
    detail: 'Frameworks, Languages, DBs & Tools',
    icon: Cpu,
    accent: 'from-purple-500/20 to-blue-500/10 border-purple-400/35 text-purple-300',
    glowColor: 'rgba(168, 85, 247, 0.45)',
  },
  {
    id: 'major-skills',
    label: 'Major Skills',
    value: SKILL_CATEGORIES.length,
    suffix: '',
    detail: 'Frontend, Backend, DB, Python & Tools',
    icon: Layers,
    accent: 'from-blue-500/20 to-cyan-500/10 border-blue-400/35 text-cyan-200',
    glowColor: 'rgba(59, 130, 246, 0.45)',
  },
  {
    id: 'learning-mindset',
    label: 'Learning Mindset',
    value: 100,
    suffix: '%',
    detail: 'Continuous Growth & Problem Solving',
    icon: Sparkles,
    accent: 'from-purple-500/20 to-cyan-500/10 border-cyan-400/35 text-cyan-300',
    glowColor: 'rgba(34, 211, 238, 0.45)',
  },
];

function StatCard({ stat, index, shouldAnimate }) {
  const [displayValue, setDisplayValue] = useState(0);
  const [completed, setCompleted] = useState(false);
  const Icon = stat.icon;

  useEffect(() => {
    if (!shouldAnimate) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const duration = prefersReducedMotion ? 0 : 1350;
    const start = performance.now();
    let rafId = null;

    const tick = (now) => {
      const elapsed = now - start;
      const progress = duration === 0 ? 1 : Math.min(1, elapsed / duration);
      // Smooth ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * stat.value));

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(stat.value);
        setCompleted(true);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [shouldAnimate, stat.value]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="glass-card glass-card-hover group relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-cyan-400/40 hover:shadow-[0_18px_38px_-14px_rgba(2,6,23,0.9),0_0_24px_-6px_rgba(168,85,247,0.3)]"
    >
      {/* Subtle Neon Cyan + Purple Top Accent Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-purple-500/70 via-blue-400/70 to-cyan-400/70 opacity-60 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase">
            {stat.label}
          </p>
          <p
            className="mt-2 font-mono text-3xl font-extrabold tracking-tight text-white tabular-nums transition-all duration-500 sm:text-4xl"
            style={
              completed
                ? { textShadow: `0 0 18px ${stat.glowColor}` }
                : undefined
            }
          >
            {displayValue}
            <span className="text-cyan-400">{stat.suffix}</span>
          </p>
        </div>

        <span
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border bg-gradient-to-br transition-transform duration-300 group-hover:scale-110 ${stat.accent}`}
        >
          <Icon className="h-5 w-5" />
        </span>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-slate-400 sm:text-sm">
        {stat.detail}
      </p>
    </motion.div>
  );
}

export function StatsCounter() {
  const sectionRef = useRef(null);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || hasEntered) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasEntered]);

  return (
    <section
      ref={sectionRef}
      aria-label="Portfolio Statistics"
      className="relative border-t border-white/5 bg-[#060B18] py-12 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat, idx) => (
            <StatCard
              key={stat.id}
              stat={stat}
              index={idx}
              shouldAnimate={hasEntered}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
