import Link from 'next/link';
import { AppConfig } from '@/utils/AppConfig';

const footerLinkClass =
  'glitch-hover font-mono text-[0.72rem] text-dim transition-colors duration-200 hover:text-green';

type SocialEntry = { key: string; label: string; href: string };

function socialEntryOrUndefined(
  key: string,
  label: string,
  href: string
): SocialEntry | undefined {
  return href.length > 0 ? { key, label, href } : undefined;
}

/**
 * Session-style footer: pulse status, copyright, socials in a single bar.
 * @returns Footer region matching bradeac.dev layout.
 */
export function SiteFooter() {
  const year = new Date().getFullYear();

  const socialEntries = [
    socialEntryOrUndefined('github', 'github', AppConfig.social.github),
    socialEntryOrUndefined('twitter', 'x / twitter', AppConfig.social.twitter),
    socialEntryOrUndefined('linkedin', 'linkedin', AppConfig.social.linkedin),
    socialEntryOrUndefined('codepen', 'codepen', AppConfig.social.codepen),
    socialEntryOrUndefined('email', 'email', AppConfig.social.email),
  ].filter((entry): entry is SocialEntry => entry !== undefined);

  return (
    <footer className="mt-auto shrink-0 border-t border-border">
      <div className="mx-auto flex max-w-[var(--site-max-width)] flex-wrap items-center justify-between gap-3 px-8 py-5 max-sm:gap-3 max-sm:px-5 max-sm:py-5">
        <div className="footer-left flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[0.72rem] max-sm:text-[0.68rem]">
          <span
            aria-hidden
            className="size-1.5 shrink-0 [animation:portfolio-footer-pulse_2s_ease-in-out_infinite] rounded-full bg-green shadow-[0_0_6px_var(--green)]"
          />
          <span className="text-green">[session active]</span>
          <span className="text-dim">
            {AppConfig.authorDisplayName} © {year}
          </span>
        </div>
        {socialEntries.length > 0 ? (
          <nav
            aria-label="Social"
            className="footer-right flex flex-wrap gap-x-4 gap-y-1 max-sm:w-full max-sm:justify-start max-sm:gap-x-3 max-sm:gap-y-1 sm:justify-end"
          >
            {socialEntries.map((entry) => (
              <Link
                key={entry.key}
                className={footerLinkClass}
                href={entry.href}
                rel={
                  entry.href.startsWith('mailto:')
                    ? undefined
                    : 'noreferrer noopener'
                }
                target={entry.href.startsWith('mailto:') ? undefined : '_blank'}
              >
                {entry.label}
              </Link>
            ))}
          </nav>
        ) : null}
      </div>
    </footer>
  );
}
