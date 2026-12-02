import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/json-ld';
import { pageUpdates } from '@/data/page-updates';
import { airbnbUrl, factsCheckedOn, stays } from '@/data/stays';
import { breadcrumbSchema } from '@/lib/schema';
import { absoluteUrl, parkFacts, site } from '@/lib/site';

export const metadata: Metadata = {
  title: '紅杉國家公園自駕住宿指南｜Visalia 家庭與團體住宿',
  description: '了解選擇 Visalia 住宿的優點，規劃 Sequoia、Kings Canyon 兩天一夜及三天兩夜行程，了解 SSHOME 三間房源的床位、泳池與訂房方式。',
  alternates: { canonical: '/zh-tw/sequoia-guide', languages: { en: '/sequoia-kings-canyon-guide', 'zh-Hant': '/zh-tw/sequoia-guide', 'x-default': '/sequoia-kings-canyon-guide' } },
  openGraph: { title: '紅杉國家公園自駕住宿指南', url: '/zh-tw/sequoia-guide', locale: 'zh_TW', type: 'article', images: [{ url: site.ogImage }] },
};

const guideTitle = '紅杉國家公園自駕住宿指南｜Visalia 家庭與團體住宿';
const guideDescription = '了解選擇 Visalia 住宿的優點，規劃 Sequoia、Kings Canyon 兩天一夜及三天兩夜行程，了解 SSHOME 三間房源的床位、泳池與訂房方式。';

const seasonsZh = [
  { name: '深秋到春天', body: '下雪時公園道路可能要求使用雪鏈，山路也隨時可能要求。公園入口附近可以購買或租用雪鏈。' },
  { name: '5 月到 11 月上中旬', body: 'Kings Canyon 通往 Cedar Grove 的道路通常在這段期間開放，實際日期會隨天氣調整。' },
  { name: '5 月下旬', body: 'Mineral King Road 通常在陣亡將士紀念日前的星期三重新開放。部分路段未鋪面，不建議 RV 和拖車進入。' },
  { name: '人多的日子', body: 'Giant Forest 和 Sherman Tree 一帶的 Generals Highway 常有塞車，請多預留時間。' },
];

const sightsZh = [
  ['General Sherman Tree（Giant Forest）', '以體積計算是世界最大的樹，位於 Sequoia 國家公園。'],
  ['Moro Rock', 'Sequoia 的花崗岩圓頂，沿階梯而上可以看到開闊的景色。'],
  ['General Grant Tree（Grant Grove）', '位於 Kings Canyon，靠近 Big Stump 入口的巨杉林。'],
  ['Cedar Grove', 'Kings Canyon 深入峽谷的區段，只有道路開放時才能抵達。'],
];

export default function ChineseGuide() {
  return <article lang="zh-Hant" className="journal-page mx-auto max-w-3xl px-4 py-16 leading-relaxed sm:px-6">
    <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Article', headline: guideTitle, description: guideDescription, inLanguage: 'zh-Hant', url: absoluteUrl('/zh-tw/sequoia-guide'), dateModified: pageUpdates['/zh-tw/sequoia-guide'], author: { '@type': 'Organization', name: site.name }, publisher: { '@type': 'Organization', name: site.name } }} />
    <JsonLd data={breadcrumbSchema([{ name: '中文首頁', path: '/zh-tw' }, { name: '自駕指南', path: '/zh-tw/sequoia-guide' }])} />
    <p className="text-sm text-ember">自駕旅遊指南</p><h1 className="mt-3 text-4xl">去紅杉國家公園，住哪裡、怎麼安排？</h1>
    <p className="mt-6 text-xl">如果同行有兩個家庭，除了離公園多遠，也要比較臥室分配、額外床位、採買與回到住宿後的活動空間。</p>
    <section className="mt-10 rounded-lg bg-sand p-6"><h2 className="text-3xl">為什麼選擇住 Visalia？</h2><p className="mt-4">Visalia 的市區餐飲與日常採買方便，適合先補給、再開車進國家公園。回到住宿後，可以一起煮飯，也可以留半天享受房屋設施，讓旅程不只是在景點之間趕路。</p><p className="mt-4">Visalia 有兩間 Costco：<a href="https://www.costco.com/warehouse-locations/warehouse-1017.html" className="underline">Visalia 店</a>及<a href="https://www.costco.com/warehouse-locations/warehouse-1741.html" className="underline">North Visalia 店</a>。依屋主的在地車程估計，Amber House 開車到 Target 不到五分鐘；實際時間依交通狀況而異。</p><p className="mt-4">三間房源都有 Wi-Fi；Sage House 和 Sand House 的第二間臥室都有書桌、椅子、螢幕與桌燈。Amber House 沒有專用工作區。</p></section>
    <section className="mt-10"><h2 className="text-3xl">把住宿也排進旅程</h2><p className="mt-4">每間住宿都有完整廚房，最多可住14人，包含額外睡眠安排。Sage House 適合想享受私人泳池與火坑的旅客；隔壁的 Sand House 有泳池與推桿果嶺；Amber House 則有撞球桌與閣樓遊戲空間。人多的話，可以把 Sage House 和 Sand House 一起訂，後院有門相通。房源位於公園外，前往 Sequoia 可走 Highway 198，前往 Kings Canyon 可走 Highway 180；入口之後仍需預留山路、停車與步行時間。</p></section>
    <section className="mt-10"><h2 className="text-3xl">入口車程，不是景點車程</h2><p className="mt-4">依美國國家公園管理局資料，從 Visalia Municipal Airport 到 Sequoia 的 Ash Mountain 入口約 1 小時，到 Kings Canyon 入口約 1.5 小時。這不是從房源實測的車程。進入公園後仍有山路，前往 Giant Forest、General Sherman Tree 要另外預留行車、停車與步行時間。</p><a href={parkFacts.sourceUrl} className="mt-3 inline-block underline">查看 NPS 官方交通資訊</a></section>
    <section className="mt-10"><h2 className="text-3xl">開大型車或團體出遊</h2><p className="mt-4">從 Highway 198 上山時，Potwisha Campground 到 Giant Forest Museum 之間不建議超過 22 英尺的車輛通行；Foothills Visitor Center 到 Potwisha 之間則不建議超過 24 英尺的車輛通行。美國國家公園管理局建議較長的車輛改走 Highway 180。</p><Link href="/zh-tw/sequoia-group-lodging" className="mt-3 inline-block underline">看 10～14 人團體住宿與床位分配</Link></section>
    <section className="mt-10"><h2 className="text-3xl">兩天一夜：先享受住宿，再出發看巨杉</h2><ol className="mt-4 list-decimal space-y-4 pl-5"><li><strong>第一天：採買、入住與放鬆。</strong>先在 Visalia 補給，依確認的入住時間抵達。住 Sage House，可視天氣享受私人泳池、玩 cornhole 投沙包，晚上用 98 吋電視看電影；住 Sand House，可以游泳或在後院果嶺推桿；住 Amber House，可打撞球、在閣樓玩桌遊。一起煮晚餐，若想烤肉，提前向房東安排另計費的瓦斯。</li><li><strong>第二天：Sequoia 公園日。</strong>依約定時間退房並提早出發，按道路開放狀況安排 Giant Forest 與 General Sherman Tree，再返程。預留山路、停車及步行時間，不要把兩座公園的所有景點塞進同一天。</li></ol></section>
    <section className="mt-10"><h2 className="text-3xl">三天兩夜：巨杉探險，也留時間享受設施</h2><ol className="mt-4 list-decimal space-y-4 pl-5"><li><strong>第一天：把入住當成度假的開始。</strong>採買並入住後，先分配房間、整理行李。Sage House 可安排泳池與戶外遊戲，Sand House 可安排泳池與推桿，Amber House 可安排撞球和閣樓桌遊，晚上一起下廚吃飯。</li><li><strong>第二天：白天看巨杉，晚上回住宿放鬆。</strong>白天探索 Sequoia，依路況、日照與體力選擇景點，留時間回住宿吃晚餐。熱水池若已準備好，可安排泡湯；Sage House 和 Sand House 可依房屋規則及當地條件使用火坑，Amber House 則可看電影或再打一場撞球。</li><li><strong>第三天：悠閒早餐，或順路再看一座公園。</strong>一起吃早餐、收拾行李，在確認的退房時間前離開。若返程方向、體力及路況允許，退房後再經 Highway 180 安排 Kings Canyon 的 Grant Grove。Cedar Grove 是另一段深入峽谷的行程，不能視為入口附近的順路停靠點。</li></ol></section>
    <section className="mt-10 rounded-lg bg-sand p-6"><h2 className="text-3xl">想多享受一天 Airbnb？安排四天三夜</h2><p className="mt-4">多住一晚，就能把第三天留給住宿：睡晚一點、一起煮飯，在 Sage House 或 Sand House 享受泳池與後院，或在 Amber House 玩撞球、閣樓桌遊，第四天再依約定時間退房。三間都有 Wi-Fi；Sage House 和 Sand House 有專用工作區。</p><p className="mt-4 text-sm">Sage House 和 Sand House 有泳池，都不加熱；Amber House 沒有泳池。三間都有熱水池，但不保證第一晚可用；若是行程重點，請先向房東確認。烤肉瓦斯與 EV 充電另計費，戶外設施依房屋規則及當時條件使用。</p><Link href="/zh-tw#homes" className="mt-4 inline-block underline">比較三間房源與設施</Link></section>
    <section className="mt-10"><h2 className="text-3xl">季節路況</h2><div className="mt-5 space-y-5">{seasonsZh.map((season) => <div key={season.name}><h3 className="font-sans text-base font-semibold tracking-normal">{season.name}</h3><p className="mt-1.5 text-stone">{season.body}</p></div>)}</div><Link href="/zh-tw/sequoia-winter-guide" className="mt-5 inline-block font-medium underline">冬天要去？閱讀紅杉國家公園冬季指南</Link></section>
    <section className="mt-10"><h2 className="text-3xl">值得安排的景點</h2><ul className="mt-4 list-disc space-y-2 pl-5 text-stone marker:text-ember">{sightsZh.map(([name, body]) => <li key={name}><strong className="font-medium text-ink">{name}：</strong>{body}</li>)}</ul></section>
    <section className="mt-10"><h2 className="text-3xl">三間住宿怎麼選？</h2><div className="mt-5 space-y-5">{stays.map((stay) => <div key={stay.slug} className="rounded-lg border border-line bg-white p-6"><h3 className="text-2xl"><Link href={`/zh-tw/stays/${stay.slug}`}>{stay.name}</Link></h3><p className="mt-3">{stay.summaryZh}</p><p className="mt-3">最多 14 人包含額外床位，並不是 14 張固定床。請先確認每位旅客的睡眠安排。</p><a href={airbnbUrl(stay)} data-booking-placement="chinese-guide" data-airbnb-intent="listing" className="mt-4 inline-block rounded-md bg-ember px-4 py-3 text-white">到 Airbnb 查日期、價格及聯絡房東</a></div>)}</div></section>
    <section className="mt-10"><h2 className="text-3xl">訂房與出發前確認</h2><p className="mt-4">各間的熱水池都不保證第一晚可用；如需使用請先詢問房東。EV 充電與烤肉瓦斯另計費，價格、房屋規則與取消條款以 Airbnb 為準。冬季出發前請查看雪鏈要求與道路狀況。</p><a href={parkFacts.conditionsUrl} className="mt-3 inline-block underline">查看 NPS 最新路況</a></section>
    <p className="mt-10 text-xs text-stone">資料更新：{factsCheckedOn}。行程為規劃建議，請依季節、路況及實際入住／退房時間調整。</p><Link href="/sequoia-kings-canyon-guide" className="mt-5 inline-block underline">English park guide</Link>
  </article>;
}
