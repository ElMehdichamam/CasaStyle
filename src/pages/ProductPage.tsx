import { useMemo, useState } from 'react'
import {
  ChevronRight,
  MessageCircle,
  Minus,
  Plus,
  RefreshCcw,
  ShieldCheck,
  Truck,
} from 'lucide-react'
import { ProductCard, discountPercent } from '@/components/ProductCard'
import { getProductById, getRelatedProducts, type Product } from '@/data/products'
import { effectivePrice } from '@/lib/catalogue'
import { formatMAD } from '@/lib/format'
import { boutiqueHref } from '@/lib/router'
import { buildWhatsAppUrl } from '@/lib/whatsapp'
import { cn } from '@/lib/cn'

const MAX_QUANTITY = 10

function ProductNotFound() {
  return (
    <div className="mx-auto max-w-md px-4 py-24 text-center">
      <h1 className="font-display text-3xl font-semibold">Produit introuvable</h1>
      <p className="mt-3 text-muted">
        Ce produit n’est plus dans notre catalogue. Découvrez plutôt le reste
        de la boutique.
      </p>
      <a
        href={boutiqueHref()}
        className="mt-7 inline-flex h-12 items-center rounded-full bg-ink px-7 font-bold text-canvas hover:bg-clay-dark"
      >
        Voir la boutique
      </a>
    </div>
  )
}

function ProductDetails({ product }: { product: Product }) {
  const [imageIndex, setImageIndex] = useState(0)
  const [size, setSize] = useState<string | null>(
    product.sizes.length === 1 ? product.sizes[0]! : null,
  )
  const [quantity, setQuantity] = useState(1)
  const [error, setError] = useState<string | null>(null)

  const price = effectivePrice(product)
  const discount = discountPercent(product)
  const total = price * quantity
  const related = useMemo(() => getRelatedProducts(product), [product])

  const orderOnWhatsApp = () => {
    if (product.sizes.length > 1 && !size) {
      setError('Merci de choisir une taille avant de commander.')
      document
        .getElementById('choix-taille')
        ?.scrollIntoView?.({ behavior: 'smooth', block: 'center' })
      return
    }
    setError(null)
    const url = buildWhatsAppUrl({
      productName: product.name,
      reference: product.reference,
      price,
      size: size ?? undefined,
      quantity,
    })
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-12">
      <nav aria-label="Fil d’Ariane" className="flex flex-wrap items-center gap-1 text-sm text-muted">
        <a href="#/" className="hover:text-ink hover:underline">Accueil</a>
        <ChevronRight className="h-4 w-4" aria-hidden />
        <a href={boutiqueHref()} className="hover:text-ink hover:underline">Boutique</a>
        <ChevronRight className="h-4 w-4" aria-hidden />
        <a href={boutiqueHref(product.category)} className="hover:text-ink hover:underline">
          {product.category}
        </a>
        <ChevronRight className="h-4 w-4" aria-hidden />
        <span aria-current="page" className="font-semibold text-ink">{product.name}</span>
      </nav>

      <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Galerie */}
        <div>
          <div className="relative overflow-hidden rounded-3xl bg-sand">
            <img
              key={imageIndex}
              src={product.images[imageIndex]}
              alt={`${product.name} — photo ${imageIndex + 1} sur ${product.images.length}`}
              width={1000}
              height={1250}
              className="animate-fade-in aspect-[4/5] w-full object-cover"
            />
            {product.badge && (
              <span
                className={cn(
                  'absolute top-4 left-4 rounded-full px-3 py-1.5 text-sm font-bold',
                  product.badge === 'Promo' ? 'bg-clay text-white' : 'bg-paper/95 text-ink',
                )}
              >
                {product.badge === 'Promo' && discount ? `-${discount} %` : product.badge}
              </span>
            )}
          </div>
          <div className="mt-4 flex gap-3" role="group" aria-label="Photos du produit">
            {product.images.map((image, index) => (
              <button
                key={image}
                type="button"
                onClick={() => setImageIndex(index)}
                aria-pressed={imageIndex === index}
                aria-label={`Voir la photo ${index + 1}`}
                className={cn(
                  'h-24 w-20 shrink-0 overflow-hidden rounded-2xl border-2 transition-all sm:h-28 sm:w-24',
                  imageIndex === index
                    ? 'border-ink'
                    : 'border-transparent opacity-70 hover:opacity-100',
                )}
              >
                <img src={image} alt="" loading="lazy" width={240} height={300} className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Informations */}
        <div>
          <p className="text-sm font-bold tracking-wide text-clay uppercase">{product.category}</p>
          <h1 className="mt-2 font-display text-4xl font-medium tracking-tight sm:text-5xl">
            {product.name}
          </h1>
          <p className="mt-2 text-sm text-muted">Référence : {product.reference}</p>

          <p className="mt-5 flex flex-wrap items-baseline gap-x-3">
            <span className="text-3xl font-extrabold">{formatMAD(price)}</span>
            {product.salePrice && (
              <>
                <span className="text-lg text-muted line-through">{formatMAD(product.price)}</span>
                {discount && (
                  <span className="rounded-full bg-clay px-2.5 py-1 text-sm font-bold text-white">
                    -{discount} %
                  </span>
                )}
              </>
            )}
          </p>

          <p className="mt-5 leading-relaxed text-muted">{product.description}</p>
          <p className="mt-3 text-sm">
            <span className="font-bold">Matière : </span>
            <span className="text-muted">{product.fabric}</span>
          </p>

          {/* Taille */}
          <div id="choix-taille" className="mt-8">
            <p className="font-bold" id="taille-label">
              Taille{' '}
              {size && <span className="font-semibold text-clay-dark">— {size}</span>}
            </p>
            <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-labelledby="taille-label">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  role="radio"
                  aria-checked={size === s}
                  onClick={() => {
                    setSize(s)
                    setError(null)
                  }}
                  className={cn(
                    'min-h-12 min-w-12 rounded-full border px-4 font-bold transition-colors',
                    size === s
                      ? 'border-ink bg-ink text-canvas'
                      : 'border-line bg-paper hover:border-ink',
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Quantité */}
          <div className="mt-7">
            <p className="font-bold" id="quantite-label">Quantité</p>
            <div className="mt-3 inline-flex items-center rounded-full border border-line bg-paper" role="group" aria-labelledby="quantite-label">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                disabled={quantity <= 1}
                aria-label="Diminuer la quantité"
                className="inline-flex h-12 w-12 items-center justify-center rounded-l-full disabled:opacity-40"
              >
                <Minus className="h-5 w-5" aria-hidden />
              </button>
              <output aria-live="polite" aria-label={`Quantité : ${quantity}`} className="w-10 text-center text-lg font-extrabold">
                {quantity}
              </output>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(MAX_QUANTITY, q + 1))}
                disabled={quantity >= MAX_QUANTITY}
                aria-label="Augmenter la quantité"
                className="inline-flex h-12 w-12 items-center justify-center rounded-r-full disabled:opacity-40"
              >
                <Plus className="h-5 w-5" aria-hidden />
              </button>
            </div>
            {quantity >= MAX_QUANTITY && (
              <p className="mt-2 text-sm text-muted">Maximum {MAX_QUANTITY} par commande — contactez-nous pour plus.</p>
            )}
          </div>

          <p className="mt-6 text-lg">
            Total : <span className="font-extrabold">{formatMAD(total)}</span>
            <span className="text-sm text-muted"> · paiement à la livraison</span>
          </p>

          {error && (
            <p role="alert" className="mt-4 rounded-2xl bg-red-50 px-4 py-3 font-semibold text-red-900">
              {error}
            </p>
          )}

          <button
            type="button"
            onClick={orderOnWhatsApp}
            className="mt-6 flex h-14 w-full items-center justify-center gap-2.5 rounded-full bg-[#1faa55] px-7 text-lg font-extrabold text-white transition-transform hover:brightness-105 active:scale-[0.99] sm:w-auto sm:px-10"
          >
            <MessageCircle className="h-6 w-6" aria-hidden />
            Commander sur WhatsApp
          </button>
          <p className="mt-3 text-sm text-muted">
            Commande rapide : votre message pré-rempli s’ouvre dans WhatsApp.
            Confirmez la taille et la livraison avec la boutique.
          </p>

          <ul className="mt-9 space-y-3 border-t border-line pt-7 text-sm">
            <li className="flex items-center gap-3">
              <Truck className="h-5 w-5 shrink-0 text-clay" aria-hidden />
              Livraison 24–48 h à Casablanca, 2–4 jours partout au Maroc
            </li>
            <li className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 shrink-0 text-clay" aria-hidden />
              Paiement à la livraison, en espèces ou par virement
            </li>
            <li className="flex items-center gap-3">
              <RefreshCcw className="h-5 w-5 shrink-0 text-clay" aria-hidden />
              Échange sous 7 jours si la taille ne convient pas
            </li>
          </ul>
        </div>
      </div>

      {/* Produits associés */}
      <section aria-labelledby="associes-titre" className="mt-16 lg:mt-24">
        <h2 id="associes-titre" className="font-display text-3xl font-medium sm:text-4xl">
          Vous aimerez aussi
        </h2>
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  )
}

export function ProductPage({ id }: { id: string }) {
  const product = getProductById(id)
  if (!product) return <ProductNotFound />
  return <ProductDetails key={product.id} product={product} />
}
