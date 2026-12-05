import { getHouseIdentity } from '@/data/house-identities';

export function HouseColorMark({ slug }: { slug: string; language?: 'en' | 'zh-Hant' }) {
  const identity = getHouseIdentity(slug);
  if (!identity) return null;
  return <span className="house-theme house-color-mark" data-house={identity.key} aria-hidden="true">
    <span className="house-color-swatch" aria-hidden="true" />
  </span>;
}
