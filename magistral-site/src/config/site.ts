const whatsappNumber = (import.meta.env.VITE_WHATSAPP_NUMBER || '').replace(/\D/g, '')
const formattedPhone = whatsappNumber.startsWith('237') && whatsappNumber.length === 12
  ? `+237 ${whatsappNumber.slice(3, 6)} ${whatsappNumber.slice(6, 8)} ${whatsappNumber.slice(8, 10)} ${whatsappNumber.slice(10)}`
  : whatsappNumber

export const siteConfig = {
  name: 'MAGISTRAL',
  commercialName: 'MAGISTRAL – Technologies & Smart Solutions',
  slogan: "L'élégance de la performance.",
  address: 'Yaoundé, Cameroun',
  phone: whatsappNumber,
  phoneDisplay: formattedPhone,
  email: import.meta.env.VITE_CONTACT_EMAIL || '',
  facebook: import.meta.env.VITE_FACEBOOK_URL || '',
  instagram: import.meta.env.VITE_INSTAGRAM_URL || '',
  linkedin: import.meta.env.VITE_LINKEDIN_URL || '',
  tiktok: import.meta.env.VITE_TIKTOK_URL || '',
  whatsappNumberConfigured: Boolean(whatsappNumber),
}

export function whatsappUrl(message: string) {
  const number = siteConfig.phone
  return number
    ? `https://wa.me/${number}?text=${encodeURIComponent(message)}`
    : `https://wa.me/?text=${encodeURIComponent(message)}`
}
