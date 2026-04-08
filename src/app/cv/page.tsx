import type { Metadata } from 'next';
import { CvDocument } from '@/components/CvDocument';
import { AppConfig } from '@/utils/AppConfig';
import { getBaseUrl } from '@/utils/Helpers';

const cvTitle = `CV — ${AppConfig.authorDisplayName}`;
const cvDescription = `${AppConfig.authorDisplayName} — ${AppConfig.terminalRole} · curriculum vitae`;

export function generateMetadata(): Metadata {
  const baseUrl = getBaseUrl();
  const canonical = `${baseUrl}/cv`;

  return {
    title: cvTitle,
    description: cvDescription,
    alternates: { canonical },
    openGraph: {
      type: 'website',
      url: canonical,
      title: cvTitle,
      description: cvDescription,
    },
    twitter: {
      card: 'summary_large_image',
      title: cvTitle,
      description: cvDescription,
    },
  };
}

/**
 * Printable-style CV route backed by `src/data/cv.ts`.
 * @returns Full-page résumé layout.
 */
export default function CvPage() {
  return <CvDocument />;
}
