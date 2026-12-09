/**
 * Single source of truth for the hotel's official WhatsApp Business number.
 * Format: country code + number, digits only (e.g. "919876543210").
 * Override via NEXT_PUBLIC_WHATSAPP_NUMBER env variable.
 */
export const HOTEL_WHATSAPP_NUMBER = (
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '918886222497'
).replace(/\D/g, '');

/** Public route of the photo gallery page. */
export const GALLERY_PATH = '/photos';

/**
 * Builds an official WhatsApp Click-to-Chat URL with an encoded message.
 */
export function buildWhatsAppUrl(message: string, number: string = HOTEL_WHATSAPP_NUMBER): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
