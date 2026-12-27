/**
 * Catalogue fictif de démonstration.
 *
 * Images : photographies Unsplash (images.unsplash.com), libres d'usage,
 * vérifiées une à une et assorties au produit décrit.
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

const img = (id: string, w = 900, extra = '') =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${extra}&q=80`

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
    name: 'Robe fleurie portefeuille Riad',
    description:
      'Robe portefeuille à imprimé floral, décolleté cache-cœur et jupe fluide nouée à la taille. Légère et lumineuse, du brunch aux soirées d’été.',
    fabric: 'Viscose fleurie, doublure partielle',
    price: 549,
    salePrice: 439,
    category: 'Femmes',
    images: [
      img('1496747611176-843222e1e57c', 900, '&h=1200&crop=top'),
      img('1515372039744-b8f02a3ae446'),
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    badge: 'Promo',
    featured: true,
  },
  {
    id: 'manteau-maarif',
    reference: 'CS-002',
    name: 'Manteau long camel Maârif',
    description:
      'Manteau long en drap de laine, épaules nettes et tombé impeccable. La pièce forte de l’hiver, portée sur tout.',
    fabric: 'Drap de laine mélangée, doublé',
    price: 899,
    category: 'Femmes',
    images: [
      img('1618244972963-dbee1a7edc95'),
      img('1485462537746-965f33f7f6a7'),
      img('1483985988355-763728e1935b'),
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    badge: 'Best-seller',
    featured: true,
  },
  {
    id: 'robe-soiree-anfa',
    reference: 'CS-003',
    name: 'Robe de soirée Anfa',
    description:
      'Robe longue de soirée au tombé majestueux, taille marquée et traîne fluide. Pour les nuits où l’on veut marquer les esprits.',
    fabric: 'Crêpe fluide, fermeture invisible',
    price: 1290,
    category: 'Caftans',
    images: [
      img('1595777457583-95e059d581b8'),
      img('1572804013309-59a88b7e92f1'),
      img('1502716119720-b23a93e5fe1b'),
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    badge: 'Best-seller',
    featured: true,
  },
  {
    id: 'ensemble-habous',
    reference: 'CS-004',
    name: 'Ensemble palazzo vert Habous',
    description:
      'Ensemble deux pièces : pantalon palazzo fluide et haut assorti aux lignes nettes. Allure couture, confort absolu.',
    fabric: 'Crêpe fluide, coupe ample',
    price: 749,
    category: 'Femmes',
    images: [
      img('1495385794356-15371f348c31'),
      img('1509631179647-0177331693ae'),
    ],
    sizes: ['S', 'M', 'L'],
    featured: true,
  },
  {
    id: 'abaya-casablanca',
    reference: 'CS-005',
    name: 'Abaya bordeaux Casablanca',
    description:
      'Abaya longue aux lignes épurées, manches longues et tombé noble, dans un bordeaux profond. Modeste, fluide et très chic.',
    fabric: 'Crêpe nid d’abeille, opaque',
    price: 690,
    category: 'Caftans',
    images: [
      img('1585487000160-6ebcfceb0d03'),
      img('1539008835657-9e8e9680c956'),
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    badge: 'Nouveauté',
  },
  {
    id: 'costume-ain-diab',
    reference: 'CS-006',
    name: 'Costume bleu marine Aïn Diab',
    description:
      'Costume en laine froide, veste structurée et pantalon ajusté. Porté avec chemise ou t-shirt, il signe une allure impeccable.',
    fabric: 'Laine froide, demi-doublure',
    price: 1390,
    category: 'Hommes',
    images: [
      img('1594938298603-c8148c4dae35'),
      img('1617137968427-85924c800a22'),
      img('1490114538077-0a7f8cb49891'),
    ],
    sizes: ['46', '48', '50', '52', '54'],
  },
  {
    id: 'veste-cuir',
    reference: 'CS-007',
    name: 'Veste en cuir Héritage',
    description:
      'Veste en cuir véritable aux finitions soignées, coupe ajustée et doublure chaude. Une pièce qui traverse les saisons.',
    fabric: 'Cuir véritable, doublure viscose',
    price: 1090,
    category: 'Hommes',
    images: [
      img('1520975954732-35dd22299614'),
      img('1487222477894-8943e31ef7b2'),
      img('1488161628813-04466f872be2'),
    ],
    sizes: ['M', 'L', 'XL', 'XXL'],
    badge: 'Nouveauté',
  },
  {
    id: 'sac-medina',
    reference: 'CS-008',
    name: 'Sac fleuri Médina',
    description:
      'Sac bandoulière à imprimé floral délicat, fermetures dorées et bandoulière réglable. Il se porte à l’épaule comme à la main.',
    fabric: 'Cuir grainé, doublure coton',
    price: 799,
    salePrice: 649,
    category: 'Accessoires',
    images: [
      img('1591561954557-26941169b49e'),
      img('1584917865442-de89df76afd3'),
      img('1566150905458-1bf1fc113f0d'),
    ],
    sizes: ['Unique'],
    badge: 'Promo',
    featured: true,
  },
  {
    id: 'montre-socco',
    reference: 'CS-009',
    name: 'Montre chronographe Socco Alto',
    description:
      'Chronographe en acier au cadran profond, étanchéité 10 ATM et bracelet métal brossé. Le détail qui termine une tenue.',
    fabric: 'Acier inoxydable, Ø 42 mm',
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
    name: 'Jean slim taille haute',
    description:
      'Jean slim taille haute en denim premium, stretch léger et coupe qui épouse la silhouette. Le basique qui va avec tout.',
    fabric: 'Denim premium, 98 % coton',
    price: 429,
    category: 'Femmes',
    images: [
      img('1475178626620-a4d074967452'),
      img('1541099649105-f69ad21f3246'),
      img('1495121605193-b116b5b9c5fe'),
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
      img('1521572163474-6864f9cf17ab'),
      img('1583743814966-8936f5b7be1a'),
      img('1576566588028-4147f3842f27'),
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    badge: 'Promo',
  },
  {
    id: 'baskets-avenue',
    reference: 'CS-012',
    name: 'Baskets pastel Avenue',
    description:
      'Baskets montantes aux tons pastel, semelle confort épaisse et finitions soignées. Le street-style chic, du matin au soir.',
    fabric: 'Cuir souple et mesh, semelle EVA',
    price: 549,
    category: 'Accessoires',
    images: [
      img('1595950653106-6c9ebd614d3a'),
      img('1525966222134-fcfa99b8ae77'),
      img('1560343090-f0409e92791a'),
    ],
    sizes: ['40', '41', '42', '43', '44', '45'],
  },
  {
    id: 'pull-maille',
    reference: 'CS-013',
    name: 'Pull en maille chevron',
    description:
      'Pull en maille douce aux motifs chevron, coupe droite et col rond. Le compagnon des journées fraîches, seul ou sous un manteau.',
    fabric: 'Maille mélangée, toucher doux',
    price: 329,
    category: 'Femmes',
    images: [
      img('1475180098004-ca77a66827be'),
      img('1434389677669-e08b4cac3105'),
      img('1581044777550-4cfa60707c03'),
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    badge: 'Nouveauté',
  },
  {
    id: 'bottines-cuir',
    reference: 'CS-014',
    name: 'Bottines en cuir Heritage',
    description:
      'Bottines en cuir pleine fleur, semelle cousue et finition patinée main. Robustes et élégantes, saison après saison.',
    fabric: 'Cuir pleine fleur, semelle cousue',
    price: 990,
    salePrice: 849,
    category: 'Hommes',
    images: [
      img('1608256246200-53e635b5b65f'),
      img('1490114538077-0a7f8cb49891'),
      img('1488161628813-04466f872be2'),
    ],
    sizes: ['41', '42', '43', '44', '45'],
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
      img('1492707892479-7bc8d5a4ee93'),
      img('1483985988355-763728e1935b'),
    ],
    sizes: ['Unique'],
  },
  {
    id: 'sac-dos-cuir',
    reference: 'CS-016',
    name: 'Sac à dos en cuir Avenue',
    description:
      'Sac à dos en cuir véritable, poche ordinateur rembourrée et fermetures métal. Pour la ville, le bureau et les week-ends.',
    fabric: 'Cuir et toile technique, poche 15 pouces',
    price: 649,
    category: 'Accessoires',
    images: [
      img('1622560480605-d83c853bc5c3'),
      img('1553062407-98eeb64c6a62'),
      img('1492707892479-7bc8d5a4ee93'),
    ],
    sizes: ['Unique'],
    badge: 'Nouveauté',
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
