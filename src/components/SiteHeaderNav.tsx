'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { siteNavItems } from '@/utils/AppConfig';

const linkBase =
  'nav-link glitch-hover relative shrink-0 rounded px-[0.7rem] py-[0.4rem] font-mono text-[0.8rem] font-medium text-muted transition-colors duration-200 max-sm:px-[0.45rem] max-sm:py-[0.35rem] max-sm:text-[0.7rem] hover:bg-green-dim hover:text-green hover:[text-shadow:var(--glow-text)]';

const linkActive =
  "bg-green-dim text-green [text-shadow:var(--glow-text)] before:pointer-events-none before:absolute before:bottom-1 before:left-1/2 before:size-1 before:-translate-x-1/2 before:rounded-full before:bg-green before:content-[''] before:shadow-[0_0_6px_var(--green)]";

/**
 * Primary `cd`-style links with active route styling (pill + dot).
 * @returns Horizontal navigation row for the site header.
 */
export function SiteHeaderNav() {
  const pathname = usePathname();

  return (
    <div className="flex flex-nowrap items-center gap-[0.15rem] max-sm:gap-0">
      {siteNavItems.map((item) => {
        const isActive =
          item.href === '/'
            ? pathname === '/'
            : pathname === item.href || pathname.startsWith(`${item.href}/`);

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`${linkBase} ${isActive ? linkActive : ''}`}
          >
            <span className="nav-prefix text-[0.75rem] text-dim max-sm:hidden">
              cd{' '}
            </span>
            {item.label}
          </Link>
        );
      })}
    </div>
  );
}
