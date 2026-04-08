/**
 * Curriculum content sourced from the résumé PDF (Canva export).
 * Update `experience[0].company` if the template placeholder is still present.
 */

export type CvContact = {
  location: string;
  phone: { display: string; href: string };
  email: { display: string; href: string };
  website: { display: string; href: string };
};

export type CvJobLink = {
  label: string;
  href: string;
};

export type CvJob = {
  company: string;
  location: string;
  role: string;
  period: string;
  links?: readonly CvJobLink[];
  summary?: string;
  highlights: readonly string[];
  technologies?: readonly string[];
};

export type CvEducation = {
  school: string;
  location: string;
  degree: string;
  period: string;
  note?: string;
};

export const cvProfile = {
  fullName: 'Hoàng Ngọc Bảo Trân',
  headline: 'Senior Software Engineer',
  summary:
    'Hands-on engineer focused on scalable services, performant React/Next.js UIs, and reliable cloud deployments.',
  contact: {
    location: 'Tan Binh, HCMC',
    phone: { display: '035 569 2624', href: 'tel:+84355692624' },
    email: {
      display: 'tranhoang.finizz@gmail.com',
      href: 'mailto:tranhoang.finizz@gmail.com',
    },
    website: {
      display: 'tranhoang.xyz',
      href: 'https://www.tranhoang.xyz/',
    },
  } satisfies CvContact,
  experience: [
    {
      company: 'Lorem Company',
      location: 'HCMC',
      role: 'Senior Software Engineer',
      period: 'Aug 2023 — Present',
      highlights: [
        'Designed and scaled a microservices architecture serving 100K+ users and 2–5M requests/day, achieving ~99% uptime.',
        'Implemented Redis caching, reducing API latency by ~38%.',
        'Optimized React/Next.js applications via code-splitting, lazy loading, memoization, and SSR/SSG, improving load performance by ~44%.',
        'Built a scalable UI component system with automated E2E tests to ensure consistent UI behavior.',
        'Deployed containerized services on AWS with CI/CD pipelines and automated testing, enabling reliable and repeatable deployments.',
        'Set up centralized monitoring and logging, improving observability and incident response.',
        'Led a frontend team of four engineers — drove technical decisions, conducted code reviews, and improved delivery efficiency.',
        'Applied OWASP Top 10–aligned security controls across services, including JWT authentication, HTTP-only cookies, CSRF/XSS protection, rate limiting, and secure headers (CSP, HSTS).',
      ],
      technologies: [
        'NestJS',
        'React',
        'Next.js',
        'RabbitMQ',
        'BullMQ',
        'PostgreSQL',
        'Redis',
        'Zustand',
        'Storybook',
        'Tailwind CSS',
        'Playwright',
        'Docker',
        'AWS',
        'Prometheus',
        'Grafana',
      ],
    },
    {
      company: 'WAX Blockchain',
      location: 'Remote',
      role: 'Software Engineer',
      period: 'Jan 2022 — Aug 2023',
      highlights: [
        'Built Node.js/Express backend for 200K+ users; optimized PostgreSQL with Redis caching, reduced response time from 800ms to under 200ms.',
        'Deployed cross-chain bridge handling 10K+ daily transactions on AWS EC2 with CI/CD for zero-downtime deployments.',
        'Developed React/Redux frontend with code splitting and lazy loading, cutting initial page load by 45%.',
        'Implemented JWT authentication, rate limiting, and CORS policies.',
        'Established unit testing with 85%+ code coverage, reducing production bugs by 50%.',
      ],
      technologies: [
        'Node.js',
        'Express',
        'PostgreSQL',
        'Redis',
        'BullMQ',
        'AWS EC2',
        'PM2',
        'CI/CD',
        'React',
        'Redux',
      ],
    },
    {
      company: 'KMS Technology',
      location: 'HCMC',
      role: 'Software Engineer (Intern + Fresher)',
      period: 'Nov 2020 — Jan 2022',
      highlights: [
        'Built multi-tenant resume builder (Next.js, TypeScript, MongoDB) with subdomain-based isolation, secure CRUD, and tenant-aware API routes with auth middleware.',
        'Added Redis caching for tenant configs, reducing DB reads and improving response times.',
        'Engineered SEO-friendly SSR resume pages with shareable public URLs per tenant.',
        'Deployed Dockerized services on AWS with wildcard subdomain support for scalable tenant onboarding.',
        'Enforced tenant-level data isolation to prevent cross-tenant leakage.',
      ],
      technologies: [
        'Next.js',
        'TypeScript',
        'MongoDB',
        'Redis',
        'Docker',
        'AWS',
      ],
    },
  ] as const satisfies readonly CvJob[],
  education: [
    {
      school: 'Ho Chi Minh City University of Technology and Engineering',
      location: 'Ho Chi Minh City',
      degree: 'Information Technology',
      period: 'Oct 2018 — May 2023',
    },
  ] as const satisfies readonly CvEducation[],
  skillTags: [
    'JavaScript',
    'TypeScript',
    'Solidity',
    'React',
    'Next.js',
    'NestJS',
    'React Native',
    'Express',
    'Redux',
    'RabbitMQ',
    'PostgreSQL',
    'MongoDB',
    'Redis',
    'Elasticsearch',
    'TypeORM',
    'Docker',
    'Git',
    'CI/CD',
    'BullMQ',
    'AWS',
    'DigitalOcean',
  ] as const,
} as const;
