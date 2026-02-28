import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Star } from 'lucide-react'
import { products } from '@/data/products'
import ProductCard from '@/components/product/ProductCard'

export default function HomePage() {
  const featured = products.filter((p) => p.badge === 'bestseller' || p.badge === 'new').slice(0, 4)
  const marqueeItems = ['New Arrivals', 'Free Shipping', 'Ethically Made', 'Luxury Quality', 'Returns Accepted', 'Gift Wrapping']

  return (
    <div className="pt-[80px]">
      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="/image/1.jpg"
            alt="Hero"
            fill
            priority
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/50 to-transparent" />
        </div>

        <div className="relative z-10 px-8 md:px-16 max-w-2xl">
          <h1 className="font-display text-5xl md:text-7xl font-light text-cream leading-[1.05] animate-fade-up animate-delay-100">
            สถาบัน<br />
            <em className="text-gold-light">ส่งเสริมศิลปหัตถกรรมไทย</em>
          </h1>
          <div className="mt-10 flex flex-wrap gap-4 animate-fade-up animate-delay-300">
            <Link href="/visit" className="btn-primary">
              เยี่ยมชมสถานที่
              <ArrowRight size={14} strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>
      <br />

    {/* ── HERO 2 ── */}
      <section className="relative min-h-screen flex items-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="/image/2.jpg"
            alt="Hero"
            fill
            priority
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/50 to-transparent" />
        </div>

        <div className="relative z-10 px-8 md:px-16 max-w-2xl">
          <h1 className="font-display text-5xl md:text-7xl font-light text-cream leading-[1.05] animate-fade-up animate-delay-100">
            ศูนย์ส่งเสริม<br />
            <em className="text-gold-light">และพัฒนาอาชีพ</em>
          </h1>
          <div className="mt-10 flex flex-wrap gap-4 animate-fade-up animate-delay-300">
            <Link href="/career-center" className="btn-primary">
              เยี่ยมชมสถานที่
              <ArrowRight size={14} strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>

      

      {/* ── FEATURED PRODUCTS ── */}
      <section className="py-16 px-6 md:px-16 bg-bone">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="section-title">
              สินค้า
            </h2>
          </div>
          <Link href="/products" className="btn-ghost hidden md:flex items-center gap-2">
            ดูทั้งหมด <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center mt-10 md:hidden">
          <Link href="/products" className="btn-outline">ดูสินค้าทั้งหมด</Link>
        </div>
      </section>

      
    </div>
  )
}
