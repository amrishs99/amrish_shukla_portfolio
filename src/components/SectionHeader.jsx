import { motion } from 'framer-motion';

export function SectionHeader({ eyebrow, title, subtitle, rightSlot }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45 }}
      className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between"
    >
      <div className="max-w-2xl">
        <p className="mb-2 font-mono text-xs font-semibold tracking-[0.2em] text-cyan-400 uppercase">
          {eyebrow}
        </p>
        <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-3 text-base leading-relaxed text-slate-400">
            {subtitle}
          </p>
        )}
      </div>
      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </motion.div>
  );
}
