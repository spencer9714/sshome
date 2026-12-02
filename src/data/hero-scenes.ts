export const heroScenes = [
  {
    id: 'sage-living',
    src: '/stays/desert-retreat/living-room-1-hq.jpg',
    width: 3600,
    height: 2400,
    house: 'The Sage House',
    href: '/stays/desert-retreat-pool-hot-tub-visalia',
    motion: 'push',
    position: '50% 55%',
    mobilePosition: '25% 50%',
    origin: '55% 50%',
    alt: {
      en: 'Green velvet, warm wood, and natural light in the living room at The Sage House',
      'zh-Hant': 'Sage House 的綠色絨布沙發、木質休閒椅與灑入客廳的自然光',
    },
  },
  {
    id: 'sand-living',
    src: '/stays/sand-house/living-room-2-hq.jpg',
    width: 3600,
    height: 2400,
    house: 'The Sand House',
    href: '/stays/sand-house-pool-putting-green-visalia',
    motion: 'right',
    position: '65% 55%',
    mobilePosition: '76% 50%',
    origin: '65% 55%',
    alt: {
      en: 'A sculptural lounge chair, cream sofa, and soft afternoon light at The Sand House',
      'zh-Hant': 'Sand House 的造型休閒椅、奶油色沙發與午後自然光',
    },
  },
  {
    id: 'sage-pool',
    src: '/stays/desert-retreat/pool-baja-shelf-hq.jpg',
    width: 3600,
    height: 2400,
    house: 'The Sage House',
    href: '/stays/desert-retreat-pool-hot-tub-visalia',
    motion: 'left',
    position: '55% 65%',
    mobilePosition: '67% 50%',
    origin: '50% 70%',
    alt: {
      en: 'Blue water, in-water loungers, and the sunlit private pool at The Sage House',
      'zh-Hant': 'Sage House 私人泳池的藍色池水、池內躺椅與陽光倒影',
    },
  },
  {
    id: 'amber-light',
    src: '/stays/luxury-family-home/living-room-4-hq.jpg',
    width: 3600,
    height: 2025,
    house: 'The Amber House',
    href: '/stays/luxury-family-home-hot-tub-game-room-visalia',
    motion: 'rise',
    position: '58% 60%',
    mobilePosition: '68% 50%',
    origin: '50% 55%',
    alt: {
      en: 'Caramel leather, patterned cushions, and a sunlit coffee table at The Amber House',
      'zh-Hant': 'Amber House 的焦糖色皮沙發、圖案抱枕與灑在茶几上的陽光',
    },
  },
] as const;

export const heroSceneDuration = 10_000;
export const heroFadeDuration = 1_500;
