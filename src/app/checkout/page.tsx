'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Check, Lock } from 'lucide-react'
import { useCart } from '@/lib/cart-context'
import { formatPrice } from '@/data/products'

export default function CheckoutPage() {
  const { state, clearCart } = useCart()
  const [step, setStep] = useState<'info' | 'shipping' | 'payment' | 'success'>('info')
  const shipping = state.total >= 5000 ? 0 : 350

  const handleNext = () => {
    if (step === 'info') setStep('shipping')
    else if (step === 'shipping') setStep('payment')
    else if (step === 'payment') {
      clearCart()
      setStep('success')
    }
  }

  const steps = [
    { id: 'info', label: 'Information' },
    { id: 'shipping', label: 'Shipping' },
    { id: 'payment', label: 'Payment' },
  ]

  if (step === 'success') {
    return (
      <div className="pt-[120px] pb-24 px-6 md:px-16 min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-6">
            <Check size={28} className="text-white" strokeWidth={1.5} />
          </div>
          <h1 className="font-display text-4xl font-light mb-3">ยืนยันการสั่งซื้อแล้ว</h1>
          <p className="text-warm-gray text-sm font-light leading-relaxed mb-2">
           ขอบคุณสำหรับการสั่งซื้อของคุณ! อีเมลยืนยันได้ถูกส่งไปยังกล่องจดหมายของคุณแล้ว
          </p>
          <p className="text-warm-gray text-xs mb-8">Order #MW-{Math.floor(Math.random() * 90000 + 10000)}</p>
          <a href="/" className="btn-primary">ดูต่อ</a>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-[100px] pb-24 min-h-screen">
      <div className="px-6 md:px-16 py-8 border-b border-bone flex items-center justify-between">
        <span className="font-display text-xl tracking-[0.3em]"></span>
        
      </div>

      <div className="max-w-5xl mx-auto px-6 py-12 grid lg:grid-cols-5 gap-12">
        {/* Form */}
        <div className="lg:col-span-3">
          {/* Steps */}
          <div className="flex items-center gap-4 mb-10">
            {steps.map((s, i) => {
              const isActive = s.id === step
              const isDone = steps.findIndex(x => x.id === step) > i
              return (
                <div key={s.id} className="flex items-center gap-2">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs transition-all ${
                    isDone ? 'bg-gold text-white' :
                    isActive ? 'bg-charcoal text-cream' : 'bg-bone text-warm-gray'
                  }`}>
                    {isDone ? <Check size={12} /> : i + 1}
                  </div>
                  <span className={`text-xs tracking-wide ${isActive ? 'text-charcoal' : 'text-warm-gray'}`}>
                    {s.label}
                  </span>
                  {i < steps.length - 1 && <div className="w-8 h-px bg-bone mx-1" />}
                </div>
              )
            })}
          </div>

          {/* Step forms */}
          {step === 'info' && (
            <div className="space-y-4">
              <h2 className="font-display text-2xl font-light mb-6">ข้อมูลการติดต่อ</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs tracking-widest uppercase text-warm-gray block mb-2">ชื่อ</label>
                  <input type="text" className="input-base" placeholder="Alicia" />
                </div>
                <div>
                  <label className="text-xs tracking-widest uppercase text-warm-gray block mb-2">นามสกุล</label>
                  <input type="text" className="input-base" placeholder="Keys" />
                </div>
              </div>
              <div>
                <label className="text-xs tracking-widest uppercase text-warm-gray block mb-2">Email Address</label>
                <input type="email" className="input-base" placeholder="alicia@example.com" />
              </div>
              <div>
                <label className="text-xs tracking-widest uppercase text-warm-gray block mb-2">เบอร์โทร</label>
                <input type="tel" className="input-base" placeholder="+66 08x-xxx-xxxx" />
              </div>
            </div>
          )}

          {step === 'shipping' && (
            <div className="space-y-4">
              <h2 className="font-display text-2xl font-light mb-6">ที่อยู่จัดส่ง</h2>
              <div>
                <label className="text-xs tracking-widest uppercase text-warm-gray block mb-2">ที่อยู่</label>
                <input type="text" className="input-base" placeholder="123 Silom Road" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs tracking-widest uppercase text-warm-gray block mb-2">เมือง</label>
                  <input type="text" className="input-base" placeholder="Bangkok" />
                </div>
                <div>
                  <label className="text-xs tracking-widest uppercase text-warm-gray block mb-2">รหัสไปรษณีย์</label>
                  <input type="text" className="input-base" placeholder="10500" />
                </div>
              </div>
              <div>
                <label className="text-xs tracking-widest uppercase text-warm-gray block mb-2">ประเทศ</label>
                <select className="input-base">
                  <option>ไทย</option>
                  <option>สิงค์โปร</option>
                  <option>ญี่ปุ่น</option>
                </select>
              </div>
              <div className="pt-4 space-y-3">
                <h3 className="text-xs tracking-widest uppercase">วิธีจัดส่ง</h3>
                {[
                  { id: 'std', label: 'Standard Shipping', sub: '3–5 business days', price: state.total >= 5000 ? 0 : 350 },
                  { id: 'exp', label: 'Express Shipping', sub: '1–2 business days', price: 650 },
                ].map((opt) => (
                  <label key={opt.id} className="flex items-center justify-between p-4 border border-bone cursor-pointer hover:border-gold transition-colors has-[:checked]:border-charcoal">
                    <div className="flex items-center gap-3">
                      <input type="radio" name="shipping" defaultChecked={opt.id === 'std'} className="accent-charcoal" />
                      <div>
                        <p className="text-sm font-light">{opt.label}</p>
                        <p className="text-xs text-warm-gray">{opt.sub}</p>
                      </div>
                    </div>
                    <span className="text-sm">{opt.price === 0 ? 'Free' : formatPrice(opt.price)}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {step === 'payment' && (
            <div className="space-y-4">
              <h2 className="font-display text-2xl font-light mb-6">การชำระเงิน</h2>
              <div>
                <label className="text-xs tracking-widest uppercase text-warm-gray block mb-2">หมายเลขบัตร</label>
                <input type="text" className="input-base" placeholder="1234 5678 9012 3456" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs tracking-widest uppercase text-warm-gray block mb-2">หมดอายุ</label>
                  <input type="text" className="input-base" placeholder="MM / YY" />
                </div>
                <div>
                  <label className="text-xs tracking-widest uppercase text-warm-gray block mb-2">CVV</label>
                  <input type="text" className="input-base" placeholder="123" />
                </div>
              </div>
              <div>
                <label className="text-xs tracking-widest uppercase text-warm-gray block mb-2">ชื่อบนการ์ด</label>
                <input type="text" className="input-base" placeholder="Alicia Keys" />
              </div>
            </div>
          )}

          <button
            onClick={handleNext}
            className="btn-primary mt-8 w-full flex items-center justify-center gap-2"
          >
            {step === 'payment' ? 'Place Order' : 'Continue'}
          </button>
        </div>

        {/* Order summary sidebar */}
        <div className="lg:col-span-2">
          <div className="bg-bone p-6 sticky top-24">
            <h3 className="text-xs tracking-widest uppercase mb-6">สรุปการสั่งซื้อ</h3>
            <div className="space-y-4 mb-6">
              {state.items.map((item) => (
                <div key={item.product.id} className="flex gap-3">
                  <div className="relative w-14 h-18 flex-shrink-0 bg-white overflow-hidden">
                    <Image src={item.product.image} alt={item.product.name} fill className="object-cover" />
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-warm-gray text-white text-[0.6rem] flex items-center justify-center rounded-full">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-light leading-tight">{item.product.name}</p>
                    {item.size && <p className="text-[0.6rem] text-warm-gray">{item.size}</p>}
                  </div>
                  <span className="text-xs font-light whitespace-nowrap">{formatPrice(item.product.price * item.quantity)}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-bone/50 pt-4 space-y-2">
              <div className="flex justify-between text-xs font-light">
                <span className="text-warm-gray">ผลรวมย่อย</span>
                <span>{formatPrice(state.total)}</span>
              </div>
              <div className="flex justify-between text-xs font-light">
                <span className="text-warm-gray">การส่งสินค้า</span>
                <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
              </div>
              <div className="flex justify-between border-t border-bone/50 pt-2 mt-2">
                <span className="font-display text-base">ผลรวม</span>
                <span className="font-display text-xl">{formatPrice(state.total + shipping)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
