// Page titles, descriptions and the schema.org structured data.
// Used by the pages at runtime and by the Vite build (vite.config.ts) to put
// the JSON-LD, Open Graph tags, robots.txt and sitemap.xml into the static output.

import { BRAND, CONTACT, LOCATIONS, PRICE_LISTS, formatPrice, priceRange } from './data/site.ts'

export interface PageInfo {
  path: string
  title: string
  description: string
  /** Ask search engines not to index the page (used for the 404 page). */
  noindex?: boolean
}

export const PAGES = {
  home: {
    path: '/',
    title: `${BRAND.name} ${BRAND.englishName}｜台中・斗六專業除毛`,
    description: BRAND.description,
  },
  services: {
    path: '/services',
    title: `服務價目｜${BRAND.name}`,
    description:
      '女性與男性除毛價目表：臉部、腋下、手腳、比基尼線與私密處，新客 8 折、六週內回除 9 折。',
  },
  contact: {
    path: '/contact',
    title: `聯絡預約｜${BRAND.name}`,
    description: '透過 Instagram、LINE 或電話預約瑞瑞除毛所，台中北區與斗六兩個據點。',
  },
  notFound: {
    path: '/404',
    title: `找不到頁面｜${BRAND.name}`,
    description: BRAND.description,
    noindex: true,
  },
} satisfies Record<string, PageInfo>

/** Pages listed in sitemap.xml (the 404 page is left out). */
export const SITEMAP_PAGES: PageInfo[] = [PAGES.home, PAGES.services, PAGES.contact]

/** Removes a trailing slash so paths can be appended. Returns undefined for empty input. */
export const normalizeSiteUrl = (url: string | undefined): string | undefined => {
  const trimmed = url?.trim()
  if (!trimmed) return undefined
  const parsed = new URL(trimmed)
  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    throw new Error(`VITE_SITE_URL must be an http(s) URL, got "${trimmed}"`)
  }
  return trimmed.replace(/\/+$/, '')
}

export const absoluteUrl = (siteUrl: string, path: string): string =>
  `${siteUrl}${path === '/' ? '/' : path}`

/**
 * schema.org structured data: one BeautySalon (a LocalBusiness type) per location.
 * Values still marked as placeholders in src/data/site.ts are left out on purpose,
 * so search engines never show made-up contact details.
 */
export const buildLocalBusinessJsonLd = (siteUrl?: string): Record<string, unknown> => {
  const { min, max } = priceRange(PRICE_LISTS)
  const sameAs = [CONTACT.instagram.url, CONTACT.line.url]
  const businesses = LOCATIONS.map((location, index) => ({
    '@type': 'BeautySalon',
    ...(siteUrl ? { '@id': `${siteUrl}/#location-${index + 1}` } : {}),
    name: `${BRAND.name} ${BRAND.englishName}（${location.city}）`,
    description: BRAND.description,
    ...(siteUrl ? { url: `${siteUrl}/`, image: `${siteUrl}/og-image.jpg` } : {}),
    ...(CONTACT.phone.isPlaceholder ? {} : { telephone: CONTACT.phone.url.replace(/^tel:/, '') }),
    priceRange: `${formatPrice(min)}–${formatPrice(max)}`,
    currenciesAccepted: 'TWD',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'TW',
      ...location.address,
    },
    sameAs,
  }))
  return { '@context': 'https://schema.org', '@graph': businesses }
}

/** Serialises JSON-LD for a <script> tag, escaping "<" so the data cannot close the tag. */
export const serializeJsonLd = (data: unknown): string =>
  JSON.stringify(data).replace(/</g, '\\u003c')

export const buildRobotsTxt = (siteUrl?: string): string =>
  ['User-agent: *', 'Allow: /', ...(siteUrl ? [`Sitemap: ${siteUrl}/sitemap.xml`] : []), ''].join(
    '\n',
  )

export const buildSitemapXml = (siteUrl: string, pages: PageInfo[] = SITEMAP_PAGES): string =>
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...pages.map((page) => `  <url><loc>${absoluteUrl(siteUrl, page.path)}</loc></url>`),
    '</urlset>',
    '',
  ].join('\n')
