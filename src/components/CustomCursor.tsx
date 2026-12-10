import { useEffect, useRef, useState } from 'react';

type CursorVariant = 'default' | 'view' | 'interactive';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>('default');

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSmallScreen = window.innerWidth < 900;

    if (!finePointer || reducedMotion || isSmallScreen) {
      document.body.classList.remove('has-custom-cursor');
      setEnabled(false);
      return;
    }

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    const mouse = { x: -100, y: -100 };
    const ring = { x: -100, y: -100 };
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-cursor="view"]')) {
        setVariant('view');
      } else if (target?.closest('a, button, [role="button"]')) {
        setVariant('interactive');
      } else {
        setVariant('default');
      }
    };

    const onMouseLeave = () => setVisible(false);

    const tick = () => {
      ring.x += (mouse.x - ring.x) * 0.16;
      ring.y += (mouse.y - ring.y) * 0.16;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.body.classList.remove('has-custom-cursor');
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      className={`custom-cursor-layer ${visible ? 'is-visible' : ''}`}
      aria-hidden="true"
    >
      <div
        ref={ringRef}
        className={`cursor-ring is-${variant}`}
      >
        {variant === 'view' && <span className="cursor-view-label">VIEW</span>}
      </div>
      <div
        ref={dotRef}
        className={`cursor-dot is-${variant}`}
      />
    </div>
  );
}
