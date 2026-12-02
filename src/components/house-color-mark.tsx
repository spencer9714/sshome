import { getHouseIdentity } from '@/data/house-identities';

export function HouseColorMark({ slug, language = 'en' }: { slug: string; language?: 'en' | 'zh-Hant' }) {
  const identity = getHouseIdentity(slug);
  if (!identity) return null;
  return <span className="house-theme house-color-mark" data-house={identity.key}>
    <span className="house-color-swatch" aria-hidden="true" />
    <span>{identity.color[language]}</span>
  </span>;
}
