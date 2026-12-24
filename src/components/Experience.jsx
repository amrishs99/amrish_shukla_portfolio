import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function Experience() {
  return (
    <section
      id="experience"
      className="relative border-t border-white/5 bg-gradient-to-b from-[#060B18] via-[#081126] to-[#060B18] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="03 // EXPERIENCE"
          title="Professional Experience"
          subtitle="Hands-on industry training and apprenticeship experience building web interfaces and practicing Python development."
        />

        {/* Vertical Timeline */}
        <div className="relative mx-auto max-w-4xl pl-6 sm:pl-10">
          {/* Vertical Spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2.5 w-px bg-gradient-to-b from-cyan-400 via-blue-500/50 to-transparent sm:left-4"
          />

          {EXPERIENCE.map((item, idx) => (
            <motion.div
              key={item.company + item.duration}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="relative pb-4"
            >
              {/* Timeline Node */}
              <span
                aria-hidden="true"
                className="absolute top-6 -left-[22px] flex h-5 w-5 items-center justify-center rounded-full border-2 border-cyan-400 bg-[#060B18] shadow-[0_0_14px_rgba(34,211,238,0.65)] sm:-left-[32px]"
              >
                <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
              </span>

              <div className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8">
                <div className="flex flex-col gap-3 border-b border-white/10 pb-5 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1 font-mono text-xs text-cyan-300">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>
                        {item.duration} &bull; {item.totalDuration}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-white sm:text-2xl">
                      {item.position}
                    </h3>
                    <div className="mt-1.5 flex flex-wrap items-center gap-4 text-sm text-slate-300">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-blue-300">
                        <Briefcase className="h-4 w-4 text-cyan-400" />
                        {item.company}
                      </span>
                      <span className="inline-flex items-center gap-1 text-slate-400">
                        <MapPin className="h-3.5 w-3.5 text-slate-400" />
                        Lucknow, Uttar Pradesh
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-5">
                  <p className="mb-3 font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase">
                    Key Responsibilities &amp; Training
                  </p>
                  <ul className="space-y-3">
                    {item.responsibilities.map((task, taskIdx) => (
                      <motion.li
                        key={task}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.35, delay: 0.1 + taskIdx * 0.08 }}
                        className="flex items-start gap-3 text-sm leading-relaxed text-slate-300 sm:text-base"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                        <span>{task}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
