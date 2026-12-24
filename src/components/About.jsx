import { motion } from 'framer-motion';
import {
  Database,
  Globe,
  Languages,
  Layout,
  Plug,
  Server,
  Sparkles,
  Terminal,
} from 'lucide-react';
import {
  ABOUT_HIGHLIGHTS,
  LANGUAGES,
  PERSONAL_INFO,
  SOFT_SKILLS,
} from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const HIGHLIGHT_ICONS = {
  globe: Globe,
  terminal: Terminal,
  layout: Layout,
  server: Server,
  database: Database,
  plug: Plug,
};

export function About() {
  return (
    <section
      id="about"
      className="relative border-t border-white/5 bg-gradient-to-b from-[#060B18] via-[#081024] to-[#060B18] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="01 // ABOUT ME"
          title="About Me"
          subtitle={PERSONAL_INFO.summary}
        />

        {/* Introduction + Soft Skills & Languages */}
        <div className="mb-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="glass-card rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <h3 className="mb-4 text-lg font-bold text-white">
              Who I Am &amp; What I Build
            </h3>
            <div className="space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              {PERSONAL_INFO.aboutIntro.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-2.5 border-t border-white/10 pt-5 font-mono text-xs text-slate-300">
              <span className="rounded-lg border border-blue-400/25 bg-blue-500/10 px-3 py-1.5 text-cyan-300">
                Base: {PERSONAL_INFO.location}
              </span>
              <span className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5">
                Hometown: {PERSONAL_INFO.permanentLocation}
              </span>
            </div>
          </motion.div>

          {/* Soft Skills & Languages Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="glass-card flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="mb-4 flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-blue-400/30 bg-blue-500/10 text-cyan-400">
                  <Sparkles className="h-4 w-4" />
                </span>
                <h3 className="text-lg font-bold text-white">
                  Soft Skills &amp; Strengths
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {SOFT_SKILLS.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-xl border border-blue-400/20 bg-blue-500/10 px-3.5 py-2 text-xs font-medium text-slate-200 sm:text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 border-t border-white/10 pt-5">
              <div className="mb-3 flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-500/10 text-cyan-400">
                  <Languages className="h-4 w-4" />
                </span>
                <h4 className="text-sm font-bold text-white">Languages</h4>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {LANGUAGES.map((lang) => (
                  <span
                    key={lang}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs font-medium text-cyan-300"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Highlighted Focus Areas */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ABOUT_HIGHLIGHTS.map((area, idx) => {
            const Icon = HIGHLIGHT_ICONS[area.iconKey] || Globe;
            return (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="glass-card glass-card-hover rounded-2xl p-6"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/30 bg-gradient-to-br from-blue-500/20 to-cyan-500/10 text-cyan-400">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-white">{area.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {area.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
