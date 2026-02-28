import Link from 'next/link'
import { Instagram, Twitter, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream/80">
      {/* Newsletter */}
      <div className="border-b border-white/10 py-16 px-6 md:px-16 text-center">
        <p className="section-tag text-gold mb-3">Stay in the loop</p>
        <h3 className="font-display text-3xl font-light text-cream mb-2">
          Join the <em>inner circle</em>
        </h3>
        <p className="text-xs font-light tracking-wide text-cream/50 mb-8 max-w-sm mx-auto">
          New arrivals, exclusive offers, and styling notes — delivered with intention.
        </p>
        <div className="flex max-w-md mx-auto">
          <input
            type="email"
            placeholder="your@email.com"
            className="flex-1 bg-white/10 border border-white/20 px-4 py-3 text-sm font-light text-cream placeholder:text-cream/30 focus:outline-none focus:border-gold transition-colors"
          />
          <button className="bg-gold text-white px-6 py-3 text-xs tracking-widest uppercase font-light hover:bg-gold/80 transition-colors whitespace-nowrap">
            Subscribe
          </button>
        </div>
      </div>

      {/* Links grid */}
      <div className="py-16 px-6 md:px-16 grid grid-cols-2 md:grid-cols-4 gap-10">
        <div>
          <p className="font-display text-xl tracking-[0.4em] text-cream mb-6">MAISON</p>
          <p className="text-xs font-light leading-relaxed text-cream/50 max-w-[180px]">
            Timeless pieces crafted with intention for a life well lived.
          </p>
          <div className="flex gap-4 mt-6">
            <a href="#" className="text-cream/50 hover:text-gold transition-colors">
              <Instagram size={16} strokeWidth={1.5} />
            </a>
            <a href="#" className="text-cream/50 hover:text-gold transition-colors">
              <Twitter size={16} strokeWidth={1.5} />
            </a>
            <a href="#" className="text-cream/50 hover:text-gold transition-colors">
              <Mail size={16} strokeWidth={1.5} />
            </a>
          </div>
        </div>

        {[
          {
            title: 'Shop',
            links: [
              { label: 'New Arrivals', href: '/products?badge=new' },
              { label: 'Outerwear', href: '/products?category=outerwear' },
              { label: 'Dresses', href: '/products?category=dresses' },
              { label: 'Bags', href: '/products?category=bags' },
              { label: 'Sale', href: '/products?badge=sale' },
            ],
          },
          {
            title: 'Info',
            links: [
              { label: 'Our Story', href: '#' },
              { label: 'Sustainability', href: '#' },
              { label: 'Craftsmanship', href: '#' },
              { label: 'Press', href: '#' },
            ],
          },
          {
            title: 'Help',
            links: [
              { label: 'Shipping & Returns', href: '#' },
              { label: 'Size Guide', href: '#' },
              { label: 'Care Instructions', href: '#' },
              { label: 'Contact Us', href: '#' },
              { label: 'FAQ', href: '#' },
            ],
          },
        ].map((col) => (
          <div key={col.title}>
            <p className="text-[0.6rem] tracking-widest uppercase text-gold mb-5">{col.title}</p>
            <ul className="space-y-3">
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-xs font-light text-cream/50 hover:text-cream transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 py-6 px-6 md:px-16 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-[0.6rem] tracking-wide text-cream/30 uppercase">
          © 2024 Maison. All rights reserved.
        </p>
        <div className="flex gap-6">
          {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((label) => (
            <a
              key={label}
              href="#"
              className="text-[0.6rem] tracking-wide text-cream/30 hover:text-cream/60 uppercase transition-colors"
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
