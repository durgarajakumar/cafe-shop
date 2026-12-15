import { useEffect, useRef, useState } from 'react';
import { useAurelleStore } from '../../store/useAurelleStore';

export function MagneticCursor() {
  const cursorLabel = useAurelleStore((s) => s.cursorLabel);
  const setCursor = useAurelleStore((s) => s.setCursor);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [isPointerFine, setIsPointerFine] = useState(false);
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);
  const [isPressed, setIsPressed] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    const update = () => {
      setIsPointerFine(mq.matches);
      if (mq.matches) {
        document.body.classList.add('custom-cursor-active');
      } else {
        document.body.classList.remove('custom-cursor-active');
      }
    };
    update();
    mq.addEventListener('change', update);
    return () => {
      mq.removeEventListener('change', update);
      document.body.classList.remove('custom-cursor-active');
    };
  }, []);

  useEffect(() => {
    if (!isPointerFine) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest('[data-cursor]') as HTMLElement | null;
      if (cursorEl) {
        const attrLabel = cursorEl.getAttribute('data-cursor');
        setHoveredLabel(attrLabel || null);
      } else {
        const interactive = target?.closest('a, button, [role="button"], input, select, textarea');
        setHoveredLabel(interactive ? '' : null);
      }
    };

    const onMouseDown = () => setIsPressed(true);
    const onMouseUp = () => setIsPressed(false);
    const onMouseLeave = () => {
      setHoveredLabel(null);
      setCursor(null);
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      cancelAnimationFrame(rafId);
    };
  }, [isPointerFine, setCursor]);

  if (!isPointerFine) return null;

  const activeLabel = cursorLabel || (hoveredLabel && hoveredLabel.length > 0 ? hoveredLabel : null);
  const isInteractive = hoveredLabel !== null || Boolean(cursorLabel);

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Inner pinpoint */}
      <div
        ref={dotRef}
        className="fixed left-0 top-0 -ml-1 -mt-1 transition-opacity duration-200"
        style={{ opacity: activeLabel ? 0 : 1 }}
      >
        <div
          className={`h-2 w-2 rounded-full bg-[#C6A46C] transition-transform duration-200 ${
            isPressed ? 'scale-75' : 'scale-100'
          }`}
        />
      </div>

      {/* Outer magnetic ring / contextual pill */}
      <div
        ref={ringRef}
        className="fixed left-0 top-0 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center"
      >
        <div
          className={`flex items-center justify-center rounded-full border transition-all duration-300 ease-out ${
            activeLabel
              ? 'h-16 w-16 border-[#C6A46C] bg-[#120E0C]/85 px-2 backdrop-blur-md shadow-[0_0_24px_rgba(198,164,108,0.28)]'
              : isInteractive
              ? 'h-11 w-11 border-[#C6A46C]/80 bg-[#C6A46C]/10'
              : 'h-8 w-8 border-[#C6A46C]/45 bg-transparent'
          } ${isPressed ? 'scale-90' : 'scale-100'}`}
        >
          {activeLabel && (
            <span className="text-center text-[8px] font-semibold uppercase tracking-[0.18em] text-[#F6F1E9] leading-tight">
              {activeLabel}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
