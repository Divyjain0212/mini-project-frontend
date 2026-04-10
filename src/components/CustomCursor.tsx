import { useEffect, useRef } from 'react';

/**
 * CustomCursor — minimal, professional.
 * A small solid dot for the pointer, with a slightly larger
 * ring that follows with a brief lag. No particle trails,
 * no neon glows, no backdrop-filter. Just clean interaction feedback.
 */
const CustomCursor = () => {
  const dotRef  = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot  = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = 0, mouseY = 0;
    let ringX  = 0, ringY  = 0;
    let raf: number;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      // Dot snaps immediately
      dot.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px)`;
    };

    const animate = () => {
      // Ring eases toward mouse (lerp)
      ringX += (mouseX - ringX) * 0.14;
      ringY += (mouseY - ringY) * 0.14;
      ring.style.transform = `translate(${ringX - 18}px, ${ringY - 18}px)`;
      raf = requestAnimationFrame(animate);
    };

    // State changes on interactive elements
    const onEnterLink = () => {
      dot.style.width  = '6px';
      dot.style.height = '6px';
      dot.style.background = '#0C5C52';
      ring.style.width  = '40px';
      ring.style.height = '40px';
      ring.style.borderColor = 'rgba(12,92,82,0.4)';
      ring.style.transform = `translate(${ringX - 20}px, ${ringY - 20}px)`;
    };

    const onLeaveLink = () => {
      dot.style.width  = '8px';
      dot.style.height = '8px';
      dot.style.background = '#0F172A';
      ring.style.width  = '36px';
      ring.style.height = '36px';
      ring.style.borderColor = 'rgba(15,23,42,0.2)';
    };

    const onMouseDown = () => {
      dot.style.transform  = `translate(${mouseX - 3}px, ${mouseY - 3}px) scale(0.75)`;
      ring.style.transform = `translate(${ringX - 14}px, ${ringY - 14}px) scale(0.88)`;
    };

    const onMouseUp = () => {
      dot.style.transform  = `translate(${mouseX - 4}px, ${mouseY - 4}px) scale(1)`;
    };

    document.addEventListener('mousemove',  onMove,      { passive: true });
    document.addEventListener('mousedown',  onMouseDown, { passive: true });
    document.addEventListener('mouseup',    onMouseUp,   { passive: true });

    raf = requestAnimationFrame(animate);

    // Attach to all interactive elements
    const attachHover = () => {
      const targets = document.querySelectorAll('a, button, [role="button"], input, textarea, select, label');
      targets.forEach(el => {
        el.addEventListener('mouseenter', onEnterLink);
        el.addEventListener('mouseleave', onLeaveLink);
      });
    };

    attachHover();

    // Re-attach if DOM changes
    const observer = new MutationObserver(attachHover);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.removeEventListener('mousemove',  onMove);
      document.removeEventListener('mousedown',  onMouseDown);
      document.removeEventListener('mouseup',    onMouseUp);
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      {/* Dot — solid, snaps */}
      <div
        ref={dotRef}
        style={{
          position: 'fixed',
          top: 0, left: 0,
          width: 8, height: 8,
          borderRadius: '50%',
          background: '#0F172A',
          pointerEvents: 'none',
          zIndex: 9999,
          transition: 'width 0.15s ease, height 0.15s ease, background 0.15s ease',
          willChange: 'transform',
        }}
        aria-hidden="true"
      />
      {/* Ring — lags */}
      <div
        ref={ringRef}
        style={{
          position: 'fixed',
          top: 0, left: 0,
          width: 36, height: 36,
          borderRadius: '50%',
          border: '1.5px solid rgba(15,23,42,0.2)',
          background: 'transparent',
          pointerEvents: 'none',
          zIndex: 9998,
          transition: 'width 0.18s ease, height 0.18s ease, border-color 0.18s ease',
          willChange: 'transform',
        }}
        aria-hidden="true"
      />
    </>
  );
};

export default CustomCursor;
