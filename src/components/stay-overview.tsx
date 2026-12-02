import type { Stay } from '@/data/stays';
import { BookingForm } from '@/components/booking-form';

export function StayOverview({ stay, language = 'en' }: { stay: Stay; language?: 'en' | 'zh-Hant' }) {
  const zh = language === 'zh-Hant';
  const pool = !stay.slug.startsWith('luxury-');
  const sand = stay.slug.startsWith('sand-');
  const facts = zh
    ? [pool ? '私人泳池・不加熱' : '撞球桌與閣樓遊戲', '私人熱水池', '完整廚房', pool ? sand ? '推桿果嶺' : '戶外火坑' : 'Wi-Fi']
    : [pool ? 'Private unheated pool' : 'Pool table & loft games', 'Private hot tub', 'Full kitchen', pool ? sand ? 'Putting green' : 'Fire pit' : 'Wi-Fi'];
  const links = [
    ['photo-tour', zh ? '照片' : 'Photos'],
    ['sleeping', zh ? '床位' : 'Sleeping'],
    ['amenities', zh ? '設施' : 'Amenities'],
    ['location', zh ? '位置與交通' : 'Location'],
    ['house-rules', zh ? '入住須知' : 'House rules'],
    ['book', zh ? '查日期' : 'Check dates'],
  ];
  return <>
    <ul aria-label={zh ? '住宿重點' : 'At a glance'} className="stay-facts">
      {facts.map(fact => <li key={fact}>{fact}</li>)}
    </ul>
    <nav aria-label={zh ? '房源段落導覽' : 'On this page'} className="stay-nav">
      {links.map(([id, label]) => <a key={id} href={`#${id}`} className={`rounded-md px-3 py-3 text-sm font-medium underline-offset-4 hover:bg-sand hover:underline ${id === 'book' ? 'text-ember lg:hidden' : ''}`}>{label}</a>)}
      <a href="#book-desktop" className="hidden rounded-md px-3 py-3 text-sm font-medium text-ember underline-offset-4 hover:bg-sand hover:underline lg:block">{zh ? '查日期' : 'Check dates'}</a>
    </nav>
  </>;
}

export function MobileStayBooking({ stay, language = 'en' }: { stay: Stay; language?: 'en' | 'zh-Hant' }) {
  const zh = language === 'zh-Hant';
  return <section id="book" className="booking-panel mt-8 scroll-mt-24 lg:hidden">
    <h2 className="text-2xl">{zh ? '選日期與人數' : 'Check your dates'}</h2>
    <p className="mb-5 mt-2 text-sm text-stone">{zh ? '查看 Airbnb 即時空房與價格。' : 'See current availability and prices on Airbnb.'}</p>
    <BookingForm stay={stay} language={language} />
  </section>;
}
