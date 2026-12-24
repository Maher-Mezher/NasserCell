// To replace a picture: put your photo in public/images/products/
// and change the `image` path below. Portrait photos (4:5) fit best.
// To add a product: copy one line and change its values. Each `id` must be unique.
// Names of the categories are in src/i18n/en.js and src/i18n/ar.js.
const img = (file) => `/images/products/${file}`

export const categories = [
  { id: 'phones', image: img('iphone.webp') },
  { id: 'tablets', image: img('honor-tablets.webp') },
  { id: 'accessories', image: img('category-accessories.webp') },
  { id: 'gaming', image: img('category-gaming.webp') },
]

export const products = [
  { id: 'iphone', category: 'phones', name: { en: 'iPhone', ar: 'iPhone' }, image: img('iphone.webp') },
  { id: 'samsung-galaxy-s', category: 'phones', name: { en: 'Samsung Galaxy S series', ar: 'سلسلة Samsung Galaxy S' }, image: img('samsung-galaxy-s.webp') },
  { id: 'samsung-galaxy-a', category: 'phones', name: { en: 'Samsung Galaxy A series', ar: 'سلسلة Samsung Galaxy A' }, image: img('samsung-galaxy-a.webp') },
  { id: 'tecno', category: 'phones', name: { en: 'Tecno phones', ar: 'هواتف Tecno' }, image: img('tecno.webp') },
  { id: 'honor-phones', category: 'phones', name: { en: 'Honor phones', ar: 'هواتف Honor' }, image: img('honor-phones.webp') },

  { id: 'samsung-tablets', category: 'tablets', name: { en: 'Samsung tablets', ar: 'أجهزة Samsung اللوحية' }, image: img('samsung-tablets.webp') },
  { id: 'honor-tablets', category: 'tablets', name: { en: 'Honor tablets', ar: 'أجهزة Honor اللوحية' }, image: img('honor-tablets.webp') },
  { id: 'blackview-tablets', category: 'tablets', name: { en: 'Blackview tablets', ar: 'أجهزة Blackview اللوحية' }, image: img('blackview-tablets.webp') },
  { id: 'oscal-tablets', category: 'tablets', name: { en: 'Oscal tablets', ar: 'أجهزة Oscal اللوحية' }, image: img('oscal-tablets.webp') },

  { id: 'headphones', category: 'accessories', name: { en: 'Headphones', ar: 'سماعات رأس' }, image: img('headphones.webp') },
  { id: 'power-banks', category: 'accessories', name: { en: 'Power banks', ar: 'بطاريات محمولة' }, image: img('power-banks.webp') },
  { id: 'airpods', category: 'accessories', name: { en: 'AirPods', ar: 'سماعات AirPods' }, image: img('airpods.webp') },
  { id: 'cases', category: 'accessories', name: { en: 'Cases', ar: 'أغطية هواتف' }, image: img('cases.webp') },
  { id: 'cables', category: 'accessories', name: { en: 'Cables', ar: 'كابلات' }, image: img('cables.webp') },
  { id: 'full-charger', category: 'accessories', name: { en: 'Full chargers', ar: 'شواحن كاملة' }, image: img('full-charger.webp') },
  { id: 'earphones', category: 'accessories', name: { en: 'Earphones', ar: 'سماعات أذن' }, image: img('earphones.webp') },
  { id: 'aux', category: 'accessories', name: { en: 'AUX cables', ar: 'كابلات AUX' }, image: img('aux-cable.webp') },
  { id: 'adapters', category: 'accessories', name: { en: 'Adapters', ar: 'محولات' }, image: img('adapters.webp') },
  { id: 'diffuser', category: 'accessories', name: { en: 'Diffusers', ar: 'فواحات عطر' }, image: img('diffuser.webp') },
  { id: 'car-holder', category: 'accessories', name: { en: 'Car holders', ar: 'حوامل هاتف للسيارة' }, image: img('car-holder.webp') },
  { id: 'motorcycle-holder', category: 'accessories', name: { en: 'Motorcycle holders', ar: 'حوامل هاتف للدراجة النارية' }, image: img('motorcycle-holder.webp') },

  { id: 'headsets', category: 'gaming', name: { en: 'Headsets', ar: 'سماعات ألعاب' }, image: img('headsets.webp') },
  { id: 'keyboards', category: 'gaming', name: { en: 'Keyboards', ar: 'لوحات مفاتيح' }, image: img('keyboards.webp') },
  { id: 'mice', category: 'gaming', name: { en: 'Mouse', ar: 'فأرات' }, image: img('mice.webp') },
  { id: 'mouse-pads', category: 'gaming', name: { en: 'Mouse pads', ar: 'لبادات فأرة' }, image: img('mouse-pads.webp') },
  { id: 'speakers', category: 'gaming', name: { en: 'Speakers', ar: 'مكبرات صوت' }, image: img('speakers.webp') },
]
