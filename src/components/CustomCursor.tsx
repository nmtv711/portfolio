'use client';

import * as React from 'react';

/**
 * CRT-style crosshair plus center dot: lerped follow, hover grow on interactive targets.
 * Hidden below 768px via CSS (matches bradeac.dev).
 * @returns Fixed cursor layers for injection beside the particle canvas.
 */
export function CustomCursor() {
  const cursorRef = React.useRef<HTMLDivElement>(null);
  const dotRef = React.useRef<HTMLDivElement>(null);
  const mouseRef = React.useRef({ x: 0, y: 0 });
  const posRef = React.useRef({ x: 0, y: 0 });

  React.useEffect(() => {
    const cursorNode = cursorRef.current;
    const dotNode = dotRef.current;
    if (
      !(
        cursorNode instanceof HTMLDivElement &&
        dotNode instanceof HTMLDivElement
      )
    ) {
      return;
    }
    const cursor = cursorNode;
    const dot = dotNode;

    let rafId = 0;

    function onMove(e: MouseEvent) {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      dot.style.left = `${e.clientX}px`;
      dot.style.top = `${e.clientY}px`;
      cursor.classList.add('portfolio-cursor--visible');
      dot.classList.add('portfolio-cursor-dot--visible');

      const hit = document.elementFromPoint(e.clientX, e.clientY);
      const onInteractive = Boolean(
        hit?.closest(
          'a, button, input, textarea, select, .card, .nav-link, [data-cursor-hover]'
        )
      );
      cursor.classList.toggle('portfolio-cursor--hover', onInteractive);
    }

    function onLeave() {
      cursor.classList.remove('portfolio-cursor--visible');
      cursor.classList.remove('portfolio-cursor--hover');
      dot.classList.remove('portfolio-cursor-dot--visible');
    }

    function tick() {
      const m = mouseRef.current;
      const p = posRef.current;
      p.x += (m.x - p.x) * 0.15;
      p.y += (m.y - p.y) * 0.15;
      cursor.style.left = `${p.x}px`;
      cursor.style.top = `${p.y}px`;
      rafId = requestAnimationFrame(tick);
    }

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div ref={cursorRef} className="portfolio-cursor" aria-hidden />
      <div ref={dotRef} className="portfolio-cursor-dot" aria-hidden />
    </>
  );
}
