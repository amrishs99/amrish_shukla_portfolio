import { motion } from 'framer-motion';
import { Award, Calendar, GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function Education() {
  return (
    <section
      id="education"
      className="relative border-t border-white/5 bg-gradient-to-b from-[#060B18] via-[#081024] to-[#060B18] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="05 // ACADEMIC BACKGROUND"
          title="My Education"
          subtitle="Academic qualifications in computer science, computer applications, and foundational studies."
        />

        {/* Vertical Timeline */}
        <div className="relative mx-auto max-w-4xl pl-6 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-4 left-2.5 w-px bg-gradient-to-b from-cyan-400 via-blue-500/45 to-transparent sm:left-4"
          />

          <div className="space-y-6">
            {EDUCATION.map((edu, idx) => (
              <motion.div
                key={edu.degree + edu.year}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
                className="relative"
              >
                {/* Timeline Node */}
                <span
                  aria-hidden="true"
                  className="absolute top-6 -left-[22px] flex h-5 w-5 items-center justify-center rounded-full border-2 border-blue-400 bg-[#060B18] shadow-[0_0_10px_rgba(59,130,246,0.5)] sm:-left-[32px]"
                >
                  <span className="h-2 w-2 rounded-full bg-cyan-400" />
                </span>

                <div className="glass-card glass-card-hover flex flex-col justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-4">
                    <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-cyan-400 sm:flex">
                      {idx === 0 ? (
                        <GraduationCap className="h-5 w-5" />
                      ) : (
                        <Award className="h-5 w-5" />
                      )}
                    </span>
                    <div>
                      <span className="font-mono text-[11px] font-semibold tracking-wider text-blue-300 uppercase">
                        {edu.type}
                      </span>
                      <h3 className="mt-1 text-lg font-bold text-white">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 text-sm text-slate-300">
                        {edu.institution}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0 self-start sm:self-center">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1.5 font-mono text-xs font-semibold text-cyan-300">
                      <Calendar className="h-3.5 w-3.5" />
                      {edu.year}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
