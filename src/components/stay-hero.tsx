import Image from 'next/image';
import { getHeroPhoto, type Stay } from '@/data/stays';
import { getHouseIdentity } from '@/data/house-identities';
import { HouseColorMark } from '@/components/house-color-mark';

export function StayHero({ stay, language = 'en' }: { stay: Stay; language?: 'en' | 'zh-Hant' }) {
  const zh = language === 'zh-Hant';
  const identity = getHouseIdentity(stay.slug);
  const lead = getHeroPhoto(stay);
  const inside = stay.photos.find(photo => photo.src === identity?.interiorPhoto && photo.src !== lead.src)
    ?? stay.photos.find(photo => /living|dining/.test(photo.src) && photo.src !== lead.src);
  const outdoorPhotos = stay.photos.filter(photo => /hot-tub|pergola|backyard|covered-patio/.test(photo.src) && photo.src !== lead.src);
  const outdoors = outdoorPhotos.find(photo => (photo.width ?? 0) >= 2400) ?? outdoorPhotos[0];
  const supporting = (stay.heroSupportingPhotos
    ? stay.heroSupportingPhotos.map(src => stay.photos.find(photo => photo.src === src))
    : [inside, outdoors]
  ).filter((photo): photo is NonNullable<typeof photo> => Boolean(photo) && photo?.src !== lead.src);
  const description = zh
    ? stay.slug.startsWith('sand-') ? '私人泳池、推桿果嶺，與不必趕時間的午後。' : stay.slug.startsWith('luxury-') ? '撞球、閣樓遊戲與熱水池。回到家，還有值得期待的時光。' : '泳池邊放空，火坑旁聊天。讓假期慢慢展開。'
    : stay.tagline;
  return <div className="stay-presentation">
    <div className="stay-heading">
      <div><p className="eyebrow">{zh ? '加州 VISALIA・整棟度假住宿' : 'Visalia, California · Entire private home'}</p><h1>{stay.name}</h1><p className="mt-4 text-sm text-stone">{zh ? `${stay.bedrooms} 間臥室・${stay.baths} 間衛浴・最多 ${stay.guests} 人（含加床）` : `${stay.bedrooms} bedrooms · ${stay.baths} baths · Up to ${stay.guests} guests, including extra beds`}</p></div>
    </div>
    <div className="stay-heading-description">{identity ? <>
        <HouseColorMark slug={stay.slug} language={language} />
        <p className="house-story-title">{identity.mood[language]}</p>
        <p className="house-story-copy">{identity.story[language]}</p>
      </> : <p>{description}</p>}</div>
    <div className="stay-hero-grid">
      <div className="stay-hero-lead"><Image src={lead.src} alt={lead.alt} fill priority quality={stay.heroPhoto ? 90 : 75} sizes="(min-width: 1280px) 1000px, (min-width: 768px) 90vw, 100vw" style={{ objectPosition: stay.heroPosition }} /><a href="#photo-tour" className="gallery-trigger">{zh ? `依空間瀏覽 ${stay.photos.length} 張照片` : `Explore all ${stay.photos.length} photos`}</a></div>
      {supporting.map(photo => <figure key={photo.src} className="stay-hero-detail"><Image src={photo.src} alt={photo.alt} fill quality={stay.heroPhoto ? 90 : 75} sizes="(min-width: 768px) 35vw, 50vw" />{identity && photo.src === inside?.src && <figcaption className="sr-only">{identity.caption[language]}</figcaption>}</figure>)}
    </div>
  </div>;
}
