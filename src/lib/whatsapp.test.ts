import { describe, expect, it } from 'vitest'
import { WHATSAPP_NUMBER } from '@/config/shop'
import { buildWhatsAppUrl } from './whatsapp'

describe('buildWhatsAppUrl', () => {
  it('builds an encoded wa.me link with product, size, quantity and total', () => {
    const url = buildWhatsAppUrl({
      productName: 'Robe longue Riad',
      reference: 'CS-001',
      price: 439,
      size: 'M',
      quantity: 2,
    })

    expect(url.startsWith(`https://wa.me/${WHATSAPP_NUMBER}?text=`)).toBe(true)
    const message = decodeURIComponent(url.split('?text=')[1] ?? '')
    expect(message).toContain('Robe longue Riad')
    expect(message).toContain('CS-001')
    expect(message).toContain('Taille : M')
    expect(message).toContain('Quantité : 2')
    expect(message).toContain('878')
  })

  it('rejects an invalid quantity', () => {
    expect(() =>
      buildWhatsAppUrl({
        productName: 'Robe',
        reference: 'CS-001',
        price: 100,
        quantity: 0,
      }),
    ).toThrow()
  })
})
