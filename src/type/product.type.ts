export type Product = {
  id: string
  code: string
  name: string
  technology: string
  category: string
  brand: string
  price: number
  subtitle: string
}

export type ProductFields = Pick<Product, 'name' | 'category' | 'brand' | 'price'>
