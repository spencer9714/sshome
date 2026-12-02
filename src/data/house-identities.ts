// Editorial color stories reflect the photographed interiors, not a claim
// about the owners' original naming process or additional amenities.
type LocalizedText = { en: string; 'zh-Hant': string };

export type HouseIdentity = {
  key: 'sage' | 'sand' | 'amber';
  color: LocalizedText;
  mood: LocalizedText;
  story: LocalizedText;
  caption: LocalizedText;
  interiorPhoto: string;
};

const houseIdentities: Record<string, HouseIdentity> = {
  'desert-retreat-pool-hot-tub-visalia': {
    key: 'sage',
    color: { en: 'Sage green', 'zh-Hant': '鼠尾草綠' },
    mood: { en: 'A softer shade of slow.', 'zh-Hant': '一抹綠，讓步調慢下來。' },
    story: {
      en: 'An earthy green sofa, warm wood, and creamy neutrals give Sage its easygoing feel. Come back from the trees to a softer shade of green.',
      'zh-Hant': '綠色沙發、暖木質與奶油色調，呈現 Sage 自然沉靜的一面。走完森林步道，回來換一種綠意，繼續放鬆。',
    },
    caption: { en: 'Earthy greens & warm wood', 'zh-Hant': '自然綠意與暖木質' },
    interiorPhoto: '/stays/desert-retreat/living-room-1-hq.jpg',
  },
  'sand-house-pool-putting-green-visalia': {
    key: 'sand',
    color: { en: 'Warm sand', 'zh-Hant': '暖砂色' },
    mood: { en: 'Light, warm, wonderfully unhurried.', 'zh-Hant': '明亮溫柔，不趕時間。' },
    story: {
      en: 'Creamy upholstery, pale wood, and woven textures bring Sand’s warm neutrals to life. Light, natural, and made for afternoons without a schedule.',
      'zh-Hant': '奶油色織品、淺木質與編織細節，把 Sand 的暖砂色化成看得見的日常。明亮、自然，適合一個不排滿行程的午後。',
    },
    caption: { en: 'Soft neutrals & natural textures', 'zh-Hant': '柔和砂色與自然質感' },
    interiorPhoto: '/stays/sand-house/living-room-1.jpg',
  },
  'luxury-family-home-hot-tub-game-room-visalia': {
    key: 'amber',
    color: { en: 'Golden amber', 'zh-Hant': '琥珀暖色' },
    mood: { en: 'A little golden warmth.', 'zh-Hant': '把相聚，染上一點暖意。' },
    story: {
      en: 'Caramel leather, warm wood, and touches of black give Amber its golden warmth. A welcoming backdrop for long conversations and one more game.',
      'zh-Hant': '焦糖色皮沙發、暖木質與俐落黑色點綴，呼應 Amber 的琥珀暖意。坐下來聊久一點，或再玩一局，都是假期。',
    },
    caption: { en: 'Caramel leather & golden tones', 'zh-Hant': '焦糖皮革與琥珀色調' },
    interiorPhoto: '/stays/luxury-family-home/living-room-3.jpg',
  },
};

export function getHouseIdentity(slug: string): HouseIdentity | undefined {
  return houseIdentities[slug];
}
