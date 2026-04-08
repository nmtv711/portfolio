import type { Metadata } from 'next';
import { HomeHeroTerminal } from '@/components/HomeHeroTerminal';
import { AppConfig } from '@/utils/AppConfig';

export const metadata: Metadata = {
  title: AppConfig.authorDisplayName,
  description: `Portfolio of ${AppConfig.authorDisplayName}`,
};

export default function IndexPage() {
  return <HomeHeroTerminal />;
}
