import Link from 'next/link';
import { SiteHeaderNav } from '@/components/SiteHeaderNav';
import { ThemeToggle } from '@/components/ThemeToggle';
import { AppConfig } from '@/utils/AppConfig';

/**
 * Frosted terminal-style header: prompt brand, `cd` navigation, theme toggle.
 * @returns Header region aligned with bradeac.dev shell chrome.
 */
export function SiteHeader() {
  return (
    <header className="z-100 shrink-0 border-b border-border bg-[color-mix(in_srgb,var(--bg)_85%,transparent)] backdrop-blur-[12px] backdrop-saturate-150 supports-[backdrop-filter]:bg-[color-mix(in_srgb,var(--bg)_85%,transparent)]">
      <nav
        aria-label="Site"
        className="mx-auto flex h-(--site-nav-height) min-h-(--site-nav-height) max-w-(--site-max-width) items-center justify-between gap-8 px-8 max-sm:gap-2 max-sm:px-5"
      >
        <Link
          href="/"
          className="nav-brand group flex min-w-0 items-center font-mono text-[0.85rem] font-medium tracking-normal text-foreground transition-[text-shadow] duration-300 hover:text-foreground hover:[text-shadow:var(--glow-text)] max-sm:text-[0.8rem]"
        >
          <span className="text-green">{AppConfig.promptUser}</span>
          <span className="text-dim">@</span>
          <span className="text-cyan max-sm:hidden">
            {AppConfig.promptHost}
          </span>
          <span className="text-dim max-sm:hidden">:</span>
          <span className="text-muted max-sm:hidden">~</span>
          <span className="ml-px text-muted">$</span>
        </Link>
        <div className="nav-links flex min-w-0 flex-1 items-center justify-end gap-0 max-sm:min-w-0 max-sm:overflow-x-auto max-sm:overscroll-x-contain max-sm:[scrollbar-width:thin]">
          <div className="flex shrink-0 items-center gap-0 max-sm:ps-1">
            <SiteHeaderNav />
            <ThemeToggle />
          </div>
        </div>
      </nav>
    </header>
  );
}
