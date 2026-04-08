'use client';

import { useEffect, useRef } from 'react';
import { homeAsciiLines, homeProducts, homeSocials } from '@/data/homeTerminal';
import { runHomeTerminalClient } from '@/libs/homeTerminal/runHomeTerminalClient';
import type { HomeTerminalClientData } from '@/libs/homeTerminal/runHomeTerminalClient';
import { AppConfig } from '@/utils/AppConfig';

const terminalData: HomeTerminalClientData = {
  authorDisplayName: AppConfig.authorDisplayName,
  asciiLines: homeAsciiLines,
  socials: homeSocials,
  products: homeProducts,
};

/**
 * Full-height terminal hero with typed boot sequence and interactive shell.
 * @returns Home-only section mirroring bradeac.dev main content.
 */
export function HomeHeroTerminal() {
  const termBodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = termBodyRef.current;
    if (!el) {
      return;
    }
    let alive = true;
    runHomeTerminalClient(el, terminalData, () => alive);
    return () => {
      alive = false;
      if (el.querySelector('#terminal-input')) {
        sessionStorage.setItem('terminal-state', el.innerHTML);
        sessionStorage.setItem('terminal-scroll', el.scrollTop.toString());
      }
      delete el.dataset.terminalClient;
    };
  }, []);

  const headerTitle = `${AppConfig.promptUser}@${AppConfig.promptHost} ~ `;

  return (
    <section className="hero-wrap">
      <div className="hero">
        <div className="terminal-header">
          <span className="terminal-dot terminal-dot-red" aria-hidden />
          <span className="terminal-dot terminal-dot-amber" aria-hidden />
          <span className="terminal-dot terminal-dot-green" aria-hidden />
          <span className="terminal-header-title">{headerTitle}</span>
        </div>
        <div
          ref={termBodyRef}
          className="terminal-body"
          id="terminal-body"
          suppressHydrationWarning
        />
      </div>
    </section>
  );
}
