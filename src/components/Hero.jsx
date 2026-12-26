import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Mail,
  MapPin,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { PERSONAL_INFO, PORTFOLIO_CONFIG } from '../data/portfolioData';
import { TechIcon } from './TechIcons';

export function Hero({ onDownloadResume }) {
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const titles = PERSONAL_INFO.animatedTitles;
    const currentFull = titles[titleIndex];

    const speed = isDeleting ? 40 : 75;
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        const next = currentFull.slice(0, displayedText.length + 1);
        setDisplayedText(next);
        if (next === currentFull) {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        const next = currentFull.slice(0, displayedText.length - 1);
        setDisplayedText(next);
        if (next === '') {
          setIsDeleting(false);
          setTitleIndex((prev) => (prev + 1) % titles.length);
        }
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, titleIndex]);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-grid-navy pt-24 pb-16 sm:pt-28 sm:pb-24"
    >
      {/* Subtle animated blue gradient background orbs */}
      <div
        aria-hidden="true"
        className="animate-orb-slow pointer-events-none absolute -top-32 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-blue-600/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="animate-orb-slow pointer-events-none absolute right-0 bottom-0 h-[380px] w-[380px] rounded-full bg-cyan-500/12 blur-[120px]"
        style={{ animationDelay: '-6s' }}
      />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column: Copy & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-3.5 py-1.5 text-xs font-medium text-cyan-300 backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
            <span>Open to Web &amp; Python Developer Opportunities</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.12]"
          >
            Hi, I&apos;m{' '}
            <span className="animate-gradient-x bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
              {PERSONAL_INFO.fullName}
            </span>
          </motion.h1>

          {/* Animated Role Typing Line */}
          <div className="mt-4 flex h-8 items-center font-mono text-base font-semibold text-cyan-300 sm:text-lg">
            <span className="mr-2 text-blue-400">&gt;</span>
            <span>{displayedText}</span>
            <span className="ml-1 inline-block h-5 w-2 animate-pulse bg-cyan-400" />
          </div>

          <p className="mt-4 text-lg font-semibold leading-snug text-slate-200 sm:text-xl">
            {PERSONAL_INFO.heroHeadline}
          </p>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-400">
            {PERSONAL_INFO.heroIntro}
          </p>

          {/* Primary Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onDownloadResume}
              className="btn-interactive inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 hover:shadow-blue-500/45"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </button>

            <a
              href="#projects"
              className="btn-interactive inline-flex items-center gap-2 rounded-xl border border-blue-400/30 bg-[#0B1530]/80 px-5 py-3 text-sm font-semibold text-slate-100 backdrop-blur-md hover:border-cyan-400/60 hover:bg-blue-500/15 hover:shadow-[0_0_20px_rgba(34,211,238,0.2)]"
            >
              Explore My Projects
              <ArrowRight className="h-4 w-4 text-cyan-400" />
            </a>

            <a
              href="#contact"
              className="btn-interactive inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-slate-300 hover:border-blue-400/35 hover:text-white hover:shadow-[0_0_16px_rgba(59,130,246,0.18)]"
            >
              <Mail className="h-4 w-4 text-blue-400" />
              Contact Me
            </a>
          </div>

          {/* Quick Location & Identity Strip */}
          <div className="mt-8 flex flex-wrap items-center gap-3 text-xs text-slate-400 sm:text-sm">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5">
              <MapPin className="h-3.5 w-3.5 text-cyan-400" />
              {PERSONAL_INFO.location}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5">
              <UserCheck className="h-3.5 w-3.5 text-blue-400" />
              {PERSONAL_INFO.title}
            </span>
          </div>
        </motion.div>

        {/* Right Column: Replaceable Profile Photo Frame + Floating Tech Icons */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="relative flex justify-center lg:col-span-5"
        >
          <div className="relative w-full max-w-[360px]">
            {/* Subtle glowing backdrop behind frame */}
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-blue-600/25 via-cyan-500/15 to-transparent blur-2xl"
            />

            {/* Floating Tech Badges */}
            <div className="animate-float-slow absolute -top-4 -left-3 z-20 flex items-center gap-2 rounded-xl border border-blue-400/30 bg-[#0B1530]/95 px-3 py-2 shadow-xl backdrop-blur-md">
              <TechIcon icon="react" className="h-5 w-5" />
              <span className="font-mono text-xs font-medium text-slate-200">
                React.js
              </span>
            </div>

            <div
              className="animate-float-slow absolute -right-3 top-10 z-20 flex items-center gap-2 rounded-xl border border-blue-400/30 bg-[#0B1530]/95 px-3 py-2 shadow-xl backdrop-blur-md"
              style={{ animationDelay: '1.2s' }}
            >
              <TechIcon icon="python" className="h-5 w-5" />
              <span className="font-mono text-xs font-medium text-slate-200">
                Python
              </span>
            </div>

            <div
              className="animate-float-slow absolute -bottom-4 -left-2 z-20 flex items-center gap-2 rounded-xl border border-blue-400/30 bg-[#0B1530]/95 px-3 py-2 shadow-xl backdrop-blur-md"
              style={{ animationDelay: '2.1s' }}
            >
              <TechIcon icon="django" className="h-5 w-5" />
              <span className="font-mono text-xs font-medium text-slate-200">
                Django &amp; Flask
              </span>
            </div>

            <div
              className="animate-float-slow absolute right-4 -bottom-5 z-20 flex items-center gap-2 rounded-xl border border-blue-400/30 bg-[#0B1530]/95 px-3 py-2 shadow-xl backdrop-blur-md"
              style={{ animationDelay: '0.7s' }}
            >
              <TechIcon icon="javascript" className="h-5 w-5" />
              <span className="font-mono text-xs font-medium text-slate-200">
                JavaScript
              </span>
            </div>

            {/* Profile Card / Replaceable Photo Placeholder */}
            <div className="glass-card glow-border-pulse animate-float-gentle group relative overflow-hidden rounded-3xl border-blue-400/30 p-5">
              <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="font-mono text-[11px] text-slate-400">
                  amrish_shukla.profile
                </span>
              </div>

              {PORTFOLIO_CONFIG.profileImagePath ? (
                <div className="aspect-[4/4.3] w-full overflow-hidden rounded-2xl border border-blue-400/20 bg-slate-900">
                  <img
                    src={PORTFOLIO_CONFIG.profileImagePath}
                    alt={`${PERSONAL_INFO.fullName} — ${PERSONAL_INFO.title}`}
                    width={640}
                    height={827}
                    decoding="async"
                    fetchPriority="high"
                    className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
              ) : (
                <div className="relative flex aspect-[4/4.3] w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed border-blue-400/30 bg-gradient-to-b from-[#0C1836] to-[#070E20] p-6 text-center">
                  <div className="mb-4 flex h-24 w-24 items-center justify-center rounded-full border-2 border-cyan-400/40 bg-gradient-to-br from-blue-600/30 to-cyan-500/20 shadow-inner shadow-blue-500/20 transition-transform duration-500 ease-out group-hover:scale-105">
                    <span className="text-3xl font-extrabold tracking-tight text-cyan-200">
                      AS
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-slate-200">
                    {PERSONAL_INFO.fullName}
                  </p>
                  <p className="mt-1 font-mono text-xs text-cyan-400">
                    Profile Photo Placeholder
                  </p>
                  <p className="mt-3 max-w-[220px] text-[11px] leading-relaxed text-slate-400">
                    Replaceable photo slot — add your image path in{' '}
                    <code className="text-blue-300">portfolioData.js</code>
                  </p>
                </div>
              )}

              <div className="mt-4 flex items-center justify-between rounded-xl border border-white/10 bg-[#060B18]/70 px-3.5 py-2.5">
                <div>
                  <p className="text-xs font-semibold text-white">
                    {PERSONAL_INFO.fullName}
                  </p>
                  <p className="font-mono text-[11px] text-slate-400">
                    Lucknow, UP &bull; India
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-1 font-mono text-[11px] text-cyan-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                  Developer
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
