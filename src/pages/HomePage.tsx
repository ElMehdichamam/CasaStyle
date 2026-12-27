import { useState } from 'react'
import {
  ArrowRight,
  Check,
  MessageCircle,
  RefreshCcw,
  ShieldCheck,
  Truck,
} from 'lucide-react'
import { ProductCard } from '@/components/ProductCard'
import { products, type Category } from '@/data/products'
import { discountPercent, effectivePrice } from '@/lib/catalogue'
import { formatMAD } from '@/lib/format'
import { boutiqueHref, productHref } from '@/lib/router'

const heroImage =
  'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80'
const storeImage =
  'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80'

const COLLECTIONS: Array<{
  category: Category
  title: string
  text: string
  image: string
}> = [
  {
    category: 'Femmes',
    title: 'Femmes',
    text: 'Robes, ensembles et essentiels du quotidien',
    image:
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=800&q=80',
  },
  {
    category: 'Caftans',
    title: 'Caftans & abayas',
    text: 'Robes longues, abayas et pièces de soirée',
    image:
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80',
  },
  {
    category: 'Hommes',
    title: 'Hommes',
    text: 'Lin, chemises et essentiels premium',
    image:
      'https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=800&q=80',
  },
  {
    category: 'Accessoires',
    title: 'Accessoires',
    text: 'Sacs cuir, montres et finitions dorées',
    image:
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80',
  },
]

function SectionHeading({
  title,
  text,
  href,
  linkLabel,
}: {
  title: string
  text: string
  href?: string
  linkLabel?: string
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-xl">
        <h2 className="font-display text-3xl font-medium tracking-tight sm:text-4xl">
          {title}
        </h2>
        <p className="mt-2 text-base text-muted">{text}</p>
      </div>
      {href && linkLabel && (
        <a
          href={href}
          className="inline-flex h-11 items-center gap-2 rounded-full border border-ink px-5 text-sm font-bold transition-colors hover:bg-ink hover:text-canvas"
        >
          {linkLabel}
          <ArrowRight className="h-4 w-4" aria-hidden />
        </a>
      )}
    </div>
  )
}

function Newsletter() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'error' | 'done'>('idle')

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    if (!valid) {
      setStatus('error')
      return
    }
    setStatus('done')
  }

  return (
    <section aria-labelledby="newsletter-titre" className="bg-sand/70">
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 sm:py-20">
        <h2 id="newsletter-titre" className="font-display text-3xl font-medium sm:text-4xl">
          Recevez nos nouveautés en avant-première
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-muted">
          Nouvelles collections, ventes privées et pièces limitées — un e-mail
          par semaine, sans spam. Désinscription en un clic.
        </p>

        {status === 'done' ? (
          <p
            role="status"
            className="mx-auto mt-8 flex max-w-md items-center justify-center gap-2 rounded-full bg-paper px-5 py-4 font-semibold text-ink"
          >
            <Check className="h-5 w-5 text-clay" aria-hidden />
            Merci ! Vous êtes bien inscrite à la newsletter CasaStyle.
          </p>
        ) : (
          <form onSubmit={submit} noValidate className="mx-auto mt-8 max-w-md">
            <div className="flex flex-col gap-3 sm:flex-row">
              <label htmlFor="newsletter-email" className="sr-only">
                Votre adresse e-mail
              </label>
              <input
                id="newsletter-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  setStatus('idle')
                }}
                placeholder="votre@email.com"
                aria-invalid={status === 'error'}
                aria-describedby={status === 'error' ? 'newsletter-erreur' : undefined}
                className="h-13 w-full flex-1 rounded-full border border-line bg-paper px-5 py-3.5 outline-none placeholder:text-muted focus:border-clay"
              />
              <button
                type="submit"
                className="h-13 rounded-full bg-ink px-7 py-3.5 font-bold text-canvas transition-colors hover:bg-clay-dark"
              >
                Je m’inscris
              </button>
            </div>
            {status === 'error' && (
              <p id="newsletter-erreur" role="alert" className="mt-3 text-sm font-semibold text-red-800">
                Merci de saisir une adresse e-mail valide.
              </p>
            )}
            <p className="mt-3 text-xs text-muted">
              Démonstration : aucun e-mail n’est réellement envoyé.
            </p>
          </form>
        )}
      </div>
    </section>
  )
}

export function HomePage() {
  const featured = products.filter((p) => p.featured)
  const promoProducts = products.filter((p) => p.salePrice)
  const maxDiscount = Math.max(
    ...promoProducts.map((p) => discountPercent(p) ?? 0),
  )

  return (
    <>
      {/* Hero */}
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 pt-10 pb-14 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:pt-16 lg:pb-20">
        <div className="animate-fade-up order-2 lg:order-1">
          <p className="text-sm font-bold text-clay">
            Boutique de mode — Casablanca
          </p>
          <h1 className="mt-4 font-display text-[42px] leading-[1.05] font-medium tracking-tight text-balance sm:text-6xl lg:text-[64px]">
            L’allure de Casablanca, livrée chez vous.
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">
            Robes longues, abayas et essentiels premium, choisis avec soin
            dans notre boutique du Maârif. Commandez en toute simplicité sur
            WhatsApp, payez à la livraison.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={boutiqueHref()}
              className="inline-flex h-13 items-center gap-2 rounded-full bg-ink px-7 py-3.5 font-bold text-canvas transition-colors hover:bg-clay-dark"
            >
              Découvrir la boutique
              <ArrowRight className="h-5 w-5" aria-hidden />
            </a>
            <a
              href={boutiqueHref('Caftans')}
              className="inline-flex h-13 items-center rounded-full border border-ink px-7 py-3.5 font-bold transition-colors hover:bg-sand"
            >
              Voir nos caftans
            </a>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-ink/80">
            <li className="flex items-center gap-2">
              <Truck className="h-5 w-5 text-clay" aria-hidden /> Livraison 24–48 h à Casablanca
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-clay" aria-hidden /> Paiement à la livraison
            </li>
            <li className="flex items-center gap-2">
              <MessageCircle className="h-5 w-5 text-clay" aria-hidden /> Commande sur WhatsApp
            </li>
          </ul>
        </div>

        <div className="animate-fade-up order-1 lg:order-2">
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div
              className="absolute -inset-3 rounded-t-[999px] rounded-b-3xl border border-clay/40 lg:-inset-4"
              aria-hidden
            />
            <img
              src={heroImage}
              alt="Portant de vêtements en tissus clairs de la nouvelle collection CasaStyle"
              width={1200}
              height={1500}
              className="relative aspect-[4/5] w-full rounded-t-[999px] rounded-b-3xl object-cover object-[center_72%]"
            />
            <a
              href={boutiqueHref('Caftans')}
              className="absolute bottom-5 left-5 rounded-2xl bg-paper/95 px-4 py-3 shadow-lg backdrop-blur transition-transform hover:-translate-y-0.5"
            >
              <span className="block text-xs font-bold tracking-wide text-clay uppercase">
                Nouvelle collection
              </span>
              <span className="mt-0.5 block font-display text-base font-semibold">
                Robes longues &amp; abayas
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Collections */}
      <section aria-labelledby="collections-titre" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
        <SectionHeading
          title="Nos collections"
          text="Quatre univers, une même exigence : de belles pièces, au juste prix."
        />
        <h2 id="collections-titre" className="sr-only">
          Nos collections
        </h2>
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {COLLECTIONS.map((collection) => (
            <a
              key={collection.category}
              href={boutiqueHref(collection.category)}
              className="group"
            >
              <div className="overflow-hidden rounded-t-[999px] rounded-b-2xl bg-sand">
                <img
                  src={collection.image}
                  alt={`Collection ${collection.title}`}
                  loading="lazy"
                  width={640}
                  height={800}
                  className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-3 font-display text-xl font-semibold group-hover:text-clay-dark group-hover:underline">
                {collection.title}
              </h3>
              <p className="mt-1 text-sm text-muted">{collection.text}</p>
              <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold">
                Découvrir
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Best-sellers */}
      <section aria-label="Nos best-sellers" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
        <SectionHeading
          title="Nos best-sellers"
          text="Les pièces que nos clientes commandent encore et encore."
          href={boutiqueHref()}
          linkLabel="Tout voir"
        />
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
          {featured.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Promotion */}
      <section aria-label="Promotions en cours" className="bg-ink text-canvas">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:py-20">
          <div>
            <p className="font-display text-5xl font-medium">
              Jusqu’à -{maxDiscount} %
            </p>
            <h2 className="mt-4 font-display text-3xl font-medium sm:text-4xl">
              Les promos de la saison
            </h2>
            <p className="mt-3 max-w-md leading-relaxed text-canvas/70">
              Une sélection de robes, sacs et essentiels à prix réduit, dans la
              limite des stocks disponibles en boutique.
            </p>
            <a
              href={boutiqueHref(undefined, undefined, true)}
              className="mt-7 inline-flex h-13 items-center gap-2 rounded-full bg-canvas px-7 py-3.5 font-bold text-ink transition-colors hover:bg-sand"
            >
              Voir toutes les promos
              <ArrowRight className="h-5 w-5" aria-hidden />
            </a>
          </div>
          <ul className="grid gap-3">
            {promoProducts.slice(0, 3).map((product) => (
              <li key={product.id}>
                <a
                  href={productHref(product.id)}
                  className="flex items-center gap-4 rounded-2xl bg-canvas/10 p-3 transition-colors hover:bg-canvas/15"
                >
                  <img
                    src={product.images[0]}
                    alt=""
                    loading="lazy"
                    width={160}
                    height={200}
                    className="h-20 w-16 shrink-0 rounded-xl object-cover"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-display text-lg font-semibold">
                      {product.name}
                    </span>
                    <span className="mt-1 flex items-baseline gap-2">
                      <span className="font-extrabold">{formatMAD(effectivePrice(product))}</span>
                      <span className="text-sm text-canvas/60 line-through">
                        {formatMAD(product.price)}
                      </span>
                      <span className="rounded-full bg-clay px-2 py-0.5 text-xs font-bold text-white">
                        -{discountPercent(product)} %
                      </span>
                    </span>
                  </span>
                  <ArrowRight className="h-5 w-5 shrink-0" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* La boutique */}
      <section aria-labelledby="boutique-titre" className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
        <img
          src={storeImage}
          alt="Intérieur de la boutique CasaStyle au Maârif, Casablanca"
          loading="lazy"
          width={1200}
          height={900}
          className="aspect-[4/3] w-full rounded-3xl object-cover"
        />
        <div>
          <h2 id="boutique-titre" className="font-display text-3xl font-medium tracking-tight sm:text-4xl">
            Une boutique de quartier, une exigence de qualité
          </h2>
          <p className="mt-4 leading-relaxed text-muted">
            Depuis notre adresse du Maârif, nous habillons Casablanca avec des
            pièces choisies une à une : robes longues et abayas aux finitions
            soignées, coupes impeccables, matières qui durent. Sans intermédiaire,
            sans compromis.
          </p>
          <ul className="mt-7 space-y-4">
            {[
              {
                icon: Truck,
                title: 'Livraison partout au Maroc',
                text: '24–48 h à Casablanca, 2–4 jours dans le reste du Royaume.',
              },
              {
                icon: ShieldCheck,
                title: 'Paiement à la livraison',
                text: 'Vous payez en espèces ou par virement, uniquement lorsque votre commande arrive.',
              },
              {
                icon: RefreshCcw,
                title: 'Échange sous 7 jours',
                text: 'Une taille ne convient pas ? Échangez-la simplement sur WhatsApp.',
              },
            ].map((item) => (
              <li key={item.title} className="flex gap-4">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sand">
                  <item.icon className="h-6 w-6 text-clay-dark" aria-hidden />
                </span>
                <span>
                  <span className="block font-bold">{item.title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted">{item.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Newsletter />
    </>
  )
}
