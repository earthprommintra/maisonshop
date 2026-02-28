'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react'
import { useCart } from '@/lib/cart-context'
import { formatPrice } from '@/data/products'

export default function CartPage() {
  const { state, removeItem, updateQty } = useCart()
  const shipping = state.total >= 5000 ? 0 : 350

  return (
    <div className="pt-[100px] pb-24 px-6 md:px-16 min-h-screen">
      <div className="py-12">
        <p className="section-tag mb-2">Review your order</p>
        <h1 className="section-title">Shopping <em>Bag</em></h1>
        <div className="divider" />
      </div>

      {state.items.length === 0 ? (
        <div className="text-center py-24">
          <ShoppingBag size={60} strokeWidth={1} className="mx-auto text-bone mb-6" />
          <h2 className="font-display text-3xl font-light mb-3">Your bag is empty</h2>
          <p className="text-warm-gray text-sm mb-8">Explore our collection to find pieces you love</p>
          <Link href="/products" className="btn-primary">Shop Now</Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Items */}
          <div className="lg:col-span-2 space-y-6">
            {state.items.map((item) => (
              <div key={item.product.id} className="flex gap-6 pb-6 border-b border-bone">
                <Link href={`/products/${item.product.id}`} className="relative w-28 h-36 flex-shrink-0 bg-bone overflow-hidden">
                  <Image src={item.product.image} alt={item.product.name} fill className="object-cover" />
                </Link>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-[0.6rem] tracking-widest uppercase text-warm-gray mb-1">{item.product.category}</p>
                      <Link href={`/products/${item.product.id}`}>
                        <h3 className="font-display text-xl font-light hover:text-gold transition-colors">{item.product.name}</h3>
                      </Link>
                      {item.size && <p className="text-xs text-warm-gray mt-1">Size: {item.size}</p>}
                      {item.color && <p className="text-xs text-warm-gray">Colour: {item.color}</p>}
                    </div>
                    <button onClick={() => removeItem(item.product.id)} className="text-warm-gray hover:text-red-400 transition-colors ml-4">
                      <Trash2 size={16} strokeWidth={1.5} />
                    </button>
                  </div>
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center border border-bone">
                      <button onClick={() => updateQty(item.product.id, item.quantity - 1)} className="w-9 h-9 flex items-center justify-center hover:text-gold transition-colors text-sm">
                        <Minus size={12} />
                      </button>
                      <span className="w-8 text-center text-sm">{item.quantity}</span>
                      <button onClick={() => updateQty(item.product.id, item.quantity + 1)} className="w-9 h-9 flex items-center justify-center hover:text-gold transition-colors text-sm">
                        <Plus size={12} />
                      </button>
                    </div>
                    <div className="text-right">
                      <p className="font-display text-xl font-light">{formatPrice(item.product.price * item.quantity)}</p>
                      {item.quantity > 1 && (
                        <p className="text-xs text-warm-gray">{formatPrice(item.product.price)} each</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order summary */}
          <div className="lg:col-span-1">
            <div className="bg-bone p-8 sticky top-24">
              <h2 className="text-xs tracking-widest uppercase mb-6">Order Summary</h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm font-light">
                  <span className="text-warm-gray">Subtotal ({state.count} items)</span>
                  <span>{formatPrice(state.total)}</span>
                </div>
                <div className="flex justify-between text-sm font-light">
                  <span className="text-warm-gray">Shipping</span>
                  <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
                </div>
                {shipping > 0 && (
                  <p className="text-xs text-warm-gray">
                    Add {formatPrice(5000 - state.total)} more for free shipping
                  </p>
                )}
              </div>

              <div className="border-t border-bone pt-4 mb-6 flex justify-between">
                <span className="font-display text-lg">Total</span>
                <span className="font-display text-2xl font-light">{formatPrice(state.total + shipping)}</span>
              </div>

              {/* Promo code */}
              <div className="flex mb-6">
                <input type="text" placeholder="Promo code" className="input-base flex-1 text-xs" />
                <button className="bg-charcoal text-cream px-4 text-xs tracking-widest uppercase hover:bg-gold transition-colors">
                  Apply
                </button>
              </div>

              <Link href="/checkout" className="btn-primary w-full text-center flex items-center justify-center gap-2">
                Checkout <ArrowRight size={14} />
              </Link>
              <Link href="/products" className="btn-ghost w-full text-center mt-3">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
