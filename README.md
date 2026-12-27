# CasaStyle — Démonstration e-commerce

Boutique de mode casablancaise **100 % frontend** : catalogue de 16 produits
fictifs, recherche et filtres, fiches produits et **commande directe par
WhatsApp** (message pré-rempli avec produit, taille, quantité et total).

Pensée pour être montrée à de vrais commerçants : tout ce qu’il faut
personnaliser pour un client réel tient en deux fichiers (voir plus bas).

## Démarrage rapide

Prérequis : Node.js 20+ et npm.

```bash
npm install
npm run dev
```

Puis ouvrir <http://localhost:5173/> (Vite affiche l’URL exacte si le port
5173 est occupé).

### Commandes

| Commande          | Rôle                                             |
| ----------------- | ------------------------------------------------ |
| `npm run dev`     | Serveur de développement                         |
| `npm run build`   | Build de production dans `dist/` (typecheck inclus) |
| `npm run preview` | Prévisualiser le build de production             |
| `npm test`        | Suite Vitest (logique + interactions UI)         |
| `npm run typecheck` | TypeScript strict, sans émission              |
| `npm run lint`    | oxlint                                           |

## Parcours utilisateur

- **Accueil** (`#/`) : hero, collections, best-sellers, promotions
  (pourcentages calculés depuis les prix réels), présentation de la boutique,
  newsletter (démonstration, aucun envoi réel).
- **Boutique** (`#/boutique`) : recherche insensible aux accents, filtre par
  catégorie (Femmes, Caftans, Hommes, Accessoires), tri par prix/nouveautés,
  case « promotions uniquement », état vide avec réinitialisation.
  Paramètres d’URL : `?categorie=Femmes&recherche=robe&promos=1`.
- **Fiche produit** (`#/produit/<id>`) : galerie photo, tailles, quantité
  (1–10), total recalculé, **validation de la taille avant commande**,
  produits associés.
- **WhatsApp** : chaque carte produit, chaque fiche et le bouton flottant
  ouvrent un lien `wa.me` dont le message contient nom du produit, référence,
  taille, quantité, prix unitaire et total — correctement encodé en URL.

## Personnaliser pour un vrai client

### 1. Numéro WhatsApp et informations boutique — `src/config/shop.ts`

C’est **le seul fichier à modifier** pour ces informations :

```ts
export const WHATSAPP_NUMBER = '212600000000' // ← numéro réel du client
```

Format international sans `+` ni espaces (ex. `212612345678`).
La valeur livrée (`212600000000`) est un **numéro fictif de démonstration** :
à remplacer avant tout usage réel. Au même endroit : nom, adresse, horaires,
e-mail et liens sociaux.

### 2. Produits et photos — `src/data/products.ts`

Chaque produit est un objet : `id`, `reference`, `name`, `description`,
`fabric`, `price`, `salePrice` (optionnel), `category`, `images[]`, `sizes[]`,
`badge`, `featured`. Remplacez photos et prix par ceux du client ; les
filtres, la fiche et WhatsApp suivent automatiquement.

Les photos actuelles proviennent d’**Unsplash** (`images.unsplash.com`,
licence libre) et ont été vérifiées une à une (HTTP 200).

## Structure

```
src/
  config/shop.ts        # numéro WhatsApp + infos boutique (point unique)
  data/products.ts      # catalogue fictif (16 produits)
  lib/
    whatsapp.ts         # génération du lien wa.me
    catalogue.ts        # filtres, recherche, tris, prix effectif
    format.ts           # formatage MAD
    router.ts           # routage hash (#/, #/boutique, #/produit/:id)
  components/           # Header, Footer, ProductCard, icônes sociales
  pages/                # HomePage, CataloguePage, ProductPage
```

Le routage en hash (`#/…`) fonctionne sur n’importe quel hébergeur statique,
sans configuration serveur ni réécriture d’URL.

## Stack

React 19 · TypeScript strict · Vite · Tailwind CSS 4 · Lucide · Vitest +
Testing Library · oxlint. Aucune dépendance backend, aucun service tiers.

## Déploiement

Frontend statique : déployer le dossier `dist/` généré par `npm run build`
sur n’importe quel hébergeur statique (Netlify, Vercel, un simple serveur
web…).

## Limites de la démo

- Aucun paiement en ligne : la commande se conclut sur WhatsApp, paiement à
  la livraison (annoncé dans l’interface).
- Newsletter factice (validation + confirmation uniquement).
- Numéro WhatsApp, produits, prix et réseaux sociaux sont fictifs.
- Pas d’authentification ni d’administration : le catalogue est un fichier
  local, volontairement simple à remplacer.
