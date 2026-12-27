import { SHOP_NAME, WHATSAPP_NUMBER } from '@/config/shop'
import { formatMAD } from './format'

export interface WhatsAppOrder {
  productName: string
  reference: string
  /** Prix unitaire effectif (prix barré/promo déjà appliqué), en MAD. */
  price: number
  size?: string
  quantity: number
}

/**
 * Construit un lien WhatsApp (wa.me) pré-rempli pour commander un produit.
 * Le message est généré dynamiquement et correctement encodé en URL.
 */
export function buildWhatsAppUrl(order: WhatsAppOrder): string {
  if (!order.productName.trim()) {
    throw new Error('Le nom du produit est requis pour la commande WhatsApp.')
  }
  if (!Number.isInteger(order.quantity) || order.quantity < 1) {
    throw new Error('La quantité doit être un entier supérieur ou égal à 1.')
  }
  if (!Number.isFinite(order.price) || order.price <= 0) {
    throw new Error('Le prix du produit doit être supérieur à 0.')
  }

  const total = order.price * order.quantity
  const lines = [
    `Bonjour ${SHOP_NAME},`,
    'Je souhaite commander :',
    `• ${order.productName}`,
    `Référence : ${order.reference}`,
    ...(order.size ? [`Taille : ${order.size}`] : []),
    `Quantité : ${order.quantity}`,
    `Prix : ${formatMAD(order.price)}`,
    `Total : ${formatMAD(total)}`,
    'Merci de me confirmer la disponibilité.',
  ]

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`
}
