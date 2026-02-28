'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ShoppingBag, Search, Menu, X, Heart } from 'lucide-react'
import { useCart } from '@/lib/cart-context'
import CartDrawer from '@/components/ui/CartDrawer'

export default function Navbar() {
  const { state } = useCart()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navLinks = [
    { href: '/', label: 'หน้าหลัก' },
    { href: '/visit', label: 'สถาบันส่งเสริมศิสปหัตถกรรม' },
    { href: '/career-center', label: 'ศูนย์ส่งเสริมและพัฒนาอาชีพ' },
    { href: '/products', label: 'สินค้า' }
  ]

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-cream/95 backdrop-blur-md border-b border-bone shadow-sm'
            : 'bg-cream/80 backdrop-blur-sm'
        }`}
      >
        {/* Announcement bar */}
        <div className="bg-charcoal text-cream text-center py-2">
          <p className="text-[0.6rem] tracking-[0.3em] uppercase font-light">
          </p>
        </div>

        <nav className="flex items-center justify-between px-6 md:px-16 py-4">
          {/* Left: Nav links (desktop) */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.slice(0, 4).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[0.65rem] tracking-widest uppercase text-charcoal hover:text-gold transition-colors duration-300 font-light"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-4 ml-auto">
            <button
              onClick={() => setCartOpen(true)}
              className="relative hover:text-gold transition-colors duration-300"
              aria-label="Open cart"
            >
              <ShoppingBag size={18} strokeWidth={1.5} />
              {state.count > 0 && (
                <span className="absolute -top-2 -right-2 w-4 h-4 bg-gold text-white text-[0.55rem] flex items-center justify-center rounded-full">
                  {state.count}
                </span>
              )}
            </button>
            {/* Mobile menu */}
            <button
              className="md:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-cream border-t border-bone px-6 py-6 flex flex-col gap-5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-xs tracking-widest uppercase text-charcoal hover:text-gold transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </header>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  )
}
