import Link from 'next/link';
import { LanguageSwitch } from '@/components/language-switch';
import { MobileNavigation } from '@/components/mobile-navigation';

const links = [
  { href: '/#homes', label: 'Homes' },
  { href: '/#together', label: 'Stay together' },
  { href: '/sequoia-kings-canyon-guide', label: 'Park guide' },
  { href: '/about', label: 'About & contact' },
];

export function SiteHeader({ language = 'en' }: { language?: 'en' | 'zh-Hant' }) {
  const zh = language === 'zh-Hant';
  const navigation = zh ? [
    { href: '/zh-tw#homes', label: '探索住宿' },
    { href: '/zh-tw#together', label: '相鄰兩棟' },
    { href: '/zh-tw/sequoia-guide', label: '自駕指南' },
    { href: '/zh-tw/about', label: '關於與聯絡' },
  ] : links;
  return (
    <header lang={language} className="site-header">
      <div className="header-inner">
        <Link href={zh ? '/zh-tw' : '/'} className="wordmark" aria-label={zh ? 'SSHOME 首頁' : 'SSHOME home'}>
          SSHOME<span className="brand-subtitle">{zh ? '加州・VISALIA' : 'Private stays · California'}</span>
        </Link>
        <nav aria-label={zh ? '主要導覽' : 'Main'} className="header-nav">
          {navigation.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hidden py-2 md:block"
            >
              {link.label}
            </Link>
          ))}
          <MobileNavigation language={language} />
          <LanguageSwitch language={language} />
          <Link href={zh ? '/zh-tw#homes' : '/#homes'} className="header-reserve">{zh ? '選擇住宿' : 'Find a stay'}</Link>
        </nav>
      </div>
    </header>
  );
}
