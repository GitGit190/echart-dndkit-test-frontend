import photo1 from '../assets/mock-product-1.png'
import photo2 from '../assets/mock-product-2.png'
import photo3 from '../assets/mock-product-3.png'
import type { Product } from '../type/product.type'

export const sharedProductImages = [photo1, photo2, photo3]

export const sharedProductDetails = [
  'Standard glass',
  '3.8GHz 8-core 10th-generation Intel Core i7 processor, Turbo Boost up to 5.0GHz',
  '8GB 2666MHz DDR4 memory',
  'Radeon Pro 5500 XT with 8GB of GDDR6 memory',
  '512GB SSD storage',
  'Gigabit Ethernet',
  'Magic Mouse 2',
  'Magic Keyboard – US',
].join('\n')

const templates = [
  { name: 'Education Dashboard', technology: 'Angular', price: 149, category: 'Dashboard' },
  { name: 'React UI kit', technology: 'React JS', price: 129, category: 'UI Kit' },
  { name: 'Coworking Template', technology: 'Tailwind CSS', price: 49, category: 'Template' },
  { name: 'Glassmorphism Dashboard', technology: 'Tailwind CSS', price: 79, category: 'Dashboard' },
  { name: 'Education Dashboard', technology: 'Sketch', price: 39, category: 'Dashboard' },
  { name: 'Business Dashboard', technology: 'Figma', price: 249, category: 'Dashboard' },
  { name: 'Neumorphism UI', technology: 'Laravel', price: 149, category: 'UI Kit' },
  { name: 'Education Dashboard', technology: 'Tailwind CSS', price: 149, category: 'Dashboard' },
  { name: 'SaaS Landing', technology: 'Tailwind CSS', price: 79, category: 'Template' },
  { name: 'Medical Multipurpose', technology: 'Tailwind CSS', price: 79, category: 'Template' },
  { name: 'App Kit', technology: 'Bootstrap', price: 49, category: 'UI Kit' },
  { name: 'Full Stack Bundle', technology: 'Bootstrap', price: 69, category: 'Bundle' },
  { name: 'Social Networking Template', technology: 'Adobe XD', price: 59, category: 'Template' },
  { name: 'Restaurant Theme', technology: 'WordPress', price: 59, category: 'Theme' },
]

export const mockProducts: Product[] = Array.from({ length: 300 }, (_, index) => {
  const template = templates[index % templates.length]
  const edition = Math.floor(index / templates.length) + 1
  return {
    ...template,
    id: `product-${index + 1}`,
    code: `#${194856 + index * 137}`,
    name: edition === 1 ? template.name : `${template.name} ${edition}`,
    subtitle: 'Html templates',
    brand: 'Themesberg',
  }
})
