import '@/styles/global.css';
import type { Metadata } from 'next';
import { JetBrains_Mono, Syne } from 'next/font/google';
import Script from 'next/script';
import { CustomCursor } from '@/components/CustomCursor';
import { ParticleCanvasBackground } from '@/components/ParticleCanvasBackground';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { getThemeInlineScript } from '@/libs/ThemeInlineScript';

export const metadata: Metadata = {
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
  },
};

const fontSyne = Syne({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-syne',
  weight: 'variable',
});

const fontJetBrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jetbrains-mono',
  style: ['normal', 'italic'],
  weight: 'variable',
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`portfolio-cursor-host ${fontSyne.variable} ${fontJetBrainsMono.variable}`}
    >
      <body className="flex h-dvh min-h-0 flex-col overflow-hidden antialiased transition-colors duration-200">
        <Script id="portfolio-theme-init" strategy="beforeInteractive">
          {getThemeInlineScript()}
        </Script>
        <ParticleCanvasBackground />
        <CustomCursor />
        <div className="relative z-10 flex min-h-0 flex-1 flex-col">
          <SiteHeader />
          <main className="site-main flex min-h-0 w-full flex-1 flex-col items-center overflow-y-auto px-8 py-12 max-sm:px-5 max-sm:py-8">
            {children}
          </main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
