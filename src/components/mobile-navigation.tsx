'use client';

import Link from 'next/link';
import { useRef } from 'react';

export function MobileNavigation({ language }: { language: 'en' | 'zh-Hant' }) {
  const zh = language === 'zh-Hant';
  const menu = useRef<HTMLDetailsElement>(null);
  const links = zh ? [
    ['/airbnb-setup', 'Airbnb 佈置與安裝服務'],
    ['/zh-tw#homes', '探索三間住宿'], ['/zh-tw#together', '相鄰兩棟・最多 28 人'],
    ['/zh-tw/sequoia-guide', '國家公園自駕指南'], ['/zh-tw/about', '關於與聯絡'],
  ] : [
    ['/airbnb-setup', 'Airbnb Setup & Staging'],
    ['/#homes', 'Explore the homes'], ['/#together', 'Stay together, next door'],
    ['/sequoia-kings-canyon-guide', 'Sequoia & Kings Canyon'], ['/about', 'About & contact'],
  ];
  return <details ref={menu} className="mobile-menu lg:hidden" onKeyDown={event => { if (event.key === 'Escape' && menu.current) { menu.current.open = false; menu.current.querySelector('summary')?.focus(); } }}>
    <summary aria-label={zh ? '開啟導覽選單' : 'Open navigation menu'}><svg width="22" height="16" viewBox="0 0 22 16" fill="none" aria-hidden="true"><path d="M1 4h20M1 12h20" stroke="currentColor" strokeWidth="1.2" /></svg></summary>
    <nav aria-label={zh ? '手機導覽' : 'Mobile navigation'}>{links.map(([href, label]) => <Link key={href} href={href} onClick={() => { if (menu.current) menu.current.open = false; }}>{label}</Link>)}</nav>
  </details>;
}
