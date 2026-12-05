import Link from 'next/link';
import { factsCheckedOn, stays } from '@/data/stays';
import { stayPath } from '@/lib/schema';
import { zhStayPath } from '@/lib/locales';

export function SiteFooter({ language = 'en' }: { language?: 'en' | 'zh-Hant' }) {
  const zh = language === 'zh-Hant';
  const root = zh ? '/zh-tw' : '/';
  const guides = zh ? [
    ['/airbnb-setup', 'Airbnb 佈置與安裝服務'],
    ['/zh-tw/sequoia-guide', '國家公園自駕指南'],
    ['/zh-tw/sequoia-group-lodging', '一起旅行，住在隔壁'],
    ['/zh-tw/sequoia-winter-guide', '冬季旅行指南'],
    ['/zh-tw/visalia-crew-housing', '工作與工程團隊住宿'],
    ['/zh-tw/about', '關於與聯絡'],
  ] : [
    ['/airbnb-setup', 'Airbnb setup & staging'],
    ['/sequoia-kings-canyon-guide', 'Sequoia & Kings Canyon'],
    ['/sequoia-group-lodging', 'Stay together, next door'],
    ['/sequoia-winter-guide', 'The winter guide'],
    ['/visalia-crew-housing', 'Stays for work crews'],
    ['/about', 'About & contact'],
  ];
  return <footer lang={language} className="site-footer">
    <div className="editorial-shell">
      <div className="footer-invitation">
        <h2>{zh ? <>下一段美好時光，<br /><em>從這裡開始。</em></> : <>Make room for<br /><em>something good.</em></>}</h2>
        <Link href={`${root}#homes`} className="button-light">{zh ? '尋找你的度假屋' : 'Find your stay'}</Link>
      </div>
      <div className="footer-grid">
        <div><Link href={root} className="wordmark">SSHOME</Link><p>{zh ? '三間風格各異的加州 Visalia 整棟住宿。走進山林，也享受一起生活的時光。' : 'Three private homes in Visalia, California. For big adventures, slow afternoons, and time with your people.'}</p></div>
        <nav aria-label={zh ? '住宿' : 'Homes'}><p className="eyebrow">{zh ? '私人度假住宿' : 'The collection'}</p><ul>{stays.map(stay => <li key={stay.slug}><Link href={zh ? zhStayPath(stay.slug) : stayPath(stay)}>{stay.name}</Link></li>)}<li><Link href={`${root}#compare`}>{zh ? '比較三間住宿' : 'Compare the homes'}</Link></li></ul></nav>
        <nav aria-label={zh ? '旅行規劃' : 'Plan your trip'}><p className="eyebrow">{zh ? '旅行靈感' : 'Explore a little'}</p><ul>{guides.map(([href, label]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul></nav>
      </div>
      <div className="footer-bottom">
        <nav className="footer-legal-links" aria-label={zh ? '網站資訊' : 'Site information'}><Link href={zh ? '/zh-tw/privacy' : '/privacy'}>{zh ? '隱私權政策' : 'Privacy'}</Link><Link href={`${root}#faq`}>FAQ</Link><Link href={zh ? '/' : '/zh-tw'} lang={zh ? 'en' : 'zh-Hant'}>{zh ? 'English' : '繁體中文'}</Link><a href="/llms.txt">{zh ? '網站摘要' : 'Site summary'}</a></nav>
        <p>{zh ? `訂房與付款均透過 Airbnb。SSHOME 與 Airbnb 或美國國家公園管理局沒有隸屬關係。房源資料查核：${factsCheckedOn}；即時價格、空房與條款以 Airbnb 為準。` : `Bookings and payments are made on Airbnb. SSHOME is not affiliated with Airbnb or the National Park Service. Listing details checked ${factsCheckedOn}. Confirm current prices, availability, and policies on Airbnb.`}</p>
      </div>
    </div>
  </footer>;
}
