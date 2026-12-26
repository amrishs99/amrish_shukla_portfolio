import { useEffect, useRef, useState } from 'react';
import { Braces, Code2, Cpu, Database, Sparkles, Terminal } from 'lucide-react';

const NAME_TEXT = 'AMRISH SHUKLA';
const MIN_DURATION_MS = 3000;
const MAX_WAIT_MS = 7500;
const EXIT_DURATION_MS = 620;

const STARS = [
  { top: '10%', left: '12%', size: 'h-1 w-1', delay: '0s', color: 'bg-cyan-200/80' },
  { top: '18%', left: '28%', size: 'h-1 w-1', delay: '0.5s', color: 'bg-purple-300/75' },
  { top: '24%', left: '42%', size: 'h-1.5 w-1.5', delay: '0.9s', color: 'bg-cyan-300/85' },
  { top: '15%', left: '66%', size: 'h-1 w-1', delay: '1.2s', color: 'bg-blue-200/80' },
  { top: '28%', left: '88%', size: 'h-1.5 w-1.5', delay: '0.4s', color: 'bg-purple-200/85' },
  { top: '48%', left: '8%', size: 'h-1 w-1', delay: '1.4s', color: 'bg-cyan-200/70' },
  { top: '66%', left: '18%', size: 'h-1 w-1', delay: '1.6s', color: 'bg-purple-300/75' },
  { top: '78%', left: '38%', size: 'h-1.5 w-1.5', delay: '0.8s', color: 'bg-cyan-200/80' },
  { top: '84%', left: '58%', size: 'h-1 w-1', delay: '1.1s', color: 'bg-blue-300/75' },
  { top: '72%', left: '84%', size: 'h-1.5 w-1.5', delay: '0.3s', color: 'bg-cyan-300/85' },
  { top: '88%', left: '74%', size: 'h-1 w-1', delay: '1.8s', color: 'bg-purple-200/75' },
  { top: '54%', left: '92%', size: 'h-1 w-1', delay: '0.6s', color: 'bg-cyan-200/80' },
];

/**
 * Full-screen futuristic cinematic intro preloader.
 * Stays visible for at least 3000ms AND until the page finishes loading,
 * then smoothly transitions out to reveal the existing portfolio.
 */
export function CinematicPreloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const [planetEntered, setPlanetEntered] = useState(false);

  const minElapsedRef = useRef(false);
  const pageReadyRef = useRef(
    typeof document !== 'undefined' && document.readyState === 'complete'
  );
  const finishedRef = useRef(false);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Trigger planet scale-up shortly after mount
    const planetTimer = setTimeout(() => setPlanetEntered(true), 180);

    const startTime = performance.now();
    let rafId = null;

    const triggerExit = () => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      setProgress(100);

      // Brief pause at 100% with planet glow boost, then cinematic fade + zoom out
      setTimeout(() => {
        setIsExiting(true);
        setTimeout(() => {
          document.body.style.overflow = prevOverflow;
          if (typeof onComplete === 'function') {
            onComplete();
          }
        }, EXIT_DURATION_MS);
      }, 140);
    };

    const checkReadyToExit = () => {
      if (minElapsedRef.current && pageReadyRef.current) {
        triggerExit();
      }
    };

    // Minimum 3000ms guarantee
    const minTimer = setTimeout(() => {
      minElapsedRef.current = true;
      checkReadyToExit();
    }, MIN_DURATION_MS);

    // Graceful fallback if an external resource stalls window.load
    const maxSafetyTimer = setTimeout(() => {
      pageReadyRef.current = true;
      minElapsedRef.current = true;
      triggerExit();
    }, MAX_WAIT_MS);

    const onWindowLoad = () => {
      pageReadyRef.current = true;
      checkReadyToExit();
    };

    if (!pageReadyRef.current) {
      window.addEventListener('load', onWindowLoad, { once: true });
    }

    // Smooth 60 FPS progress counter synced to the 3s minimum + page readiness
    const tickProgress = (now) => {
      if (finishedRef.current) return;
      const elapsed = now - startTime;
      const timeRatio = Math.min(1, elapsed / MIN_DURATION_MS);
      const eased = 1 - Math.pow(1 - timeRatio, 2.2);
      const cap = pageReadyRef.current ? 99 : 92;
      const nextValue = Math.min(cap, Math.floor(eased * cap));
      setProgress((prev) => (nextValue > prev ? nextValue : prev));

      if (elapsed < MAX_WAIT_MS) {
        rafId = requestAnimationFrame(tickProgress);
      }
    };

    rafId = requestAnimationFrame(tickProgress);

    return () => {
      document.body.style.overflow = prevOverflow;
      clearTimeout(planetTimer);
      clearTimeout(minTimer);
      clearTimeout(maxSafetyTimer);
      window.removeEventListener('load', onWindowLoad);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [onComplete]);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Amrish Shukla Portfolio"
      className={`fixed inset-0 z-[10000] flex items-center justify-center overflow-hidden bg-[#030612] transition-all duration-[620ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isExiting
          ? 'pointer-events-none scale-[1.04] opacity-0'
          : 'scale-100 opacity-100'
      }`}
    >
      {/* Atmospheric Deep Navy + Radial Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_48%,rgba(59,130,246,0.14),transparent_52%),radial-gradient(circle_at_25%_55%,rgba(124,58,237,0.1),transparent_48%)]"
      />

      {/* Top-Right Purple Cinematic Light Beam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-20 h-[420px] w-[520px] -rotate-12 rounded-full bg-gradient-to-bl from-purple-600/35 via-fuchsia-500/15 to-transparent blur-[110px]"
      />

      {/* Bottom-Right Electric Cyan Light Beam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -bottom-28 h-[380px] w-[480px] rotate-12 rounded-full bg-gradient-to-tl from-cyan-400/30 via-blue-500/15 to-transparent blur-[110px]"
      />

      {/* Subtle Twinkling Stars & Particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {STARS.map((star, idx) => (
          <span
            key={idx}
            style={{ top: star.top, left: star.left, animationDelay: star.delay }}
            className={`absolute animate-pulse rounded-full shadow-[0_0_8px_rgba(34,211,238,0.75)] ${star.color} ${star.size}`}
          />
        ))}
      </div>

      {/* Wide Horizontal Composition */}
      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-6 py-8 sm:px-10 lg:grid-cols-12 lg:gap-14">
        {/* Left Side: Name, Subtitle, Underline & Loading Bar */}
        <div className="order-2 text-center lg:order-1 lg:col-span-7 lg:text-left">
          {/* Eyebrow */}
          <p className="mb-3 font-mono text-[11px] font-semibold tracking-[0.28em] text-cyan-300 uppercase sm:text-xs">
            PORTFOLIO SYSTEM // V2.0
          </p>

          {/* Letter-by-letter Name Reveal — Sharp & Clean */}
          <h1
            aria-label={NAME_TEXT}
            className="text-3xl font-extrabold leading-tight tracking-[0.06em] text-white antialiased sm:text-5xl lg:text-[3.5rem]"
            style={{
              textShadow: '0 4px 16px rgba(56, 189, 248, 0.16)',
            }}
          >
            {NAME_TEXT.split('').map((char, idx) => (
              <span
                key={idx}
                style={{ animationDelay: `${0.18 + idx * 0.045}s` }}
                className="animate-preloader-letter inline-block"
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </h1>

          {/* Subtitle */}
          <p className="mt-4 font-mono text-xs font-semibold tracking-[0.24em] text-slate-200 uppercase sm:text-sm">
            PYTHON <span className="text-purple-400">&times;</span> DJANGO{' '}
            <span className="text-cyan-400">&times;</span> REACT
          </p>

          {/* Animated Glowing Purple/Cyan Underline */}
          <div className="mx-auto mt-4 h-[2px] w-56 overflow-hidden rounded-full bg-white/10 sm:w-72 lg:mx-0">
            <div className="animate-preloader-line h-full w-full rounded-full bg-gradient-to-r from-purple-500 via-blue-400 to-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.75)]" />
          </div>

          {/* Sleek Loading Progress Bar & Counter */}
          <div className="mx-auto mt-9 max-w-md lg:mx-0">
            <div className="mb-2.5 flex items-center justify-between font-mono text-xs tracking-widest sm:text-sm">
              <span className="font-medium text-cyan-300">
                INITIALIZING PORTFOLIO...
              </span>
              <span className="font-bold text-white tabular-nums">
                {progress}%
              </span>
            </div>

            <div className="relative h-2 w-full overflow-hidden rounded-full border border-cyan-400/25 bg-[#091229] shadow-inner">
              <div
                style={{ width: `${progress}%` }}
                className="relative h-full overflow-hidden rounded-full bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-400 shadow-[0_0_16px_rgba(34,211,238,0.75)] transition-[width] duration-150 ease-out"
              >
                <span className="animate-preloader-shimmer absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/70 to-transparent" />
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Glowing Blue-Purple Planet + Elliptical & Circular Orbits */}
        <div className="order-1 flex justify-center lg:order-2 lg:col-span-5">
          <div
            className={`relative flex h-60 w-60 items-center justify-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:h-76 sm:w-76 lg:h-[360px] lg:w-[360px] ${
              planetEntered ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
            }`}
          >
            {/* Outer Atmospheric Glow (intensifies briefly on exit) */}
            <div
              aria-hidden="true"
              className={`absolute inset-4 rounded-full bg-gradient-to-tr from-purple-600/40 via-blue-500/35 to-cyan-400/40 blur-3xl transition-all duration-500 ${
                isExiting ? 'scale-125 opacity-100' : 'scale-100 opacity-85'
              }`}
            />

            {/* Decorative Elliptical Orbital Paths (Bright & Sharp SVG Rings) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 360 360"
              className="animate-orbit-cw-slow pointer-events-none absolute inset-0 h-full w-full overflow-visible"
            >
              <ellipse
                cx="180"
                cy="180"
                rx="172"
                ry="88"
                transform="rotate(-24 180 180)"
                fill="none"
                stroke="rgba(34, 211, 238, 0.55)"
                strokeWidth="1.5"
                strokeDasharray="8 6"
              />
              <ellipse
                cx="180"
                cy="180"
                rx="164"
                ry="80"
                transform="rotate(28 180 180)"
                fill="none"
                stroke="rgba(168, 85, 247, 0.55)"
                strokeWidth="1.5"
              />
            </svg>

            {/* Orbital Ring 1 (Outer Circular Orbit with Upright Neon Glass Icon Holders) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-1"
            >
              <div className="animate-orbit-cw relative h-full w-full rounded-full border-[1.5px] border-cyan-400/65 shadow-[0_0_20px_rgba(34,211,238,0.28)]">
                <div className="animate-counter-cw absolute -top-4 left-1/2 -translate-x-1/2 sm:-top-5">
                  <div className="animate-holder-subtle rounded-full bg-gradient-to-tr from-purple-500 via-blue-400 to-cyan-400 p-[1.5px] shadow-[0_0_16px_rgba(34,211,238,0.55),0_0_24px_rgba(168,85,247,0.4)]">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#060D24]/95 text-cyan-300 backdrop-blur-md sm:h-9 sm:w-9">
                      <Code2 className="h-4 w-4" />
                    </div>
                  </div>
                </div>
                <div className="animate-counter-cw absolute -bottom-4 left-1/2 -translate-x-1/2 sm:-bottom-5">
                  <div
                    className="animate-holder-subtle rounded-full bg-gradient-to-tr from-cyan-400 via-purple-500 to-fuchsia-400 p-[1.5px] shadow-[0_0_16px_rgba(168,85,247,0.55),0_0_24px_rgba(34,211,238,0.35)]"
                    style={{ animationDelay: '1.2s' }}
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#060D24]/95 text-purple-300 backdrop-blur-md sm:h-9 sm:w-9">
                      <Database className="h-4 w-4" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Orbital Ring 2 (Middle Counter-Rotating Orbit with Upright Neon Glass Icon Holders) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-7 sm:inset-8"
            >
              <div className="animate-orbit-ccw relative h-full w-full rounded-full border-[1.5px] border-purple-400/70 shadow-[0_0_20px_rgba(168,85,247,0.28)]">
                <div className="animate-counter-ccw absolute top-1/2 -left-4 -translate-y-1/2 sm:-left-5">
                  <div
                    className="animate-holder-subtle rounded-full bg-gradient-to-tr from-purple-500 via-blue-400 to-cyan-400 p-[1.5px] shadow-[0_0_16px_rgba(59,130,246,0.55),0_0_24px_rgba(168,85,247,0.4)]"
                    style={{ animationDelay: '0.6s' }}
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#060D24]/95 text-cyan-200 backdrop-blur-md sm:h-9 sm:w-9">
                      <Terminal className="h-4 w-4" />
                    </div>
                  </div>
                </div>
                <div className="animate-counter-ccw absolute top-1/2 -right-4 -translate-y-1/2 sm:-right-5">
                  <div
                    className="animate-holder-subtle rounded-full bg-gradient-to-tr from-cyan-400 via-blue-500 to-purple-500 p-[1.5px] shadow-[0_0_16px_rgba(34,211,238,0.55),0_0_24px_rgba(168,85,247,0.4)]"
                    style={{ animationDelay: '1.8s' }}
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#060D24]/95 text-cyan-300 backdrop-blur-md sm:h-9 sm:w-9">
                      <Cpu className="h-4 w-4" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Orbital Ring 3 (Inner Slow Orbit with Diagonal Upright Neon Glass Icon Holders) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-14 sm:inset-16"
            >
              <div className="animate-orbit-cw-slow relative h-full w-full rounded-full border-[1.5px] border-blue-400/55 shadow-[0_0_16px_rgba(59,130,246,0.22)]">
                <div className="animate-counter-cw-slow absolute top-[12%] right-[12%] translate-x-1/2 -translate-y-1/2">
                  <div
                    className="animate-holder-subtle rounded-full bg-gradient-to-tr from-purple-500 to-cyan-400 p-[1.5px] shadow-[0_0_14px_rgba(168,85,247,0.5),0_0_20px_rgba(34,211,238,0.3)]"
                    style={{ animationDelay: '0.9s' }}
                  >
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#060D24]/95 text-purple-200 backdrop-blur-md sm:h-8 sm:w-8">
                      <Braces className="h-3.5 w-3.5" />
                    </div>
                  </div>
                </div>
                <div className="animate-counter-cw-slow absolute bottom-[12%] left-[12%] -translate-x-1/2 translate-y-1/2">
                  <div
                    className="animate-holder-subtle rounded-full bg-gradient-to-tr from-cyan-400 to-purple-500 p-[1.5px] shadow-[0_0_14px_rgba(34,211,238,0.5),0_0_20px_rgba(168,85,247,0.3)]"
                    style={{ animationDelay: '2.1s' }}
                  >
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#060D24]/95 text-cyan-200 backdrop-blur-md sm:h-8 sm:w-8">
                      <Sparkles className="h-3.5 w-3.5" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Glowing 3D Blue-Purple Planet Core */}
            <div
              className={`relative h-28 w-28 overflow-hidden rounded-full transition-all duration-500 sm:h-36 sm:w-36 lg:h-44 lg:w-44 ${
                isExiting ? 'scale-105' : 'scale-100'
              }`}
              style={{
                background:
                  'radial-gradient(circle at 28% 25%, #A5F3FC 0%, #38BDF8 18%, #2563EB 44%, #6D28D9 74%, #17123B 100%)',
                boxShadow: isExiting
                  ? '0 0 75px rgba(56,189,248,0.8), 0 0 120px rgba(147,51,234,0.65), inset 6px 6px 24px rgba(165,243,252,0.45), inset -18px -20px 36px rgba(3,6,18,0.88)'
                  : '0 0 50px rgba(56,189,248,0.5), 0 0 90px rgba(147,51,234,0.42), inset 5px 5px 20px rgba(165,243,252,0.35), inset -18px -20px 36px rgba(3,6,18,0.88)',
              }}
            >
              {/* Atmospheric Specular Rim & Purple Terminator */}
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_76%_80%,rgba(168,85,247,0.42),transparent_55%)]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full ring-1 ring-inset ring-cyan-200/35"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
