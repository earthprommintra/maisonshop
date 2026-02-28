'use client'

import { useState, useMemo } from 'react'
import { SlidersHorizontal, Grid, Grid2X2 } from 'lucide-react'
import { products, categories } from '@/data/products'
import ProductCard from '@/components/product/ProductCard'
import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'

function ProductsContent() {
  const searchParams = useSearchParams()
  const categoryParam = searchParams.get('category') || 'all'
  const badgeParam = searchParams.get('badge')

  const [activeCategory, setActiveCategory] = useState(categoryParam)
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc' | 'rating'>('default')
  const [cols, setCols] = useState<2 | 4>(4)

  const filtered = useMemo(() => {
    let list = activeCategory === 'all' ? products : products.filter((p) => p.category === activeCategory)
    if (badgeParam) list = list.filter((p) => p.badge === badgeParam)

    if (sortBy === 'price-asc') list = [...list].sort((a, b) => a.price - b.price)
    else if (sortBy === 'price-desc') list = [...list].sort((a, b) => b.price - a.price)
    else if (sortBy === 'rating') list = [...list].sort((a, b) => b.rating - a.rating)

    return list
  }, [activeCategory, badgeParam, sortBy])

  return (
    <div className="pt-[100px] min-h-screen px-6 md:px-16 pb-24">
      {/* Page header */}
      <div className="text-center py-16">
        <p className="section-tag mb-3"></p>
        <h1 className="section-title">
          {activeCategory === 'all' ? 'สินค้าทั้งหมด' : categories.find(c => c.id === activeCategory)?.label}
        </h1>
        <div className="divider mx-auto mt-4" />
      </div>

      {/* Filters bar */}
      <div className="flex flex-col md:flex-row gap-4 md:gap-0 justify-between items-start md:items-center mb-10 border-y border-bone py-4">
        {/* Category tabs */}
        <div className="flex flex-wrap gap-1">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`text-[0.6rem] tracking-widest uppercase px-4 py-2 transition-all duration-300 font-light ${
                activeCategory === cat.id
                  ? 'bg-charcoal text-cream'
                  : 'text-warm-gray hover:text-charcoal'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Sort & view */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={14} className="text-warm-gray" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="text-xs uppercase tracking-widest font-light bg-transparent border-none focus:outline-none text-charcoal cursor-pointer"
            >
              <option value="default">จัดเรียง: ค่าเริ่มต้น</option>
              <option value="price-asc">ราคา: ตั้งแต่ต่ำถึงสูง</option>
              <option value="price-desc">ราคา: ตั้งสูงสุดถึงต่ำ</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
          <div className="flex gap-1 border border-bone">
            <button
              onClick={() => setCols(4)}
              className={`p-2 transition-colors ${cols === 4 ? 'bg-charcoal text-cream' : 'hover:text-gold'}`}
            >
              <Grid size={14} />
            </button>
            <button
              onClick={() => setCols(2)}
              className={`p-2 transition-colors ${cols === 2 ? 'bg-charcoal text-cream' : 'hover:text-gold'}`}
            >
              <Grid2X2 size={14} />
            </button>
          </div>
          <span className="text-xs text-warm-gray font-light">{filtered.length} items</span>
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-24">
          <p className="font-display text-3xl font-light text-warm-gray">No products found</p>
        </div>
      ) : (
        <div className={`grid gap-6 md:gap-8 ${cols === 4 ? 'grid-cols-2 md:grid-cols-4' : 'grid-cols-2'}`}>
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  )
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="pt-32 text-center font-display text-2xl font-light">Loading...</div>}>
      <ProductsContent />
    </Suspense>
  )
}
