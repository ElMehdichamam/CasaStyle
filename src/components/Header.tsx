import { useEffect, useState } from 'react'
import { Menu, MessageCircle, Search, Truck, X } from 'lucide-react'
import { CATEGORIES } from '@/data/products'
import { boutiqueHref } from '@/lib/router'
import { WHATSAPP_NUMBER } from '@/config/shop'
import { cn } from '@/lib/cn'

const ANNOUNCEMENTS = [
  'Livraison offerte dès 499 DH d’achat à Casablanca',
  'Paiement à la livraison, partout au Maroc',
  'Nouvelle collection — robes longues et abayas en boutique',
]

const NAV_LINKS = [
  { label: 'Accueil', href: '#/' },
  ...CATEGORIES.filter((c) => c !== 'Toutes').map((c) => ({
    label: c,
    href: boutiqueHref(c),
  })),
  { label: 'Boutique', href: boutiqueHref() },
]

interface HeaderProps {
  searchHref: (query: string) => string
}

export function Header({ searchHref }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [announcementIndex, setAnnouncementIndex] = useState(0)
  const [query, setQuery] = useState('')

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setInterval(
      () =>
        setAnnouncementIndex((i) => (i + 1) % ANNOUNCEMENTS.length),
      4000,
    )
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    const close = () => {
      setMenuOpen(false)
    }
    window.addEventListener('hashchange', close)
    return () => window.removeEventListener('hashchange', close)
  }, [])

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const href = searchHref(query.trim())
    window.location.hash = href.replace(/^#/, '')
    setMenuOpen(false)
    setSearchOpen(false)
  }

  const scrollToFooter = () => {
    setMenuOpen(false)
    document
      .getElementById('pied-de-page')
      ?.scrollIntoView?.({ behavior: 'smooth', block: 'start' })
  }

  return (
    <header className="sticky top-0 z-40">
      {/* Barre d’annonce */}
      <div className="bg-ink text-canvas">
        <div className="mx-auto flex min-h-9 max-w-7xl items-center justify-center gap-2 px-4 py-1.5 text-center text-xs leading-snug font-medium sm:px-6 sm:text-[13px]">
          <Truck className="h-3.5 w-3.5 shrink-0" aria-hidden />
          <p key={announcementIndex} className="animate-fade-in" role="status">
            {ANNOUNCEMENTS[announcementIndex]}
          </p>
        </div>
      </div>

      <div className="border-b border-line bg-canvas/95 backdrop-blur">
        <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:min-h-[72px] lg:gap-4">
          {/* Menu mobile */}
          <div className="flex items-center min-[375px]:flex-1 lg:hidden">
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-sand"
              aria-expanded={menuOpen}
              aria-controls="menu-mobile"
              aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Navigation bureau */}
          <nav
            aria-label="Navigation principale"
            className="hidden flex-1 items-center gap-4 lg:flex xl:gap-7"
          >
            {NAV_LINKS.slice(0, 4).map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="whitespace-nowrap py-2 text-sm font-semibold text-ink/80 transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Logo */}
          <a
            href="#/"
            className="flex min-h-11 shrink-0 flex-col items-center justify-center py-1 leading-none"
            aria-label="CasaStyle — accueil"
          >
            <span className="font-display text-[24px] font-semibold tracking-tight sm:text-3xl">
              Casa<span className="text-clay">Style</span>
            </span>
            <span className="mt-1 hidden text-[10px] font-semibold tracking-[0.22em] text-muted uppercase sm:block">
              Casablanca
            </span>
          </a>

          <div className="flex items-center justify-end gap-1 min-[375px]:flex-1 sm:gap-2">
            <nav
              aria-label="Navigation secondaire"
              className="mr-1 hidden items-center gap-4 lg:flex xl:mr-2 xl:gap-7"
            >
              {NAV_LINKS.slice(4).map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="whitespace-nowrap py-2 text-sm font-semibold text-ink/80 transition-colors hover:text-ink"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={scrollToFooter}
                className="whitespace-nowrap py-2 text-sm font-semibold text-ink/80 transition-colors hover:text-ink"
              >
                Contact
              </button>
            </nav>

            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-expanded={searchOpen}
              aria-controls="barre-recherche"
              aria-label="Rechercher un produit"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-sand"
            >
              <Search className="h-5 w-5" />
            </button>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Bonjour CasaStyle, je souhaite des informations sur un produit.')}`}
              target="_blank"
              rel="noreferrer"
              aria-label="Nous écrire sur WhatsApp"
              className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-ink px-3 py-2 text-sm font-semibold text-canvas transition-colors hover:bg-clay-dark sm:px-4"
            >
              <MessageCircle className="h-5 w-5 shrink-0" aria-hidden />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Recherche dépliante */}
        {searchOpen && (
          <form
            id="barre-recherche"
            onSubmit={submitSearch}
            role="search"
            className="animate-fade-in border-t border-line"
          >
            <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-3 sm:gap-3 sm:px-6">
              <Search className="h-5 w-5 shrink-0 text-muted" aria-hidden />
              <label htmlFor="recherche-header" className="sr-only">
                Rechercher un produit
              </label>
              <input
                id="recherche-header"
                type="search"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher une robe, un caftan, un sac…"
                className="min-h-11 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted"
              />
              <button
                type="submit"
                className="min-h-11 shrink-0 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-canvas hover:bg-clay-dark sm:px-5"
              >
                Rechercher
              </button>
            </div>
          </form>
        )}

        {/* Menu mobile */}
        <div
          id="menu-mobile"
          hidden={!menuOpen}
          className={cn(
            'max-h-[calc(100dvh-6.5rem)] overflow-y-auto border-t border-line lg:hidden',
            menuOpen && 'animate-fade-in',
          )}
        >
          <nav aria-label="Menu mobile" className="space-y-1 px-4 py-4 sm:px-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block rounded-xl px-3 py-3 font-display text-lg hover:bg-sand"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={scrollToFooter}
              className="block w-full rounded-xl px-3 py-3 text-left font-display text-lg hover:bg-sand"
            >
              Contact
            </button>
            <form onSubmit={submitSearch} role="search" className="flex gap-2 pt-2">
              <label htmlFor="recherche-mobile" className="sr-only">
                Rechercher un produit
              </label>
              <input
                id="recherche-mobile"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher…"
                className="min-h-12 min-w-0 flex-1 rounded-full border border-line bg-paper px-4 outline-none"
              />
              <button
                type="submit"
                className="min-h-12 shrink-0 rounded-full bg-ink px-5 py-2 text-sm font-semibold text-canvas"
              >
                OK
              </button>
            </form>
          </nav>
        </div>
      </div>
    </header>
  )
}
