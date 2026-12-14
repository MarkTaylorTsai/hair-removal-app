import { describe, expect, it } from 'vitest'
import { CONTACT, LOCATIONS, PRICE_LISTS, formatPrice, priceRange } from './site'

describe('formatPrice', () => {
  it('formats whole dollars with a thousands separator', () => {
    expect(formatPrice(350)).toBe('NT$350')
    expect(formatPrice(1200)).toBe('NT$1,200')
    expect(formatPrice(12000)).toBe('NT$12,000')
  })
})

describe('priceRange', () => {
  it('spans every item and add-on', () => {
    expect(priceRange()).toEqual({ min: 100, max: 2200 })
  })

  it('works on a custom list', () => {
    expect(
      priceRange([{ id: 'women', title: 't', items: [{ name: 'a', price: 5 }], addOns: [] }]),
    ).toEqual({ min: 5, max: 5 })
  })
})

describe('price lists', () => {
  it.each(PRICE_LISTS)('$title has positive whole prices and unique names', (list) => {
    const all = [...list.items, ...list.addOns]
    expect(all.length).toBeGreaterThan(0)
    for (const item of all) {
      expect(Number.isInteger(item.price)).toBe(true)
      expect(item.price).toBeGreaterThan(0)
    }
    expect(new Set(list.items.map((item) => item.name)).size).toBe(list.items.length)
  })

  it('has a women and a men list', () => {
    expect(PRICE_LISTS.map((list) => list.id)).toEqual(['women', 'men'])
  })
})

describe('contact details', () => {
  it('uses https links for Instagram and LINE', () => {
    expect(CONTACT.instagram.url).toMatch(/^https:\/\//)
    expect(CONTACT.line.url).toMatch(/^https:\/\//)
  })

  it('keeps the phone link and display in sync', () => {
    expect(CONTACT.phone.url).toBe(`tel:${CONTACT.phone.display.replace(/-/g, '')}`)
  })

  it('still flags the phone number as a placeholder', () => {
    // Flip this test together with isPlaceholder once the real number is in.
    expect(CONTACT.phone.isPlaceholder).toBe(true)
  })

  it('lists both studios', () => {
    expect(LOCATIONS.map((location) => location.city)).toEqual(['台中', '斗六'])
  })
})
