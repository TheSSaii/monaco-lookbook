import { brand, type Product, type Size } from '../data/lookbook'

/**
 * Construye una URL de WhatsApp con el mensaje correctamente codificado.
 * Acepta el número con o sin signos, espacios o prefijo internacional.
 */
export function buildWhatsAppUrl(phone: string, message: string): string {
  const digits = phone.replace(/\D/g, '')
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
}

/** Mensaje solicitado para cada prenda abierta desde la vista de pasarela. */
export function buildProductInquiryMessage(product: Product, size: Size): string {
  return `Hola MONACO, me interesa la prenda ${product.name} (${product.ref}) en talla ${size} que vi en su catálogo web. ¿Está disponible?`
}

export function buildProductInquiryUrl(product: Product, size: Size): string {
  return buildWhatsAppUrl(
    brand.whatsappNumber,
    buildProductInquiryMessage(product, size),
  )
}

export const whatsappMessages = {
  general:
    'Hola MONACO, vi su catálogo web y quiero asesoría para elegir mi próximo outfit. ¿Me ayudan?',
  showroom:
    'Hola MONACO, quiero agendar una visita al showroom. ¿Me comparten disponibilidad y horarios?',
  catalog:
    'Hola MONACO, quiero información sobre las prendas del catálogo 2026. ¿Me ayudan?',
} as const

export const whatsappUrls = {
  general: buildWhatsAppUrl(brand.whatsappNumber, whatsappMessages.general),
  showroom: buildWhatsAppUrl(brand.whatsappNumber, whatsappMessages.showroom),
  catalog: buildWhatsAppUrl(brand.whatsappNumber, whatsappMessages.catalog),
} as const
