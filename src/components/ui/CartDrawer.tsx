'use client'

import { X, ShoppingBag, Minus, Plus, Trash2 } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useCart } from '@/lib/cart-context'
import { formatPrice } from '@/data/products'

interface CartDrawerProps {
  open: boolean
  onClose: () => void
}

export default function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { state, removeItem, updateQty } = useCart()

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-charcoal/40 backdrop-blur-sm z-50 transition-opacity duration-500 ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Drawer */}
      <aside
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-cream z-50 flex flex-col
          transition-transform duration-500 ease-in-out
          ${open ? 'translate-x-0' : 'translate-x-full'}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-6 border-b border-bone">
          <div className="flex items-center gap-3">
            <ShoppingBag size={18} strokeWidth={1.5} />
            <h2 className="text-xs tracking-widest uppercase font-light">
              กระเป๋า
              {state.count > 0 && (
                <span className="ml-2 text-warm-gray">({state.count})</span>
              )}
            </h2>
          </div>
          <button onClick={onClose} className="hover:text-gold transition-colors">
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-8 py-6">
          {state.items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingBag size={40} strokeWidth={1} className="text-bone mb-4" />
              <p className="font-display text-2xl font-light mb-2"></p>
              <Link href="/products" onClick={onClose} className="btn-primary">
                ดูสินค้า
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {state.items.map((item) => (
                <div key={item.product.id} className="flex gap-4">
                  <div className="relative w-20 h-28 flex-shrink-0 bg-bone overflow-hidden">
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs tracking-widest uppercase text-warm-gray mb-1">
                      {item.product.category}
                    </p>
                    <h3 className="font-display text-lg font-light leading-tight mb-1">
                      {item.product.name}
                    </h3>
                    {item.size && (
                      <p className="text-xs text-warm-gray mb-2">Size: {item.size}</p>
                    )}
                    <p className="text-sm font-light">{formatPrice(item.product.price)}</p>

                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-3 border border-bone">
                        <button
                          onClick={() => updateQty(item.product.id, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center hover:text-gold transition-colors"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="text-xs w-4 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQty(item.product.id, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center hover:text-gold transition-colors"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.product.id)}
                        className="text-warm-gray hover:text-red-400 transition-colors"
                      >
                        <Trash2 size={14} strokeWidth={1.5} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {state.items.length > 0 && (
          <div className="px-8 py-6 border-t border-bone">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs tracking-widest uppercase text-warm-gray">Subtotal</span>
              <span className="font-display text-xl font-light">{formatPrice(state.total)}</span>
            </div>
            <p className="text-[0.65rem] text-warm-gray mb-6">
              ค่าจัดส่ง
            </p>
            <Link
              href="/checkout"
              onClick={onClose}
              className="btn-primary w-full text-center block"
            >
              ดำเนินการชำระเงิน
            </Link>
            <button
              onClick={onClose}
              className="btn-ghost w-full mt-2 text-center"
            >
              ดูต่อ
            </button>
          </div>
        )}
      </aside>
    </>
  )
}
