import { describe, expect, it } from 'vitest'
import {
  PAGES,
  buildLocalBusinessJsonLd,
  buildRobotsTxt,
  buildSitemapXml,
  normalizeSiteUrl,
  serializeJsonLd,
} from './seo'

describe('normalizeSiteUrl', () => {
  it('returns undefined when unset', () => {
    expect(normalizeSiteUrl(undefined)).toBeUndefined()
    expect(normalizeSiteUrl('  ')).toBeUndefined()
  })

  it('drops trailing slashes', () => {
    expect(normalizeSiteUrl('https://example.com/')).toBe('https://example.com')
  })

  it('rejects non-http URLs', () => {
    expect(() => normalizeSiteUrl('javascript:alert(1)')).toThrow(/http/)
    expect(() => normalizeSiteUrl('not a url')).toThrow()
  })
})

describe('buildLocalBusinessJsonLd', () => {
  it('describes each location as a BeautySalon in Taiwan', () => {
    const data = buildLocalBusinessJsonLd() as { '@graph': Record<string, unknown>[] }
    expect(data['@graph']).toHaveLength(2)
    for (const business of data['@graph']) {
      expect(business['@type']).toBe('BeautySalon')
      expect(business.priceRange).toBe('NT$100–NT$2,200')
      expect(business.address).toMatchObject({ '@type': 'PostalAddress', addressCountry: 'TW' })
    }
  })

  it('leaves out the placeholder phone number', () => {
    expect(JSON.stringify(buildLocalBusinessJsonLd())).not.toContain('0912345667')
  })

  it('adds absolute URLs only when the site URL is known', () => {
    expect(JSON.stringify(buildLocalBusinessJsonLd())).not.toContain('"url"')
    const withUrl = buildLocalBusinessJsonLd('https://example.com') as {
      '@graph': Record<string, unknown>[]
    }
    expect(withUrl['@graph'][0]).toMatchObject({
      url: 'https://example.com/',
      image: 'https://example.com/og-image.jpg',
    })
  })
})

describe('serializeJsonLd', () => {
  it('escapes "<" so the data cannot end the script tag', () => {
    expect(serializeJsonLd({ a: '</script>' })).toBe('{"a":"\\u003c/script>"}')
  })
})

describe('robots.txt and sitemap.xml', () => {
  it('points robots.txt at the sitemap when the site URL is known', () => {
    expect(buildRobotsTxt()).toBe('User-agent: *\nAllow: /\n')
    expect(buildRobotsTxt('https://example.com')).toContain(
      'Sitemap: https://example.com/sitemap.xml',
    )
  })

  it('lists the public pages but not the 404 page', () => {
    const xml = buildSitemapXml('https://example.com')
    expect(xml).toContain('<loc>https://example.com/</loc>')
    expect(xml).toContain('<loc>https://example.com/services</loc>')
    expect(xml).toContain('<loc>https://example.com/contact</loc>')
    expect(xml).not.toContain(PAGES.notFound.path)
  })
})
