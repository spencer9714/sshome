import Image from 'next/image';
import Link from 'next/link';
import { CompareTable } from '@/components/compare-table';
import { FaqList } from '@/components/faq-list';
import { JsonLd } from '@/components/json-ld';
import { ReviewCard } from '@/components/review-card';
import { ReviewCardZh } from '@/components/review-card-zh';
import { airbnbUrl, factsCheckedOn, getHeroPhoto, siteFaqs, stays } from '@/data/stays';
import { siteFaqsZh, staysZh } from '@/data/stays-zh';
import { zhStayPath } from '@/lib/locales';
import { collectionSchema, faqSchema, stayPath } from '@/lib/schema';
import { parkFacts } from '@/lib/site';
import { getHouseIdentity } from '@/data/house-identities';
import { HouseColorMark } from '@/components/house-color-mark';

export function HomeExperience({ language = 'en' }: { language?: 'en' | 'zh-Hant' }) {
  const zh = language === 'zh-Hant';
  const path = (value: string) => zh ? value === '/sequoia-kings-canyon-guide' ? '/zh-tw/sequoia-guide' : `/zh-tw${value}` : value;
  const homePath = (stay: (typeof stays)[number]) => zh ? zhStayPath(stay.slug) : stayPath(stay);
  const faqs = zh ? siteFaqsZh : siteFaqs.filter((faq) => !['Which homes have a swimming pool?', 'How should two families or 10 to 14 guests choose a home?', 'How far is Visalia from Sequoia and Kings Canyon National Parks?'].includes(faq.question));
  const reviews = stays.flatMap((stay) => stay.reviews.map((review, index) => ({ review, stay, index }))).slice(0, 3);
  const character = zh ? [
    { label: '泳池畔的慢時光', description: '午後在泳池邊放空，晚上圍著火坑聊天。五間臥室，讓每個人都找到自己的角落。' },
    { label: '游泳、推桿，隨心安排', description: '先打一輪推桿，還是先下水？泳池、果嶺與戶外休憩空間，把日常留在門外。' },
    { label: '再玩一局，也不必趕時間', description: '撞球、閣樓遊戲與私人熱水池。白天出門探險，晚上也有值得期待的時光。' },
  ] : [
    { label: 'Poolside living', description: 'Afternoons by the water. Evenings around the fire pit. Five bedrooms and plenty of room to find your own little corner.' },
    { label: 'A playful kind of escape', description: 'A swim, a putt, a long lunch outside. Your own pool and putting green, with nowhere else you need to be.' },
    { label: 'Made for one more game', description: 'A pool table, loft games, and a private hot tub. For days out exploring and evenings worth staying in.' },
  ];
  const journal = zh ? [
    { category: '國家公園', title: '巨杉之間，換個步調。', description: 'Sequoia 與 Kings Canyon 的路線、入口與行程，讓第一次自駕也能從容安排。', href: path('/sequoia-kings-canyon-guide'), action: '閱讀自駕指南' },
    { category: '當地生活', title: '住 Visalia 的美好日常。', description: '採買食材、找間餐廳，再回到自己的空間。一個方便補給、也值得停留的旅程起點。', href: path('/sequoia-kings-canyon-guide'), action: '認識 Visalia' },
    { category: '冬季旅行', title: '山上看雪，山下慢住。', description: '出發前了解雪鏈、季節性道路與天氣，把冬季旅行的彈性也排進行程。', href: path('/sequoia-winter-guide'), action: '規劃冬季旅程' },
  ] : [
    { category: 'The national parks', title: 'Big trees. A fresh perspective.', description: 'Find your route to Sequoia and Kings Canyon, with a little room in the itinerary for the unexpected.', href: path('/sequoia-kings-canyon-guide'), action: 'Explore the park guide' },
    { category: 'Life in the valley', title: 'A good place to come back to.', description: 'Groceries for the kitchen, a table downtown, an easy evening at home. Get to know your Visalia base.', href: `${path('/sequoia-kings-canyon-guide')}#where-to-stay`, action: 'Why choose Visalia?' },
    { category: 'The winter edit', title: 'Snow days. Slow evenings.', description: 'A little preparation makes all the difference. Plan for tire chains, mountain weather, and seasonal roads.', href: path('/sequoia-winter-guide'), action: 'Plan a winter visit' },
  ];

  return <>
    <JsonLd data={collectionSchema(language)} />
    <JsonLd data={faqSchema(faqs)} />
    <section className="home-hero">
      <div className="hero-copy">
        <p className="eyebrow">{zh ? '加州 VISALIA・私人度假住宿' : 'A private collection · Visalia, California'}</p>
        <h1 className="hero-heading">{zh ? <>把假期，<em>過成喜歡的樣子。</em></> : <>A slower kind <em>of California.</em></>}</h1>
        <p className="hero-description">{zh ? '三間各有個性的整棟住宿。為 Sequoia 與 Kings Canyon 而來，也為一起度過的時光停留。' : 'Three distinctive homes. A gateway to Sequoia & Kings Canyon. And a little more time for the people you came with.'}</p>
        <div className="hero-actions">
          <Link href="#homes" className="text-link">{zh ? '探索私人度假系列' : 'Discover the collection'}</Link>
        </div>
      </div>
      <figure className="hero-visual">
        <div className="hero-image-frame">
          <Image src="/stays/desert-retreat/pool-baja-shelf-hq.jpg" alt={zh ? 'Sage House 的私人泳池、池內躺椅與陽光下的住宅' : 'The Sage House private pool, in-water loungers, and sunlit home in Visalia'} fill priority quality={90} sizes="(min-width: 1920px) 1920px, 100vw" className="hero-photo" />
        </div>
        <figcaption className="hero-caption">
          <span>{zh ? '泳池畔的午後' : 'The afternoon is yours'}</span>
          <Link href={homePath(stays[0])} className="hero-house-link"><span className="house-theme" data-house="sage"><span className="house-color-swatch" aria-hidden="true" /></span>The Sage House</Link>
        </figcaption>
      </figure>
    </section>

    <nav className="editorial-shell arrival-strip" aria-label={zh ? '選擇你的度假屋' : 'Choose your home'}>
      {stays.map(stay => <Link href={homePath(stay)} key={stay.slug}><HouseColorMark slug={stay.slug} language={language} /><span className="arrival-house-name">{stay.name}</span><span className="arrival-house-facts">{zh ? `${stay.bedrooms} 間臥室・最多 ${stay.guests} 人` : `${stay.bedrooms} bedrooms · Up to ${stay.guests} guests`}</span></Link>)}
    </nav>

    <section className="editorial-shell section-space intro-grid">
      <p className="eyebrow">{zh ? '三間住宿，三種色彩個性' : 'The collection, in color'}</p>
      <div>
        <h2 className="display-title">{zh ? <>用一種顏色，<br /><em>記住一段假期。</em></> : <>Three homes.<br /><em>A California palette.</em></>}</h2>
        <p className="intro-copy">{zh ? 'Sage 的草本綠、Sand 的暖砂色、Amber 的琥珀暖意。每個名字都能在室內找到呼應：沙發的色調、木質的溫度，與各自的生活步調。選一間，住進喜歡的氛圍。' : 'Earthy sage. Sun-warmed sand. Golden amber. Each name has a feeling, and each home brings it to life through color, texture, and the little details you notice when you settle in.'}</p>
        <div className="collection-palette" aria-label={zh ? '探索三間住宿的色彩' : 'Explore the three house palettes'}>
          {stays.map(stay => <Link key={stay.slug} href={homePath(stay)} aria-label={zh ? `探索 ${stay.name} 的色彩與空間` : `Explore the colors and interiors of ${stay.name}`}><HouseColorMark slug={stay.slug} language={language} /></Link>)}
        </div>
      </div>
    </section>

    <section id="homes" className="editorial-shell pb-20 lg:pb-32">
      <div className="collection-heading">
        <div><p className="eyebrow">{zh ? '三間住宿，三種度假步調' : 'The collection'}</p><h2 className="display-title mt-4">{zh ? '找到你的那一間。' : 'Find your kind of escape.'}</h2></div>
        <Link href="#compare" className="text-link">{zh ? '比較床位與設施' : 'Compare the details'}</Link>
      </div>
      <div className="residences-grid">
        {stays.map((stay, index) => <article key={stay.slug} className="house-theme residence-card" data-house={getHouseIdentity(stay.slug)?.key}>
          <div className="residence-photography">
            <Link href={homePath(stay)} className="residence-image" aria-label={zh ? `探索 ${stay.name}` : `Explore ${stay.name}`}>
              <Image src={getHeroPhoto(stay).src} alt={getHeroPhoto(stay).alt} fill quality={stay.slug.startsWith('desert-') ? 90 : 75} sizes="(min-width: 1024px) 60vw, 100vw" />
            </Link>
            <div className="residence-inset" aria-hidden="true">
              <Image src={index === 2 ? '/stays/luxury-family-home/primary-bedroom-1.jpg' : getHouseIdentity(stay.slug)!.interiorPhoto} alt="" fill sizes="(min-width: 1024px) 220px, 120px" />
            </div>
          </div>
          <div className="residence-copy">
            <HouseColorMark slug={stay.slug} language={language} />
            <h3 className="residence-title"><Link href={homePath(stay)}>{stay.name}</Link></h3>
            <p className="residence-kicker">{character[index].label}</p>
            <p className="residence-description">{character[index].description}</p>
            <p className="residence-facts">{zh ? `${stay.bedrooms} 間臥室・${stay.baths} 間衛浴・最多 ${stay.guests} 人` : `${stay.bedrooms} bedrooms · ${stay.baths} baths · Up to ${stay.guests} guests`}</p>
            <div className="residence-actions">
              <Link href={homePath(stay)} className="text-link">{zh ? '探索這間住宿' : 'Explore the home'}</Link>
              <a href={airbnbUrl(stay)} data-booking-placement={zh ? 'zh-home-card' : 'home-card'} data-airbnb-intent="availability" className="text-link">{zh ? 'Airbnb 查日期' : 'Dates on Airbnb'}</a>
            </div>
          </div>
        </article>)}
      </div>
      <p className="collection-note">{zh ? '14 人容量包含加床空間，請先查看各房床位配置。Sage 與 Sand 的泳池不加熱；Amber 沒有泳池。三間皆有私人熱水池，第一晚不保證可用。' : 'Capacity includes extra sleeping spaces; check each home’s bed arrangements. Sage and Sand have unheated pools; Amber has no pool. All three have a private hot tub; first-night use is not guaranteed.'}</p>
    </section>

    <section id="together" className="together-section section-space">
      <div className="editorial-shell together-grid">
        <div className="together-pictures">
          <div className="together-picture"><Image src={getHeroPhoto(stays[0]).src} alt={zh ? 'Sage House 的泳池與住宅' : 'The pool and home at The Sage House'} fill sizes="(min-width: 768px) 30vw, 60vw" /></div>
          <div className="together-picture"><Image src={getHeroPhoto(stays[1]).src} alt={zh ? '隔壁 Sand House 的推桿果嶺' : 'The putting green at The Sand House next door'} fill sizes="(min-width: 768px) 20vw, 40vw" /></div>
        </div>
        <div className="together-copy">
          <p className="eyebrow">{zh ? 'SAGE ＋ SAND・相鄰兩棟' : 'Sage + Sand · Better together'}</p>
          <h2 className="display-title">{zh ? <>一起出發，<br /><em>就住在隔壁。</em></> : <>Your people.<br /><em>Your own two homes.</em></>}</h2>
          <p>{zh ? '大家住得近，也保有各自的空間。Sage 和 Sand 緊鄰彼此，同時訂下兩棟，後院連接門便能讓同行親友來往。兩間廚房、兩座私人泳池，讓一起旅行更從容。' : 'Close enough for coffee together. Enough space for a little quiet. Book Sage and Sand next door to each other, and a connecting backyard gate brings your group together—with two kitchens and two private pools to make yourselves at home.'}</p>
          <dl className="together-stats">{[[zh ? '最多旅客' : 'Guests, up to', '28'], [zh ? '間臥室' : 'Bedrooms', '10'], [zh ? '間衛浴' : 'Bathrooms', '6']].map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          <Link href={path('/sequoia-group-lodging')} className="button-light">{zh ? '規劃兩棟住宿' : 'Plan a stay together'}</Link>
          <p className="together-note">{zh ? '兩棟須在 Airbnb 分別訂房，並先確認相同日期皆可入住。28 人包含氣墊床；泳池不加熱。禁止派對與活動。' : 'Book each home separately on Airbnb and confirm both are available for the same dates. Capacity includes air mattresses. Pools are unheated. No parties or events.'}</p>
        </div>
      </div>
    </section>

    <section className="editorial-shell section-space experience-section">
      <div className="experience-picture"><Image src="/stays/sand-house/pool-sun-loungers.jpg" alt={zh ? 'Sand House 泳池旁的遮陽傘與躺椅' : 'Sun loungers and umbrellas beside the pool at The Sand House'} fill sizes="(min-width: 768px) 43vw, 100vw" /></div>
      <div className="experience-copy">
        <p className="eyebrow">{zh ? '山野之間，生活之中' : 'Beyond the front door'}</p>
        <h2 className="display-title">{zh ? <>巨杉的壯闊，<br /><em>與午後的悠閒。</em></> : <>A day among giants.<br /><em>An evening all yours.</em></>}</h2>
        <p>{zh ? '從 Visalia 出發，走進 Sequoia 與 Kings Canyon 的山林。回程採買晚餐食材，把剩下的時間留給庭院、熱水池，與身邊的人。' : 'Sequoia and Kings Canyon are the day trip. Visalia is where you settle in. Pick up something for dinner on your way home, claim your favorite spot outside, and leave tomorrow for tomorrow.'}</p>
        <dl className="experience-details">{parkFacts.drives.map((drive, index) => <div key={drive.place}><dt>{drive.place}</dt><dd>{zh ? index === 0 ? '入口約 1 小時' : '入口約 1.5 小時' : drive.time}</dd></div>)}</dl>
        <p className="!text-xs">{zh ? '車程依 NPS 資料，從 Visalia Municipal Airport 至公園入口；住宿出發時間可能不同，園內山路需另計。' : 'NPS estimates from Visalia Municipal Airport to park entrances. Travel from your home may differ; allow extra time for roads inside the parks.'} <a href={parkFacts.sourceUrl} className="underline">{zh ? '資料來源' : 'Source'}</a></p>
        <Link href={path('/sequoia-kings-canyon-guide')} className="text-link">{zh ? '探索國家公園行程' : 'Make a little room for adventure'}</Link>
      </div>
    </section>

    {reviews.length > 0 && <section className="review-section section-space">
      <div className="editorial-shell">
        <div className="review-heading"><p className="eyebrow">{zh ? '來自真實旅程的片刻' : 'The guest book'}</p><h2 className="display-title">{zh ? '值得留下的回憶。' : 'Good stays. Lasting memories.'}</h2></div>
        <div className="review-grid">{reviews.map(({ review, stay, index }) => zh ? <ReviewCardZh key={review.text} review={review} translation={staysZh[stay.slug].reviewTranslations[index]} stayName={stay.name} compact /> : <ReviewCard key={review.text} review={review} stayName={stay.name} compact />)}</div>
        <p className="collection-note">{zh ? '評論來自 Airbnb；中文為翻譯，可展開查看英文原文。姓名以縮寫呈現。' : 'Selected Airbnb reviews, in our guests’ own words. Names are abbreviated for privacy.'} {zh ? '房源資料查核：' : 'Listing details checked: '}{factsCheckedOn}.</p>
      </div>
    </section>}

    <section className="editorial-shell section-space">
      <p className="eyebrow">{zh ? '旅行手記' : 'Field notes'}</p>
      <h2 className="display-title mt-4">{zh ? '為旅程留一點靈感。' : 'A little inspiration for the road.'}</h2>
      <div className="journal-grid">{journal.map((entry) => <article key={entry.href} className="journal-entry"><p className="eyebrow">{entry.category}</p><h3><Link href={entry.href}>{entry.title}</Link></h3><p>{entry.description}</p><Link href={entry.href} className="text-link">{entry.action}</Link></article>)}</div>
      <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-6 text-sm text-stone"><Link href={path('/visalia-crew-housing')} className="underline underline-offset-4">{zh ? '工作出差與工程團隊住宿' : 'Staying for work? Explore crew stays'}</Link><Link href={path('/about')} className="underline underline-offset-4">{zh ? '聯絡我們' : 'Questions before you book?'}</Link></div>
    </section>

    <section id="compare" className="editorial-shell comparison-section">
      <details><summary><h2>{zh ? '找到適合大家的住宿。' : 'The right home for your people.'}</h2><span className="text-2xl" aria-hidden="true">+</span></summary><div className="comparison-content"><p className="mb-7 max-w-2xl leading-relaxed text-stone">{zh ? '仔細看看床位、設施與停車安排。每棟最多 14 人，包含加床；兩棟相鄰的是 Sage 與 Sand。' : 'A closer look at the beds, amenities, and practical details. Each home sleeps up to 14, including extra sleeping spaces. Sage and Sand are next door to each other.'}</p>{zh ? <div className="grid gap-6 md:grid-cols-3">{stays.map((stay) => <article key={stay.slug} className="border border-line p-6"><h3 className="text-3xl">{stay.name}</h3><div className="mt-2"><HouseColorMark slug={stay.slug} language={language} /></div><dl className="mt-5 divide-y divide-line text-sm">{([['戶外', 'outdoor'], ['室內', 'indoor'], ['工作區', 'work'], ['停車', 'parking']] as const).map(([label, key]) => <div key={key} className="py-3"><dt className="font-medium">{label}</dt><dd className="mt-2 leading-relaxed text-stone">{staysZh[stay.slug].compare[key]}</dd></div>)}</dl><Link href={homePath(stay)} className="text-link">查看完整床位與設施</Link></article>)}</div> : <CompareTable />}</div></details>
    </section>

    <section id="faq" className="editorial-shell section-space faq-section"><p className="eyebrow">{zh ? '出發之前' : 'Before you arrive'}</p><h2 className="display-title">{zh ? '你可能想知道。' : 'A few things you might be wondering.'}</h2><div><FaqList faqs={faqs} /></div></section>
  </>;
}
