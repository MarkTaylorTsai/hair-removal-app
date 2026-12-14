// Shared business details and prices for every page.
// Prices are transcribed from the price-list images in src/assets/images
// (GirlMenu.jpg / BoyMenu.jpg). Update both when prices change.
//
// Anything marked PLACEHOLDER below is not confirmed business data. Replace it
// before launch. Placeholders are kept out of the search-engine structured data.

export interface ContactLink {
  label: string
  handle: string
  url: string
}

export interface PhoneContact {
  label: string
  display: string
  url: string
  /** True while the number is a stand-in and not the studio's real phone. */
  isPlaceholder: boolean
}

export interface Location {
  city: string
  detail: string
  /** Fields for the LocalBusiness structured data (schema.org PostalAddress). */
  address: {
    addressRegion: string
    addressLocality: string
    streetAddress?: string
  }
}

export interface PriceItem {
  name: string
  price: number
}

export interface PriceList {
  id: 'women' | 'men'
  title: string
  items: PriceItem[]
  addOns: PriceItem[]
}

export const BRAND = {
  name: '瑞瑞除毛所',
  englishName: 'RaeRae Waxing',
  description:
    '瑞瑞除毛所 RaeRae Waxing：台中、斗六專業除毛服務，男女皆可預約。查看價目表與預約方式。',
} as const

export const CONTACT: {
  instagram: ContactLink
  phone: PhoneContact
  line: ContactLink
} = {
  instagram: {
    label: 'Instagram',
    handle: '@raeraewaxing',
    url: 'https://www.instagram.com/raeraewaxing/',
  },
  // PLACEHOLDER: 0912-345-667 looks like a made-up number. Replace it with the
  // studio's real phone number and set isPlaceholder to false.
  phone: {
    label: '電話',
    display: '0912-345-667',
    url: 'tel:0912345667',
    isPlaceholder: true,
  },
  line: {
    label: 'LINE 官方帳號',
    handle: '@545vfzij',
    url: 'https://line.me/ti/p/~@545vfzij',
  },
}

export const LOCATIONS: Location[] = [
  {
    city: '台中',
    detail: '台中市北區進化北路（大衛營）',
    // PLACEHOLDER: the house number is unknown. Add it to streetAddress when confirmed.
    address: { addressRegion: '台中市', addressLocality: '北區', streetAddress: '進化北路' },
  },
  {
    city: '斗六',
    detail: '斗六近斗六國中（預約完成後提供詳細地址）',
    address: { addressRegion: '雲林縣', addressLocality: '斗六市' },
  },
]

export const PRICE_LISTS: PriceList[] = [
  {
    id: 'women',
    title: '女性除毛價目表',
    items: [
      { name: '小鬍子', price: 350 },
      { name: '眉毛', price: 350 },
      { name: '腋下', price: 450 },
      { name: '半手', price: 700 },
      { name: '全手', price: 1200 },
      { name: '手/足背、指關節', price: 200 },
      { name: '小腿', price: 800 },
      { name: '全腿', price: 2000 },
      { name: '比基尼線', price: 800 },
      { name: '私密處全除', price: 1500 },
    ],
    addOns: [
      { name: '鼻毛', price: 100 },
      { name: '乳暈', price: 100 },
    ],
  },
  {
    id: 'men',
    title: '男性除毛價目表',
    items: [
      { name: '八字鬍', price: 500 },
      { name: '下巴鬍', price: 500 },
      { name: '落腮鬍', price: 1000 },
      { name: '眉毛', price: 400 },
      { name: '腋下', price: 700 },
      { name: '半手', price: 800 },
      { name: '全手', price: 1600 },
      { name: '手/足背、指關節', price: 250 },
      { name: '小腿', price: 1000 },
      { name: '全腿', price: 2200 },
      { name: '胸部', price: 1000 },
      { name: '腹部', price: 1200 },
    ],
    addOns: [
      { name: '鼻毛', price: 100 },
      { name: '乳暈', price: 100 },
    ],
  },
]

export const PROMOTIONS = ['新客體驗價 8 折', '六週內回除享 9 折優惠'] as const

/** Formats a whole New Taiwan dollar amount, e.g. 1200 -> "NT$1,200". */
export const formatPrice = (price: number): string => `NT$${price.toLocaleString('en-US')}`

/** Lowest and highest price across the lists, for the structured data. */
export const priceRange = (lists: PriceList[] = PRICE_LISTS): { min: number; max: number } => {
  const prices = lists.flatMap((list) => [...list.items, ...list.addOns].map((item) => item.price))
  return { min: Math.min(...prices), max: Math.max(...prices) }
}
