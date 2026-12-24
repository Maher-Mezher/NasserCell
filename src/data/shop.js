// Shop details used across the whole site. Edit them here only.
export const shop = {
  whatsapp: '96170837827', // international format, digits only
  phones: [
    { label: '70 837 827', tel: '+96170837827' },
    { label: '05 603 021', tel: '+9615603021' },
  ],
  // Services whose WhatsApp messages go to another number.
  serviceWhatsapp: { repairs: '96176603021' },
  directionsLink: 'https://www.google.com/maps/dir/?api=1&destination=33.7446226,35.4550874',
  location: [35.4550874, 33.7446226], // Longitude first, then latitude.
  // Google's map, shown only if the main map can't load.
  mapEmbed: 'https://www.google.com/maps?q=33.7446226,35.4550874&z=17&output=embed',
  channel: 'https://whatsapp.com/channel/0029Vb60gAz3wtbG2XlkS42M',
  social: [
    { name: 'Instagram', url: 'https://www.instagram.com/nasser.cell/' },
    { name: 'Facebook', url: 'https://www.facebook.com/NasserCellleb/' },
    { name: 'TikTok', url: 'https://www.tiktok.com/@nasser.cell' },
  ],
}

export function whatsappLink(message, number = shop.whatsapp) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}
