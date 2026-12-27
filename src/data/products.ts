/**
 * Catalogue fictif de démonstration.
 *
 * Images : photographies Unsplash (images.unsplash.com), libres d'usage.
 * Pour un vrai client : remplacez chaque `images` par les photos des produits
 * réels et ajustez nom, prix, tailles et références ci-dessous.
 */
export type Category = 'Femmes' | 'Caftans' | 'Hommes' | 'Accessoires'

export interface Product {
  id: string
  reference: string
  name: string
  description: string
  fabric: string
  price: number
  salePrice?: number
  category: Category
  images: string[]
  sizes: string[]
  badge?: 'Nouveauté' | 'Best-seller' | 'Promo'
  featured?: boolean
}

const img = (id: string, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

export const CATEGORIES: Array<'Toutes' | Category> = [
  'Toutes',
  'Femmes',
  'Caftans',
  'Hommes',
  'Accessoires',
]

export const products: Product[] = [
  {
    id: 'robe-riad',
    reference: 'CS-001',
    name: 'Robe longue fleurie Riad',
    description:
      'Robe longue fluide à imprimé floral délicat, taille cintrée et manches ballon. Une pièce lumineuse pour les journées comme les soirées.',
    fabric: 'Viscose légère, doublure partielle',
    price: 549,
    salePrice: 439,
    category: 'Femmes',
    images: [
      img('1515372039744-b8f02a3ae446'),
      img('1496747611176-843222e1e57c'),
      img('1509631179647-0177331693ae'),
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    badge: 'Promo',
    featured: true,
  },
  {
    id: 'ensemble-maarif',
    reference: 'CS-002',
    name: 'Ensemble tailleur crème Maârif',
    description:
      'Ensemble veste et pantalon droit aux lignes nettes, coupe impeccable et tombé parfait. Le classique intemporel de la garde-robe.',
    fabric: 'Crêpe fluide, coupe droite',
    price: 899,
    category: 'Femmes',
    images: [
      img('1529139574466-a303027c1d8b'),
      img('1485462537746-965f33f7f6a7'),
      img('1495385794356-15371f348c31'),
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    badge: 'Best-seller',
    featured: true,
  },
  {
    id: 'caftan-anfa',
    reference: 'CS-003',
    name: 'Caftan brodé sable Anfa',
    description:
      'Caftan brodé main aux motifs inspirés de l’artisanat marocain, col rond et ceinture assortie. Une pièce d’exception pour les grandes occasions.',
    fabric: 'Tencel brodé, finitions main',
    price: 1290,
    category: 'Caftans',
    images: [
      img('1595777457583-95e059d581b8'),
      img('1572804013309-59a88b7e92f1'),
      img('1539008835657-9e8e9680c956'),
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    badge: 'Best-seller',
    featured: true,
  },
  {
    id: 'robe-habous',
    reference: 'CS-004',
    name: 'Robe satin Habous',
    description:
      'Robe midi en satin au tombé soyeux, dos nu délicat et longueur raffinée. Élégante sans effort, du dîner aux célébrations.',
    fabric: 'Satin mat, fermeture invisible',
    price: 749,
    category: 'Femmes',
    images: [
      img('1539008835657-9e8e9680c956'),
      img('1509631179647-0177331693ae'),
      img('1496747611176-843222e1e57c'),
    ],
    sizes: ['S', 'M', 'L'],
    featured: true,
  },
  {
    id: 'abaya-casablanca',
    reference: 'CS-005',
    name: 'Abaya fluide Casablanca',
    description:
      'Abaya ample et fluide aux lignes épurées, manches larges et finitions nettes. Confortable et chic, au quotidien comme en soirée.',
    fabric: 'Crêpe nid d’abeille, opaque',
    price: 690,
    category: 'Caftans',
    images: [
      img('1585487000160-6ebcfceb0d03'),
      img('1524504388940-b1c1722653e1'),
      img('1531746020798-e6953c6e8e04'),
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    badge: 'Nouveauté',
  },
  {
    id: 'chemise-ain-diab',
    reference: 'CS-006',
    name: 'Chemise en lin Aïn Diab',
    description:
      'Chemise en lin respirant, coupe ajustée et col italien. La pièce fraîche et élégante des journées casablancaises.',
    fabric: '100 % lin européen',
    price: 349,
    category: 'Hommes',
    images: [
      img('1594938298603-c8148c4dae35'),
      img('1617137968427-85924c800a22'),
      img('1507003211169-0a1dd7228f2d'),
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    featured: true,
  },
  {
    id: 'djellaba-homme',
    reference: 'CS-007',
    name: 'Djellaba homme en coton',
    description:
      'Djellaba traditionnelle en coton mélangé, capuche pointue et broderies discrètes au col. Confort absolu, allure impeccable.',
    fabric: 'Coton mélangé, broderie main',
    price: 599,
    category: 'Hommes',
    images: [
      img('1488161628813-04466f872be2'),
      img('1490114538077-0a7f8cb49891'),
      img('1500648767791-00dcc994a43e'),
    ],
    sizes: ['M', 'L', 'XL', 'XXL'],
    badge: 'Nouveauté',
  },
  {
    id: 'sac-medina',
    reference: 'CS-008',
    name: 'Sac en cuir Médina',
    description:
      'Sac bandoulière en cuir grainé, fermetures dorées et bandoulière réglable. Il se porte à l’épaule comme à la main, du bureau au souk.',
    fabric: 'Cuir grainé, doublure coton',
    price: 799,
    salePrice: 649,
    category: 'Accessoires',
    images: [
      img('1591561954557-26941169b49e'),
      img('1584917865442-de89df76afd3'),
      img('1548036328-c9fa89d128fa'),
    ],
    sizes: ['Unique'],
    badge: 'Promo',
    featured: true,
  },
  {
    id: 'montre-socco',
    reference: 'CS-009',
    name: 'Montre dorée Socco Alto',
    description:
      'Montre au boîtier doré et bracelet cuir véritable, cadran épuré et étanchéité 3 ATM. Le détail qui termine une tenue.',
    fabric: 'Acier doré, bracelet cuir, Ø 36 mm',
    price: 1190,
    category: 'Accessoires',
    images: [
      img('1523170335258-f5ed11844a49'),
      img('1524805444758-089113d48a6d'),
      img('1547996160-81dfa63595aa'),
    ],
    sizes: ['Unique'],
  },
  {
    id: 'jean-droit',
    reference: 'CS-010',
    name: 'Jean droit taille haute',
    description:
      'Jean coupe droite, taille haute flatteuse et denim premium qui se porte avec tout. Notre best des basiques, saison après saison.',
    fabric: 'Denim premium, 98 % coton',
    price: 429,
    category: 'Femmes',
    images: [
      img('1594633312681-425c7b97ccd1'),
      img('1541099649105-f69ad21f3246'),
      img('1475178626620-a4d074967452'),
    ],
    sizes: ['36', '38', '40', '42', '44'],
    badge: 'Best-seller',
  },
  {
    id: 'tshirt-premium-homme',
    reference: 'CS-011',
    name: 'T-shirt premium homme',
    description:
      'T-shirt en coton pima, col rond renforcé et coupe droite impeccable. L’indispensable, dans sa plus belle version.',
    fabric: 'Coton pima 100 %, 220 g/m²',
    price: 199,
    salePrice: 159,
    category: 'Hommes',
    images: [
      img('1583743814966-8936f5b7be1a'),
      img('1576566588028-4147f3842f27'),
      img('1521572163474-6864f9cf17ab'),
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    badge: 'Promo',
  },
  {
    id: 'escarpins-nude',
    reference: 'CS-012',
    name: 'Escarpins nude',
    description:
      'Escarpins à talon fin et bout pointu, semelle confort rembourrée. Ils allongent la silhouette et vont avec tout.',
    fabric: 'Cuir souple, talon 8 cm',
    price: 549,
    category: 'Accessoires',
    images: [
      img('1543163521-1bf539c55dd2'),
      img('1595950653106-6c9ebd614d3a'),
      img('1525966222134-fcfa99b8ae77'),
    ],
    sizes: ['37', '38', '39', '40', '41'],
  },
  {
    id: 'robe-maria',
    reference: 'CS-013',
    name: 'Robe midi plissée',
    description:
      'Robe midi plissée aux reflets délicats, manche courte et ceinture fine amovible. Légère, elle danse avec vous.',
    fabric: 'Mousseline plissée',
    price: 499,
    category: 'Femmes',
    images: [
      img('1496747611176-843222e1e57c'),
      img('1502716119720-b23a93e5fe1b'),
      img('1515886657613-9f3515b0c78f'),
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    badge: 'Nouveauté',
  },
  {
    id: 'blazer-homme',
    reference: 'CS-014',
    name: 'Blazer structuré marine',
    description:
      'Blazer en laine froide, revers cran aiguille et épaules structurées. Porté sur chemise ou t-shirt, il signe votre allure.',
    fabric: 'Laine froide, demi-doublure',
    price: 990,
    salePrice: 849,
    category: 'Hommes',
    images: [
      img('1594938298603-c8148c4dae35'),
      img('1520975954732-35dd22299614'),
      img('1490114538077-0a7f8cb49891'),
    ],
    sizes: ['46', '48', '50', '52', '54'],
    badge: 'Promo',
  },
  {
    id: 'lunettes-rivage',
    reference: 'CS-015',
    name: 'Lunettes de soleil Rivage',
    description:
      'Monture acétate aux lignes intemporelles, verres UV400 catégorie 3. Protection et style, de la Corniche aux terrasses.',
    fabric: 'Acétate italien, verres UV400',
    price: 349,
    category: 'Accessoires',
    images: [
      img('1511499767150-a48a237f0083'),
      img('1524504388940-b1c1722653e1'),
      img('1531746020798-e6953c6e8e04'),
    ],
    sizes: ['Unique'],
  },
  {
    id: 'takchita-soiree',
    reference: 'CS-016',
    name: 'Takchita de soirée',
    description:
      'Takchita deux pièces en soie sauvage brodée de fils dorés, cape assortie. Pour les soirées où l’on veut briller.',
    fabric: 'Soie sauvage, broderie dorée',
    price: 1890,
    category: 'Caftans',
    images: [
      img('1595777457583-95e059d581b8'),
      img('1539008835657-9e8e9680c956'),
      img('1572804013309-59a88b7e92f1'),
    ],
    sizes: ['S', 'M', 'L'],
    badge: 'Nouveauté',
    featured: true,
  },
]

export const getProductById = (id: string) =>
  products.find((p) => p.id === id)

export const getRelatedProducts = (product: Product, count = 4) =>
  products
    .filter((p) => p.id !== product.id)
    .sort((a, b) => {
      const aScore = a.category === product.category ? 0 : 1
      const bScore = b.category === product.category ? 0 : 1
      return aScore - bScore
    })
    .slice(0, count)
