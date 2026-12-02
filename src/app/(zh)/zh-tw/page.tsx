import type { Metadata } from 'next';
import { HomeExperience } from '@/components/home-experience';
import { languageAlternates } from '@/lib/locales';
import { site } from '@/lib/site';

const title = 'Visalia 紅杉國家公園住宿｜14～28人包棟・泳池度假屋｜SSHOME';
const description = '規劃 Sequoia 紅杉與 Kings Canyon 國家公園自駕旅行？探索 Visalia 三間最多14人的整棟度假屋：泳池、推桿果嶺或家庭遊戲空間。Sage 與 Sand 相鄰兩棟合計最多28人，透過 Airbnb 訂房。';
export const metadata: Metadata = {
  title: { absolute: title }, description,
  alternates: { canonical: '/zh-tw', languages: languageAlternates('/', '/zh-tw') },
  openGraph: { title, description, url: '/zh-tw', locale: 'zh_TW', alternateLocale: ['en_US'], images: [{ url: site.ogImage }] },
};

export default function ChineseHome() {
  return <HomeExperience language="zh-Hant" />;
}