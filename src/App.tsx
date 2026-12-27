import { useEffect, useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { WHATSAPP_NUMBER } from '@/config/shop'
import { getProductById } from '@/data/products'
import { CataloguePage } from '@/pages/CataloguePage'
import { HomePage } from '@/pages/HomePage'
import { ProductPage } from '@/pages/ProductPage'
import { parseHash, boutiqueHref, type Route } from '@/lib/router'

function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash))

  useEffect(() => {
    const onChange = () => {
      setRoute(parseHash(window.location.hash))
      window.scrollTo({ top: 0 })
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return route
}

function App() {
  const route = useRoute()

  useEffect(() => {
    if (route.name === 'product') {
      const product = getProductById(route.id)
      document.title = product
        ? `${product.name} — CasaStyle`
        : 'CasaStyle — Produit'
    } else {
      document.title =
        route.name === 'catalogue'
          ? 'CasaStyle — Boutique'
          : 'CasaStyle — Mode à Casablanca'
    }
  }, [route])

  return (
    <div className="flex min-h-dvh flex-col">
      <Header searchHref={(q) => boutiqueHref(undefined, q || undefined)} />
      <main className="flex-1">
        {route.name === 'home' && <HomePage />}
        {route.name === 'catalogue' && (
          <CataloguePage
            key={`${route.category}-${route.query}-${route.promoOnly}`}
            initialCategory={route.category}
            initialQuery={route.query}
            initialPromoOnly={route.promoOnly}
          />
        )}
        {route.name === 'product' && (
          <ProductPage key={route.id} id={route.id} />
        )}
      </main>
      <Footer />
      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Bonjour CasaStyle, je souhaite des informations sur un produit.')}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Commander ou poser une question sur WhatsApp"
        className="fixed right-4 bottom-4 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#1faa55] text-white shadow-xl transition-transform hover:scale-105 active:scale-95 sm:right-6 sm:bottom-6"
      >
        <MessageCircle className="h-7 w-7" aria-hidden />
      </a>
    </div>
  )
}

export default App
