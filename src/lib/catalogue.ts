import type { Product } from '@/data/products'

export type SortOption = 'recommandes' | 'prix-asc' | 'prix-desc' | 'nouveautes'

export interface CatalogueFilters {
  category?: string
  query?: string
  sort?: SortOption
  promoOnly?: boolean
}

export function effectivePrice(
  product: Pick<Product, 'price' | 'salePrice'>,
): number {
  return product.salePrice ?? product.price
}

export function discountPercent(product: Product): number | null {
  if (!product.salePrice) return null
  return Math.round((1 - product.salePrice / product.price) * 100)
}

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
}

export function filterProducts(
  products: Product[],
  filters: CatalogueFilters = {},
): Product[] {
  const { category = 'Toutes', query = '', sort = 'recommandes', promoOnly = false } = filters
  const normalizedQuery = normalize(query.trim())

  const result = products.filter((product) => {
    if (category !== 'Toutes' && product.category !== category) return false
    if (promoOnly && !product.salePrice) return false
    if (normalizedQuery) {
      const haystack = normalize(
        `${product.name} ${product.description} ${product.category} ${product.reference}`,
      )
      if (!haystack.includes(normalizedQuery)) return false
    }
    return true
  })

  switch (sort) {
    case 'prix-asc':
      return [...result].sort(
        (a, b) => effectivePrice(a) - effectivePrice(b),
      )
    case 'prix-desc':
      return [...result].sort(
        (a, b) => effectivePrice(b) - effectivePrice(a),
      )
    case 'nouveautes':
      return [...result].sort((a, b) => {
        const aScore = a.badge === 'Nouveauté' ? 0 : 1
        const bScore = b.badge === 'Nouveauté' ? 0 : 1
        return aScore - bScore
      })
    default:
      return result
  }
}
