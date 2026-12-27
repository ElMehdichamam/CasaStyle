export type Route =
  | { name: 'home' }
  | { name: 'catalogue'; category: string; query: string; promoOnly: boolean }
  | { name: 'product'; id: string }

export function parseHash(hash: string): Route {
  const raw = hash.replace(/^#/, '') || '/'
  const [pathPart, queryPart] = raw.split('?')
  const params = new URLSearchParams(queryPart ?? '')

  if (pathPart === '/' || pathPart === '') {
    return { name: 'home' }
  }

  if (pathPart === '/boutique') {
    return {
      name: 'catalogue',
      category: params.get('categorie') ?? 'Toutes',
      query: params.get('recherche') ?? '',
      promoOnly: params.get('promos') === '1',
    }
  }

  const productMatch = pathPart?.match(/^\/produit\/(.+)$/)
  if (productMatch?.[1]) {
    return { name: 'product', id: decodeURIComponent(productMatch[1]) }
  }

  return { name: 'home' }
}

export function boutiqueHref(category?: string, query?: string, promoOnly = false): string {
  const params = new URLSearchParams()
  if (category && category !== 'Toutes') params.set('categorie', category)
  if (query) params.set('recherche', query)
  if (promoOnly) params.set('promos', '1')
  const qs = params.toString()
  return `#/boutique${qs ? `?${qs}` : ''}`
}

export function productHref(id: string): string {
  return `#/produit/${encodeURIComponent(id)}`
}
