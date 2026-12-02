import Link from 'next/link';
import { stays, type Stay } from '@/data/stays';
import { stayPath } from '@/lib/schema';
import { zhStayPath } from '@/lib/locales';

export function NeighboringStay({ stay, language = 'en' }: { stay: Stay; language?: 'en' | 'zh-Hant' }) {
  if (stay.slug.startsWith('luxury-')) return null;
  const zh = language === 'zh-Hant';
  const other = stays.find(item => item.slug !== stay.slug && !item.slug.startsWith('luxury-'))!;
  return <section className="mt-12 border-y border-line py-8">
    <p className="eyebrow">{zh ? '一起出發，住在隔壁' : 'A little more room, right next door'}</p>
    <h2 className="mt-4 text-3xl">{zh ? `加上隔壁的 ${other.name}` : `Meet your neighbor: ${other.name}`}</h2>
    <p className="mt-4 leading-relaxed text-stone">{zh ? '同時訂下 Sage 與 Sand，後院連接門讓親友來往，合計 10 間臥室、6 間衛浴，最多 28 人（含氣墊床）。請先確認兩棟同日皆有空房，再於 Airbnb 分別訂房。禁止派對與活動。' : 'Book Sage and Sand together for 10 bedrooms, 6 baths, and up to 28 guests, including air mattresses. A backyard gate connects the two homes. Check that both are available for your dates, then book each separately on Airbnb. No parties or events.'}</p>
    <div className="mt-4 flex flex-wrap gap-x-7 gap-y-3"><Link href={zh ? zhStayPath(other.slug) : stayPath(other)} className="text-link">{zh ? '探索隔壁住宿' : 'Explore the home next door'}</Link><Link href={zh ? '/zh-tw/sequoia-group-lodging' : '/sequoia-group-lodging'} className="text-link">{zh ? '規劃多人床位' : 'Plan the sleeping arrangements'}</Link></div>
  </section>;
}
