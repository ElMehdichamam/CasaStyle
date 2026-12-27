import { MessageCircle } from 'lucide-react'
import type { Product } from '@/data/products'
import { effectivePrice } from '@/lib/catalogue'
import { formatMAD } from '@/lib/format'
import { productHref } from '@/lib/router'
import { buildWhatsAppUrl } from '@/lib/whatsapp'
import { cn } from '@/lib/cn'

export function discountPercent(product: Product): number | null {
  if (!product.salePrice) return null
  return Math.round((1 - product.salePrice / product.price) * 100)
}

export function ProductCard({ product }: { product: Product }) {
  const price = effectivePrice(product)
  const discount = discountPercent(product)
  const whatsappHref = buildWhatsAppUrl({
    productName: product.name,
    reference: product.reference,
    price,
    quantity: 1,
  })

  return (
    <article className="group flex flex-col">
      <div className="relative overflow-hidden rounded-2xl bg-sand">
        <a
          href={productHref(product.id)}
          aria-label={`Voir ${product.name}`}
          className="block"
        >
          <img
            src={product.images[0]}
            alt={`${product.name} — ${product.category}`}
            loading="lazy"
            width={720}
            height={960}
            className="aspect-[3/4] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        </a>
        {product.badge && (
          <span
            className={cn(
              'absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-bold',
              product.badge === 'Promo'
                ? 'bg-clay text-white'
                : 'bg-paper/95 text-ink',
            )}
          >
            {product.badge === 'Promo' && discount ? `-${discount} %` : product.badge}
          </span>
        )}
        <a
          href={whatsappHref}
          target="_blank"
          rel="noreferrer"
          aria-label={`Commander ${product.name} sur WhatsApp`}
          title="Commander sur WhatsApp"
          className="absolute right-3 bottom-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#1faa55] text-white shadow-lg transition-transform hover:scale-105 active:scale-95"
        >
          <MessageCircle className="h-5 w-5" aria-hidden />
        </a>
      </div>

      <div className="flex flex-1 flex-col px-1 pt-4">
        <p className="text-xs font-bold tracking-wide text-muted uppercase">
          {product.category}
        </p>
        <h3 className="mt-1 font-display text-lg leading-snug font-medium">
          <a href={productHref(product.id)} className="hover:text-clay-dark hover:underline">
            {product.name}
          </a>
        </h3>
        <p className="mt-1 text-xs text-muted">
          Tailles : {product.sizes.join(' · ')}
        </p>
        <p className="mt-2 flex flex-wrap items-baseline gap-x-2">
          <span className="text-base font-extrabold">{formatMAD(price)}</span>
          {product.salePrice && (
            <span className="text-sm text-muted line-through">
              {formatMAD(product.price)}
            </span>
          )}
        </p>
      </div>
    </article>
  )
}
