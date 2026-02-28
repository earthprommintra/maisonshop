'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ShoppingBag, Heart, Star, ChevronLeft, Minus, Plus, Check } from 'lucide-react'
import { getProductById, formatPrice, products } from '@/data/products'
import { useCart } from '@/lib/cart-context'
import ProductCard from '@/components/product/ProductCard'

interface Props {
  params: { id: string }
}

export default function ProductDetailPage({ params }: Props) {
  const product = getProductById(params.id)
  if (!product) notFound()

  const { addItem } = useCart()
  const [selectedSize, setSelectedSize] = useState<string>('')
  const [selectedColor, setSelectedColor] = useState<string>('')
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4)

  const handleAddToCart = () => {
    addItem(product, qty, selectedSize, selectedColor)
    setAdded(true)
    setTimeout(() => setAdded(false), 2500)
  }

  return (
    <div className="pt-[100px] pb-24 px-6 md:px-16">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 py-6 text-xs text-warm-gray font-light">
        <Link href="/" className="hover:text-gold transition-colors">Home</Link>
        <span>/</span>
        <Link href="/products" className="hover:text-gold transition-colors">Products</Link>
        <span>/</span>
        <span className="text-charcoal">{product.name}</span>
      </div>

      {/* Product layout */}
      <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
        {/* Images */}
        <div className="space-y-3">
          <div className="relative aspect-[3/4] bg-bone overflow-hidden">
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            {product.badge && (
              <div className="absolute top-4 left-4">
                <span className={
                  product.badge === 'new' ? 'badge-new' :
                  product.badge === 'sale' ? 'badge-sale' : 'badge-bestseller'
                }>{product.badge}</span>
              </div>
            )}
          </div>
          {product.images.length > 1 && (
            <div className="grid grid-cols-3 gap-3">
              {product.images.map((img, i) => (
                <div key={i} className="relative aspect-square bg-bone overflow-hidden cursor-pointer">
                  <Image src={img} alt="" fill className="object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col">
          <p className="section-tag mb-2">{product.category}</p>
          <h1 className="font-display text-4xl md:text-5xl font-light leading-tight mb-4">
            {product.name}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-6">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={14} className={i < Math.floor(product.rating) ? 'fill-gold text-gold' : 'text-bone fill-bone'} />
              ))}
            </div>
            <span className="text-xs text-warm-gray">{product.rating} ({product.reviews} reviews)</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-3 mb-8 pb-8 border-b border-bone">
            <span className="font-display text-3xl font-light">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="text-lg text-warm-gray line-through">{formatPrice(product.originalPrice)}</span>
            )}
            {product.originalPrice && (
              <span className="badge-sale">
                Save {Math.round((1 - product.price / product.originalPrice) * 100)}%
              </span>
            )}
          </div>

          {/* Colors */}
          {product.colors && (
            <div className="mb-6">
              <p className="text-xs tracking-widest uppercase text-warm-gray mb-3">
                Colour: <span className="text-charcoal">{selectedColor || 'Select'}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 text-xs tracking-wide border transition-all duration-200 ${
                      selectedColor === color
                        ? 'border-charcoal bg-charcoal text-cream'
                        : 'border-bone hover:border-warm-gray'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Sizes */}
          {product.sizes && (
            <div className="mb-8">
              <p className="text-xs tracking-widest uppercase text-warm-gray mb-3">
                Size: <span className="text-charcoal">{selectedSize || 'Select'}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 text-xs tracking-wide border transition-all duration-200 ${
                      selectedSize === size
                        ? 'border-charcoal bg-charcoal text-cream'
                        : 'border-bone hover:border-warm-gray'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Qty + Add to cart */}
          <div className="flex gap-3 mb-4">
            <div className="flex items-center border border-bone">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-12 h-12 flex items-center justify-center hover:text-gold transition-colors">
                <Minus size={14} />
              </button>
              <span className="w-10 text-center text-sm">{qty}</span>
              <button onClick={() => setQty(Math.min(product.stock, qty + 1))} className="w-12 h-12 flex items-center justify-center hover:text-gold transition-colors">
                <Plus size={14} />
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              className={`flex-1 flex items-center justify-center gap-2 py-3 text-xs tracking-widest uppercase transition-all duration-500 ${
                added ? 'bg-green-600 text-white' : 'bg-charcoal text-cream hover:bg-gold'
              }`}
            >
              {added ? (
                <><Check size={14} /> Added to Bag</>
              ) : (
                <><ShoppingBag size={14} /> Add to Bag</>
              )}
            </button>

            <button className="w-12 h-12 border border-bone flex items-center justify-center hover:border-gold hover:text-gold transition-all">
              <Heart size={16} strokeWidth={1.5} />
            </button>
          </div>

          <p className="text-xs text-warm-gray mb-8">
            {product.stock <= 5 ? (
              <span className="text-accent">Only {product.stock} left in stock</span>
            ) : (
              `${product.stock} in stock`
            )}
          </p>

          {/* Description */}
          <div className="border-t border-bone pt-8">
            <h3 className="text-xs tracking-widest uppercase mb-4">Description</h3>
            <p className="text-sm font-light text-warm-gray leading-relaxed">{product.description}</p>
          </div>

          {/* Policies */}
          <div className="mt-8 space-y-3 border-t border-bone pt-8">
            {[
              'Free shipping on orders over ฿5,000',
              'Free returns within 30 days',
              'Ethically made with sustainable materials',
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <Check size={12} className="text-gold flex-shrink-0" />
                <p className="text-xs font-light text-warm-gray">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <section className="mt-24">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="section-tag mb-2">You may also like</p>
              <h2 className="font-display text-3xl font-light">
                Complete the <em>look</em>
              </h2>
            </div>
            <Link href="/products" className="btn-ghost hidden md:flex items-center gap-2">
              View All <ChevronLeft size={14} className="rotate-180" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
