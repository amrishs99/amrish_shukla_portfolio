import { useEffect, useRef, useState } from 'react';

/**
 * Lightweight neon-blue custom cursor for fine-pointer desktop devices.
 * Automatically disables on touch devices and when prefers-reduced-motion is enabled.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [ripples, setRipples] = useState([]);

  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const trailRef = useRef(null);

  const mousePos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const trailPos = useRef({ x: -100, y: -100 });
  const rafRef = useRef(null);

  useEffect(() => {
    const pointerQuery = window.matchMedia('(pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateEnabled = () => {
      setEnabled(pointerQuery.matches && !motionQuery.matches);
    };

    updateEnabled();
    pointerQuery.addEventListener('change', updateEnabled);
    motionQuery.addEventListener('change', updateEnabled);

    return () => {
      pointerQuery.removeEventListener('change', updateEnabled);
      motionQuery.removeEventListener('change', updateEnabled);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const interactiveSelector =
      'a, button, input, textarea, select, [role="button"], .glass-card-hover';

    const onMouseMove = (e) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      setIsVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }

      const target = e.target;
      if (target instanceof Element) {
        setIsHovering(Boolean(target.closest(interactiveSelector)));
      }
    };

    const onMouseLeave = () => {
      setIsVisible(false);
    };

    const onMouseDown = (e) => {
      const id = Date.now() + Math.random();
      setRipples((prev) => [...prev.slice(-3), { id, x: e.clientX, y: e.clientY }]);
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 600);
    };

    const animate = () => {
      // Smooth lerp for outer ring and trailing glow
      ringPos.current.x += (mousePos.current.x - ringPos.current.x) * 0.18;
      ringPos.current.y += (mousePos.current.y - ringPos.current.y) * 0.18;

      trailPos.current.x += (mousePos.current.x - trailPos.current.x) * 0.1;
      trailPos.current.y += (mousePos.current.y - trailPos.current.y) * 0.1;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0)`;
      }
      if (trailRef.current) {
        trailRef.current.style.transform = `translate3d(${trailPos.current.x}px, ${trailPos.current.y}px, 0)`;
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('mousedown', onMouseDown);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      {/* Lightweight trailing glow */}
      <div
        ref={trailRef}
        className={`fixed top-0 left-0 -mt-3 -ml-3 h-6 w-6 rounded-full bg-cyan-400/15 blur-md transition-opacity duration-300 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Outer glowing ring */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 rounded-full border transition-[width,height,margin,border-color,background-color,opacity] duration-200 ease-out ${
          isVisible ? 'opacity-100' : 'opacity-0'
        } ${
          isHovering
            ? '-mt-6 -ml-6 h-12 w-12 border-cyan-300/80 bg-blue-500/10 shadow-[0_0_18px_rgba(34,211,238,0.45)]'
            : '-mt-4 -ml-4 h-8 w-8 border-blue-400/60 bg-transparent shadow-[0_0_12px_rgba(59,130,246,0.3)]'
        }`}
      />

      {/* Small circular neon-blue center dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 -mt-1 -ml-1 h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.9)] transition-opacity duration-200 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Click ripple effects */}
      {ripples.map((r) => (
        <span
          key={r.id}
          style={{ left: r.x, top: r.y }}
          className="animate-cursor-ripple fixed h-7 w-7 rounded-full border border-cyan-400/70 bg-blue-500/10"
        />
      ))}
    </div>
  );
}
