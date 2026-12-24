import { Children, useCallback, useEffect, useRef, useState } from 'react';

/**
 * Selectively turns oversized card collections into an automatic, infinite-looping
 * CSS scroll-snap horizontal carousel on mobile (< 768px), while keeping the
 * exact desktop/laptop grid layout unchanged at md+ breakpoints.
 */
export function MobileCardSlider({
  children,
  desktopGridClass,
  resetKey,
  autoSlideMs = 3500,
  ariaLabel = 'Card carousel',
}) {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevResetKey, setPrevResetKey] = useState(resetKey);
  const [isPaused, setIsPaused] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(max-width: 767px)').matches
      : false
  );

  const items = Children.toArray(children);
  const count = items.length;

  if (prevResetKey !== resetKey) {
    setPrevResetKey(resetKey);
    setActiveIndex(0);
  }

  // Track mobile breakpoint (< 768px) so auto-slide only runs on mobile
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const onChange = (e) => setIsMobile(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Reset horizontal scroll position when filter/list changes
  useEffect(() => {
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: 'auto' });
    }
  }, [resetKey, count]);

  const scrollToSlide = useCallback((idx) => {
    const el = trackRef.current;
    if (!el) return;
    const target = el.children[idx];
    if (!target) return;

    // Use horizontal scrollTo on the track itself so vertical page scroll never jumps
    const targetLeft =
      target.offsetLeft - parseFloat(getComputedStyle(el).paddingLeft || '0');
    el.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: 'smooth',
    });
  }, []);

  // Automatic infinite-loop sliding every 3-4 seconds on mobile only
  useEffect(() => {
    if (!isMobile || count <= 1 || isPaused) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => {
        const next = (prev + 1) % count;
        scrollToSlide(next);
        return next;
      });
    }, autoSlideMs);

    return () => clearInterval(timer);
  }, [isMobile, count, isPaused, autoSlideMs, scrollToSlide]);

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el || count <= 1) return;

    const firstSlide = el.firstElementChild;
    if (!firstSlide) return;

    const slideWidth = firstSlide.getBoundingClientRect().width;
    const gap = 12; // matches gap-3 on mobile
    const step = slideWidth + gap;
    if (step <= 0) return;

    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll > 0 && el.scrollLeft >= maxScroll - 8) {
      setActiveIndex(count - 1);
      return;
    }

    const index = Math.round(el.scrollLeft / step);
    setActiveIndex(Math.max(0, Math.min(count - 1, index)));
  };

  const isSingle = count <= 1;

  return (
    <div
      className="relative"
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
      onTouchCancel={() => setIsPaused(false)}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div
        ref={trackRef}
        onScroll={handleScroll}
        role="region"
        aria-label={ariaLabel}
        className={`no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 pb-2 sm:-mx-6 sm:scroll-px-6 sm:px-6 md:mx-0 md:grid md:gap-6 md:overflow-visible md:px-0 md:pb-0 ${desktopGridClass}`}
      >
        {items.map((child, idx) => (
          <div
            key={child?.key ?? idx}
            className={`snap-start md:w-auto md:min-w-0 ${
              isSingle ? 'w-full shrink-0' : 'w-[86%] shrink-0 sm:w-[80%]'
            } flex flex-col [&>*]:h-full`}
          >
            {child}
          </div>
        ))}
      </div>

      {/* Subtle pagination dots — mobile only, hidden when 1 or fewer cards */}
      {count > 1 && (
        <div
          className="mt-3.5 flex items-center justify-center gap-2 md:hidden"
          aria-label="Slide pagination"
        >
          {items.map((child, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={child?.key ?? idx}
                type="button"
                onClick={() => {
                  setActiveIndex(idx);
                  scrollToSlide(idx);
                }}
                aria-label={`Go to slide ${idx + 1} of ${count}`}
                aria-current={isActive ? 'true' : undefined}
                className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                  isActive
                    ? 'w-6 bg-gradient-to-r from-blue-500 to-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.5)]'
                    : 'w-2 bg-slate-600/70 hover:bg-slate-400'
                }`}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
