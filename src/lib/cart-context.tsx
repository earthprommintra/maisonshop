'use client'

import { createContext, useContext, useReducer, ReactNode } from 'react'
import { CartItem, CartState, Product } from '@/types'

type CartAction =
  | { type: 'ADD_ITEM'; product: Product; quantity?: number; size?: string; color?: string }
  | { type: 'REMOVE_ITEM'; productId: string }
  | { type: 'UPDATE_QTY'; productId: string; quantity: number }
  | { type: 'CLEAR_CART' }

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.items.find((i) => i.product.id === action.product.id)
      const qty = action.quantity ?? 1
      const items = existing
        ? state.items.map((i) =>
            i.product.id === action.product.id ? { ...i, quantity: i.quantity + qty } : i
          )
        : [...state.items, { product: action.product, quantity: qty, size: action.size, color: action.color }]
      return { ...state, items, ...calcTotals(items) }
    }
    case 'REMOVE_ITEM': {
      const items = state.items.filter((i) => i.product.id !== action.productId)
      return { ...state, items, ...calcTotals(items) }
    }
    case 'UPDATE_QTY': {
      const items =
        action.quantity <= 0
          ? state.items.filter((i) => i.product.id !== action.productId)
          : state.items.map((i) =>
              i.product.id === action.productId ? { ...i, quantity: action.quantity } : i
            )
      return { ...state, items, ...calcTotals(items) }
    }
    case 'CLEAR_CART':
      return { items: [], total: 0, count: 0 }
    default:
      return state
  }
}

function calcTotals(items: CartItem[]) {
  return {
    total: items.reduce((sum, i) => sum + i.product.price * i.quantity, 0),
    count: items.reduce((sum, i) => sum + i.quantity, 0),
  }
}

interface CartContextType {
  state: CartState
  addItem: (product: Product, quantity?: number, size?: string, color?: string) => void
  removeItem: (productId: string) => void
  updateQty: (productId: string, quantity: number) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextType | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [], total: 0, count: 0 })

  const addItem = (product: Product, quantity = 1, size?: string, color?: string) =>
    dispatch({ type: 'ADD_ITEM', product, quantity, size, color })

  const removeItem = (productId: string) =>
    dispatch({ type: 'REMOVE_ITEM', productId })

  const updateQty = (productId: string, quantity: number) =>
    dispatch({ type: 'UPDATE_QTY', productId, quantity })

  const clearCart = () => dispatch({ type: 'CLEAR_CART' })

  return (
    <CartContext.Provider value={{ state, addItem, removeItem, updateQty, clearCart }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be inside CartProvider')
  return ctx
}
