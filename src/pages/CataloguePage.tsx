import { useMemo, useState } from 'react'
import { ArrowUpDown, Search, SearchX, X } from 'lucide-react'
import { ProductCard } from '@/components/ProductCard'
import { CATEGORIES, products } from '@/data/products'
import { filterProducts, type SortOption } from '@/lib/catalogue'
import { boutiqueHref } from '@/lib/router'
import { cn } from '@/lib/cn'

interface CataloguePageProps {
  initialCategory: string
  initialQuery: string
  initialPromoOnly: boolean
}

const SORT_OPTIONS: Array<{ value: SortOption; label: string }> = [
  { value: 'recommandes', label: 'Nos recommandations' },
  { value: 'nouveautes', label: 'Nouveautés d’abord' },
  { value: 'prix-asc', label: 'Prix croissant' },
  { value: 'prix-desc', label: 'Prix décroissant' },
]

export function CataloguePage({
  initialCategory,
  initialQuery,
  initialPromoOnly,
}: CataloguePageProps) {
  const [category, setCategory] = useState(initialCategory)
  const [query, setQuery] = useState(initialQuery)
  const [sort, setSort] = useState<SortOption>('recommandes')
  const [promoOnly, setPromoOnly] = useState(initialPromoOnly)

  const results = useMemo(
    () => filterProducts(products, { category, query, sort, promoOnly }),
    [category, query, sort, promoOnly],
  )

  const hasActiveFilters =
    category !== 'Toutes' || query.trim() !== '' || promoOnly

  const clearFilters = () => {
    setCategory('Toutes')
    setQuery('')
    setPromoOnly(false)
    setSort('recommandes')
  }

  const clearHref = boutiqueHref()

  return (
    <section aria-labelledby="catalogue-titre" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
      <p className="text-sm font-bold text-clay">La boutique</p>
      <h1 id="catalogue-titre" className="mt-2 font-display text-4xl font-medium tracking-tight sm:text-5xl">
        {promoOnly
          ? 'Nos promotions'
          : category === 'Toutes'
            ? 'Tous nos produits'
            : category}
      </h1>
      <p className="mt-3 max-w-2xl text-muted">
        Commandez directement sur WhatsApp : choisissez la taille, la quantité,
        et nous confirmons la disponibilité en quelques minutes.
      </p>

      {/* Barre d’outils */}
      <div className="mt-8 space-y-4 border-y border-line py-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <form
            role="search"
            className="flex h-12 flex-1 items-center gap-2 rounded-full border border-line bg-paper px-4"
            onSubmit={(e) => e.preventDefault()}
          >
            <Search className="h-5 w-5 shrink-0 text-muted" aria-hidden />
            <label htmlFor="recherche-catalogue" className="sr-only">
              Rechercher dans la boutique
            </label>
            <input
              id="recherche-catalogue"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher : robe, caftan, sac, lin…"
              className="w-full bg-transparent outline-none placeholder:text-muted"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Effacer la recherche"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full hover:bg-sand"
              >
                <X className="h-4 w-4" aria-hidden />
              </button>
            )}
          </form>

          <div className="flex items-center gap-4">
            <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold">
              <input
                type="checkbox"
                checked={promoOnly}
                onChange={(e) => setPromoOnly(e.target.checked)}
                className="h-5 w-5 rounded accent-[#171310]"
              />
              Promotions uniquement
            </label>
            <div className="flex items-center gap-2">
              <ArrowUpDown className="h-4 w-4 text-muted" aria-hidden />
              <label htmlFor="tri-catalogue" className="sr-only">
                Trier les produits
              </label>
              <select
                id="tri-catalogue"
                value={sort}
                onChange={(e) => setSort(e.target.value as SortOption)}
                className="h-12 rounded-full border border-line bg-paper px-4 text-sm font-semibold outline-none"
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Filtrer par catégorie"
            className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={category === cat}
                onClick={() => setCategory(cat)}
                className={cn(
                  'h-11 shrink-0 rounded-full border px-5 text-sm font-bold transition-colors',
                  category === cat
                    ? 'border-ink bg-ink text-canvas'
                    : 'border-line bg-paper hover:border-ink',
                )}
              >
                {cat}
              </button>
            ))}
          </div>
          {hasActiveFilters && (
            <a
              href={clearHref}
              onClick={(e) => {
                e.preventDefault()
                clearFilters()
              }}
              className="inline-flex h-11 items-center gap-1.5 rounded-full px-3 text-sm font-bold text-clay-dark hover:underline"
            >
              <X className="h-4 w-4" aria-hidden />
              Effacer les filtres
            </a>
          )}
        </div>
      </div>

      <p role="status" className="mt-6 text-sm font-semibold text-muted">
        {results.length === 0
          ? 'Aucun produit trouvé'
          : `${results.length} produit${results.length > 1 ? 's' : ''}`}
        {query.trim() && (
          <>
            {' '}
            pour « <span className="text-ink">{query.trim()}</span> »
          </>
        )}
      </p>

      {results.length > 0 ? (
        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
          {results.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="mx-auto max-w-md py-16 text-center">
          <SearchX className="mx-auto h-12 w-12 text-clay" aria-hidden />
          <h2 className="mt-5 font-display text-2xl font-semibold">
            Aucun produit ne correspond
          </h2>
          <p className="mt-2 text-muted">
            Essayez un autre mot — « robe », « caftan », « lin » — ou effacez
            les filtres pour voir toute la boutique.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-7 inline-flex h-12 items-center rounded-full bg-ink px-7 font-bold text-canvas transition-colors hover:bg-clay-dark"
          >
            Effacer les filtres
          </button>
        </div>
      )}
    </section>
  )
}
