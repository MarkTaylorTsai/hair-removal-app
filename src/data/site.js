// Shared business details and prices for every page.
// Prices are transcribed from the price-list images in src/assets/images
// (GirlMenu.jpg / BoyMenu.jpg). Update both when prices change.

export const BRAND = {
  name: '瑞瑞除毛所',
  englishName: 'RaeRae Waxing',
}

export const CONTACT = {
  instagram: {
    label: 'Instagram',
    handle: '@raeraewaxing',
    url: 'https://www.instagram.com/raeraewaxing/',
  },
  phone: {
    label: '電話',
    display: '0912-345-667',
    url: 'tel:0912345667',
  },
  line: {
    label: 'LINE 官方帳號',
    handle: '@545vfzij',
    url: 'https://line.me/ti/p/~@545vfzij',
  },
}

export const LOCATIONS = [
  { city: '台中', detail: '台中市北區進化北路（大衛營）' },
  { city: '斗六', detail: '斗六近斗六國中（預約完成後提供詳細地址）' },
]

export const PRICE_LISTS = [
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

export const PROMOTIONS = ['新客體驗價 8 折', '六週內回除享 9 折優惠']

export const formatPrice = (price) => `NT$${price.toLocaleString('en-US')}`
