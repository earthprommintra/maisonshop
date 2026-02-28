export interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number
  category: string
  description: string
  image: string
  images: string[]
  rating: number
  reviews: number
  stock: number
  badge?: 'new' | 'sale' | 'bestseller'
  sizes?: string[]
  colors?: string[]
}

export interface CartItem {
  product: Product
  quantity: number
  size?: string
  color?: string
}

export interface CartState {
  items: CartItem[]
  total: number
  count: number
}
