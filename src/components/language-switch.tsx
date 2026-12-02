'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { alternatePath } from '@/lib/locales';

export function LanguageSwitch({ language }: { language: 'en' | 'zh-Hant' }) {
  const path = usePathname();
  return <Link href={alternatePath(path, language)} hrefLang={language === 'en' ? 'zh-Hant' : 'en'} lang={language === 'en' ? 'zh-Hant' : 'en'} className="shrink-0 py-3 text-sm hover:text-ember">{language === 'en' ? '中文' : 'EN'}</Link>;
}
