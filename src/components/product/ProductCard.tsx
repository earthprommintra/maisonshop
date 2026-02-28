'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ShoppingBag, Heart, Star } from 'lucide-react'
import { Product } from '@/types'
import { formatPrice } from '@/data/products'
import { useCart } from '@/lib/cart-context'
import clsx from 'clsx'

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart()

  return (
    <div className="group relative card-hover">
      {/* Image */}
      <Link href={`/products/${product.id}`} className="block">
        <div className="relative aspect-[3/4] bg-bone overflow-hidden mb-4">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />

          {/* Badge */}
          {product.badge && (
            <div className="absolute top-3 left-3">
              <span className={clsx(
                product.badge === 'new' && 'badge-new',
                product.badge === 'sale' && 'badge-sale',
                product.badge === 'bestseller' && 'badge-bestseller',
              )}>
                {product.badge}
              </span>
            </div>
          )}

          {/* Quick actions overlay */}
          <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/10 transition-all duration-500" />
          <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
            <button
              onClick={(e) => {
                e.preventDefault()
                addItem(product)
              }}
              className="w-full bg-cream/95 backdrop-blur-sm text-charcoal py-3 text-xs tracking-widest uppercase font-light hover:bg-gold hover:text-white transition-all duration-300 flex items-center justify-center gap-2"
            >
              <ShoppingBag size={14} strokeWidth={1.5} />
              Quick Add
            </button>
          </div>

          {/* Wishlist */}
          <button className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-cream/90 p-2 hover:text-gold">
            <Heart size={14} strokeWidth={1.5} />
          </button>
        </div>
      </Link>

      {/* Info */}
      <div>
        <p className="text-[0.6rem] tracking-widest uppercase text-warm-gray mb-1">
          {product.category}
        </p>
        <Link href={`/products/${product.id}`}>
          <h3 className="font-display text-lg font-light hover:text-gold transition-colors duration-300 leading-tight">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center gap-1 mt-1 mb-2">
          <div className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={10}
                className={i < Math.floor(product.rating) ? 'fill-gold text-gold' : 'text-bone fill-bone'}
              />
            ))}
          </div>
          <span className="text-[0.6rem] text-warm-gray">({product.reviews})</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-sm font-light">{formatPrice(product.price)}</span>
          {product.originalPrice && (
            <span className="text-xs text-warm-gray line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
