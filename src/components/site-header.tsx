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
        <nav aria-label={zh ? '住宿導覽' : 'The collection'} className="header-nav header-left">
          <MobileNavigation language={language} />
          {navigation.slice(0, 2).map(link => <Link key={link.href} href={link.href} className="hidden lg:block">{link.label}</Link>)}
          <Link href="/airbnb-setup" className="hidden lg:block">{zh ? 'Airbnb 佈置服務' : 'Airbnb Setup'}</Link>
        </nav>
        <Link href={zh ? '/zh-tw' : '/'} className="wordmark" aria-label={zh ? 'SSHOME 首頁' : 'SSHOME home'}>
          SSHOME<span className="brand-subtitle">{zh ? '加州・VISALIA' : 'Private stays · California'}</span>
        </Link>
        <nav aria-label={zh ? '旅行與訂房' : 'Travel and reservations'} className="header-nav header-right">
          {navigation.slice(2).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hidden py-2 xl:block"
            >
              {link.label}
            </Link>
          ))}
          <LanguageSwitch language={language} />
          <Link href={zh ? '/zh-tw#homes' : '/#homes'} className="header-reserve"><span className="hidden sm:inline">{zh ? '選擇住宿' : 'Find a stay'}</span><span className="sm:hidden">{zh ? '訂房' : 'Stay'}</span></Link>
        </nav>
      </div>
    </header>
  );
}
