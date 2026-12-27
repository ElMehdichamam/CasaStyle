import { Clock, Mail, MapPin, MessageCircle, Music2 } from 'lucide-react'
import { FacebookIcon, InstagramIcon } from './icons'
import { CATEGORIES } from '@/data/products'
import { boutiqueHref } from '@/lib/router'
import { SHOP_ADDRESS, SHOP_EMAIL, SHOP_HOURS, SOCIAL_LINKS, WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from '@/config/shop'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Bonjour CasaStyle, je souhaite des informations.')}`

  return (
    <footer id="pied-de-page" className="bg-ink text-canvas">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:py-16">
        <div>
          <p className="font-display text-3xl font-semibold">
            Casa<span className="text-clay">Style</span>
          </p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-canvas/70">
            Boutique de mode à Casablanca. Des pièces choisies avec soin,
            commandées simplement sur WhatsApp et livrées partout au Maroc.
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="CasaStyle sur Instagram"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-canvas/25 transition-colors hover:border-canvas hover:bg-canvas hover:text-ink"
            >
              <InstagramIcon className="h-5 w-5" />
            </a>
            <a
              href={SOCIAL_LINKS.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="CasaStyle sur Facebook"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-canvas/25 transition-colors hover:border-canvas hover:text-ink hover:bg-canvas"
            >
              <FacebookIcon className="h-5 w-5" />
            </a>
            <a
              href={SOCIAL_LINKS.tiktok}
              target="_blank"
              rel="noreferrer"
              aria-label="CasaStyle sur TikTok"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-canvas/25 transition-colors hover:border-canvas hover:bg-canvas hover:text-ink"
            >
              <Music2 className="h-5 w-5" />
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              aria-label="CasaStyle sur WhatsApp"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-canvas/25 transition-colors hover:border-canvas hover:bg-canvas hover:text-ink"
            >
              <MessageCircle className="h-5 w-5" />
            </a>
          </div>
        </div>

        <nav aria-label="Boutique">
          <h2 className="text-sm font-bold tracking-wide uppercase">Boutique</h2>
          <ul className="mt-5 space-y-3 text-sm text-canvas/75">
            <li>
              <a href={boutiqueHref()} className="hover:text-canvas hover:underline">
                Tous les produits
              </a>
            </li>
            {CATEGORIES.filter((c) => c !== 'Toutes').map((c) => (
              <li key={c}>
                <a href={boutiqueHref(c)} className="hover:text-canvas hover:underline">
                  {c}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-bold tracking-wide uppercase">Commander</h2>
          <ul className="mt-5 space-y-3 text-sm text-canvas/75">
            <li>Livraison 24–48 h à Casablanca, 2–4 jours partout au Maroc</li>
            <li>Paiement à la livraison en espèces ou par virement</li>
            <li>Échange sous 7 jours, produit non porté avec étiquette</li>
            <li>
              <a href={whatsappHref} target="_blank" rel="noreferrer" className="hover:text-canvas hover:underline">
                Suivre ma commande sur WhatsApp
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold tracking-wide uppercase">Nous trouver</h2>
          <ul className="mt-5 space-y-4 text-sm text-canvas/75">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
              <span>{SHOP_ADDRESS}</span>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
              <span>{SHOP_HOURS}</span>
            </li>
            <li className="flex gap-3">
              <MessageCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
              <a href={whatsappHref} target="_blank" rel="noreferrer" className="hover:text-canvas hover:underline">
                {WHATSAPP_DISPLAY}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
              <a href={`mailto:${SHOP_EMAIL}`} className="hover:text-canvas hover:underline">
                {SHOP_EMAIL}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-canvas/15">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-[13px] text-canvas/60 sm:px-6 md:flex-row">
          <p>© {CURRENT_YEAR} CasaStyle — Démonstration. Tous droits réservés.</p>
          <p>Prix en dirhams (MAD), TVA incluse.</p>
        </div>
      </div>
    </footer>
  )
}
