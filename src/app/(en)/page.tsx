import type { Metadata } from 'next';
import { languageAlternates } from '@/lib/locales';
import { HomeExperience } from '@/components/home-experience';

export const metadata: Metadata = { alternates: { canonical: '/', languages: languageAlternates('/', '/zh-tw') } };

export default function HomePage() {
  return <HomeExperience />;
}