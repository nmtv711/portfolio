export const AppConfig = {
  name: 'Portfolio',
  /** Shown in the terminal-style prompt: `{promptUser}@{promptHost}:~$` */
  promptUser: 'hoangtran',
  promptHost: 'portfolio',
  /** Footer copyright name */
  authorDisplayName: 'Hoang Tran',
  /** Shown after `whoami` / `cat role.txt`. */
  terminalRole: 'Senior Software Engineer',
  /** Shown after `whoami` / location hints. */
  terminalLocation: 'Tan Binh, HCMC',
  /** Shown after `whoami` / stack line (middle dots). */
  terminalStack:
    'TypeScript · Node.js · NestJS · Express · React · Next.js · Docker · AWS · Monolithic & Microservices · Redis · Postgres · MongoDB',
  /** Optional profile links (omit or leave empty to hide a slot). */
  social: {
    github: 'https://github.com/',
    twitter: 'https://x.com/',
    linkedin: 'https://www.linkedin.com/in/',
    codepen: 'https://codepen.io/',
    email: 'mailto:hello@example.com',
  },
} as const;

export type SiteNavItem = {
  label: string;
  href: string;
};

/** Primary navigation — `cd`-style destinations (see bradeac.dev). */
export const siteNavItems: readonly SiteNavItem[] = [
  { label: 'home', href: '/' },
  { label: 'products', href: '/products' },
  { label: 'cv', href: '/cv' },
] as const;
