import { useState } from 'react';
import { motion } from 'framer-motion';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { MobileCardSlider } from './MobileCardSlider';
import { SectionHeader } from './SectionHeader';
import { TechIcon } from './TechIcons';

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      id="skills"
      className="relative overflow-x-hidden border-t border-white/5 bg-[#060B18] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="02 // TECHNICAL SKILLS"
          title="Skills & Technologies"
          subtitle="Core web development, Python, database, and tooling technologies I use to build responsive and functional applications."
          rightSlot={
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  selectedCategory === 'all'
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md shadow-blue-600/25'
                    : 'border border-white/10 bg-white/[0.03] text-slate-300 hover:border-blue-400/35 hover:text-white'
                }`}
              >
                All
              </button>
              {SKILL_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    selectedCategory === cat.id
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md shadow-blue-600/25'
                      : 'border border-white/10 bg-white/[0.03] text-slate-300 hover:border-blue-400/35 hover:text-white'
                  }`}
                >
                  {cat.shortLabel}
                </button>
              ))}
            </div>
          }
        />

        <MobileCardSlider
          desktopGridClass="md:grid-cols-2"
          resetKey={selectedCategory}
          ariaLabel="Skill categories"
        >
          {visibleCategories.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="glass-card glass-card-hover rounded-2xl p-4 sm:p-6"
            >
              <div className="mb-3.5 sm:mb-5">
                <div className="flex items-center justify-between pb-3 sm:pb-3.5">
                  <h3 className="text-base font-bold text-white sm:text-lg">
                    {category.label}
                  </h3>
                  <span className="rounded-full border border-blue-400/25 bg-blue-500/10 px-2.5 py-0.5 font-mono text-[11px] text-cyan-300">
                    {category.items.length} skills
                  </span>
                </div>
                <div className="h-px w-full overflow-hidden bg-white/10">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full origin-left bg-gradient-to-r from-blue-500 via-cyan-400 to-transparent"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                {category.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="group flex items-center gap-2 rounded-xl border border-white/8 bg-[#070E21]/80 px-2.5 py-2 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/40 hover:bg-blue-500/10 hover:shadow-[0_4px_14px_rgba(34,211,238,0.12)] sm:gap-3 sm:px-3.5 sm:py-2.5"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#0B1633] transition-transform duration-200 group-hover:scale-110 sm:h-8 sm:w-8">
                      <TechIcon icon={skill.icon} className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    </span>
                    <span className="truncate text-xs font-medium text-slate-200 group-hover:text-white sm:text-sm">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </MobileCardSlider>
      </div>
    </section>
  );
}
