'use client';

import * as React from 'react';

const SCRAMBLE_CHARS =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*!?/\\|{}[]<>';

/**
 * Page heading that runs a decode-style scramble once when scrolled into view.
 *
 * @param props - Optional `className` and source `text` for the heading.
 * @returns The `h1` node wired to the intersection observer.
 */
export function ScrambleHeading(props: {
  className?: string | undefined;
  text: string;
}) {
  const ref = React.useRef<HTMLHeadingElement>(null);
  const intervalRef = React.useRef(0);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) {
      return;
    }

    const original = props.text;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            continue;
          }
          observer.disconnect();
          const { length } = original;
          let iteration = 0;
          const maxIterations = length * 3;
          intervalRef.current = window.setInterval(() => {
            el.textContent = Array.from({ length: original.length }, (_, i) => {
              const char = original.charAt(i);
              if (char === ' ') {
                return ' ';
              }
              if (i < iteration / 3) {
                return char;
              }
              const idx = Math.floor(Math.random() * SCRAMBLE_CHARS.length);
              return SCRAMBLE_CHARS.charAt(idx);
            }).join('');
            iteration += 1;
            if (iteration >= maxIterations) {
              el.textContent = original;
              window.clearInterval(intervalRef.current);
              intervalRef.current = 0;
            }
          }, 30);
          break;
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (intervalRef.current !== 0) {
        window.clearInterval(intervalRef.current);
      }
    };
  }, [props.text]);

  return (
    <h1 ref={ref} className={props.className} data-scramble={props.text}>
      {props.text}
    </h1>
  );
}
