import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'CV',
  description: 'Curriculum vitae',
};

export default function CvPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="text-2xl font-bold">CV</h1>
      <p className="mt-3 text-muted">
        <Link
          className="text-cyan underline-offset-4 hover:text-green"
          href="/"
        >
          cd home
        </Link>
      </p>
    </div>
  );
}
