import { describe, expect, it } from 'vitest'
import { boutiqueHref, parseHash, productHref } from './router'

describe('parseHash', () => {
  it('parses home, catalogue and product routes', () => {
    expect(parseHash('#/')).toEqual({ name: 'home' })
    expect(parseHash('')).toEqual({ name: 'home' })
    expect(parseHash('#/boutique?categorie=Femmes&recherche=robe')).toEqual({
      name: 'catalogue',
      category: 'Femmes',
      query: 'robe',
    })
    expect(parseHash('#/produit/robe-riad')).toEqual({
      name: 'product',
      id: 'robe-riad',
    })
  })

  it('falls back to home for unknown routes', () => {
    expect(parseHash('#/inconnu')).toEqual({ name: 'home' })
  })

  it('builds hrefs that round-trip', () => {
    expect(parseHash(boutiqueHref('Caftans'))).toEqual({
      name: 'catalogue',
      category: 'Caftans',
      query: '',
    })
    expect(parseHash(productHref('sac-medina'))).toEqual({
      name: 'product',
      id: 'sac-medina',
    })
  })
})
