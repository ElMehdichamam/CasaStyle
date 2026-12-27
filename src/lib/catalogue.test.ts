import { describe, expect, it } from 'vitest'
import { filterProducts, effectivePrice } from './catalogue'
import { products } from '@/data/products'
import { formatMAD } from './format'

const sample = products.slice(0, 4)

describe('formatMAD', () => {
  it('formats prices in dirhams with thousands separator', () => {
    expect(formatMAD(439)).toBe('439 DH')
    expect(formatMAD(1290)).toBe('1 290 DH')
  })
})

describe('effectivePrice', () => {
  it('uses sale price when present', () => {
    expect(effectivePrice({ price: 549, salePrice: 439 })).toBe(439)
    expect(effectivePrice({ price: 549 })).toBe(549)
  })
})

describe('filterProducts', () => {
  it('filters by category', () => {
    const result = filterProducts(sample, { category: sample[0]!.category })
    expect(result.every((p) => p.category === sample[0]!.category)).toBe(true)
  })

  it('searches accent-insensitively', () => {
    const result = filterProducts(products, { query: 'robe de soiree' })
    expect(result.map((p) => p.reference)).toContain('CS-003')
  })

  it('sorts by ascending price', () => {
    const result = filterProducts(products, { sort: 'prix-asc' })
    const prices = result.map(effectivePrice)
    expect(prices).toEqual([...prices].sort((a, b) => a - b))
  })

  it('returns empty array for a nonsense query', () => {
    expect(filterProducts(products, { query: 'zzzintrouvable123' })).toEqual([])
  })
})

describe('product data', () => {
  it('contains at least 12 unique products with images and sizes', () => {
    expect(products.length).toBeGreaterThanOrEqual(12)
    expect(new Set(products.map((p) => p.id)).size).toBe(products.length)
    expect(new Set(products.map((p) => p.reference)).size).toBe(products.length)
    for (const p of products) {
      expect(p.images.length).toBeGreaterThanOrEqual(2)
      expect(p.images[0]).toContain('images.unsplash.com')
      expect(p.price).toBeGreaterThan(0)
      if (p.salePrice) expect(p.salePrice).toBeLessThan(p.price)
    }
  })
})
