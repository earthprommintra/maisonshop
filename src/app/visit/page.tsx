import Image from 'next/image'
import Link from 'next/link'
import { MapPin, Clock, Phone, Mail, Train, Car, ChevronRight, ExternalLink } from 'lucide-react'

export const metadata = {
  title: 'สถาบันส่งเสริมศิลปหัตถกรรมไทย',
  description: 'ข้อมูลการเดินทาง เวลาทำการ และสิ่งที่น่าสนใจในสถาบันส่งเสริมศิลปหัตถกรรมไทย',
}

const highlights = [
  {
    title: 'ห้องแสดงผลงาน',
    desc: 'ชมผลงานหัตถกรรมไทยชั้นเยี่ยมจากช่างฝีมือทั่วประเทศ คัดสรรเป็นพิเศษในแต่ละฤดูกาล',
    img: '/image/5.jpg',
  },
  {
    title: 'ร้านจำหน่ายผลิตภัณฑ์',
    desc: 'เลือกซื้อผลิตภัณฑ์หัตถกรรมไทยแท้ มีใบรับรองคุณภาพจากสถาบัน',
    img: '/image/4.jpg',
  },
  {
    title: 'Workshop ทดลองทำ',
    desc: 'เรียนรู้กระบวนการสร้างงานหัตถกรรมจากช่างผู้เชี่ยวชาญ เปิดรับสมัครทุกวันเสาร์–อาทิตย์',
    img: '/image/6.jpg',
  },
]

const openingHours = [
  { day: 'จันทร์ – ศุกร์', time: '09:00 – 17:00 น.' },
  { day: 'เสาร์', time: '09:00 – 18:00 น.' },
  { day: 'อาทิตย์', time: '10:00 – 16:00 น.' },
  { day: 'วันหยุดนักขัตฤกษ์', time: 'ปิดทำการ' },
]

export default function VisitPage() {
  return (
    <div className="pt-[80px] bg-cream min-h-screen">

      {/* ── HERO ── */}
      <section className="relative h-[60vh] min-h-[420px] flex items-end overflow-hidden">
        <Image
          src="/image/3.jpg"
          alt="สถาบันส่งเสริมศิลปหัตถกรรมไทย"
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/30 to-transparent" />
        <div className="relative z-10 px-6 md:px-16 pb-14 max-w-3xl">
          <p className="text-[0.65rem] tracking-[0.35em] uppercase text-gold mb-3 animate-fade-up">
            ยินดีต้อนรับ
          </p>
          <h1 className="font-display text-4xl md:text-6xl font-light text-cream leading-tight animate-fade-up animate-delay-100">
            เยี่ยมชม<br />
            <em className="text-gold-light">สถาบันศิลปหัตถกรรมไทย</em>
          </h1>
          <p className="mt-4 text-cream/70 font-light text-sm leading-relaxed animate-fade-up animate-delay-200 max-w-xl">
            ศูนย์รวมภูมิปัญญาและงานหัตถกรรมไทยชั้นสูง เปิดให้เข้าชมตลอดทั้งปี
          </p>
        </div>
      </section>

      {/* ── INFO CARDS ── */}
      <section className="px-6 md:px-16 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Address */}
          <div className="bg-white p-8 border-t-2 border-gold group hover:-translate-y-1 transition-transform duration-300">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-gold/10 flex items-center justify-center">
                <MapPin size={18} className="text-gold" strokeWidth={1.5} />
              </div>
              <h3 className="text-xs tracking-widest uppercase font-light">ที่ตั้ง</h3>
            </div>
            <p className="font-display text-xl font-light leading-relaxed text-charcoal mb-4">
              สถาบันส่งเสริม<br />ศิลปหัตถกรรมไทย
            </p>
            <p className="text-sm font-light text-warm-gray leading-relaxed">
              59/9 หมู่ 4 ต.ช้างใหญ่<br />
              อ.บางไทร จ.พระนครศรีอยุธยา<br />
              13290
            </p>
            <a
              href="https://maps.google.com/?q=สถาบันส่งเสริมศิลปหัตถกรรมไทย"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-5 text-xs tracking-widest uppercase text-gold hover:text-charcoal transition-colors"
            >
              ดูแผนที่ <ExternalLink size={12} />
            </a>
          </div>

          {/* Hours */}
          <div className="bg-white p-8 border-t-2 border-gold group hover:-translate-y-1 transition-transform duration-300">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-gold/10 flex items-center justify-center">
                <Clock size={18} className="text-gold" strokeWidth={1.5} />
              </div>
              <h3 className="text-xs tracking-widest uppercase font-light">เวลาทำการ</h3>
            </div>
            <div className="space-y-3">
              {openingHours.map((item) => (
                <div key={item.day} className="flex justify-between items-center border-b border-bone pb-3 last:border-0 last:pb-0">
                  <span className="text-xs font-light text-warm-gray">{item.day}</span>
                  <span className={`text-xs font-light ${item.time === 'ปิดทำการ' ? 'text-red-400' : 'text-charcoal'}`}>
                    {item.time}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="bg-white p-8 border-t-2 border-gold group hover:-translate-y-1 transition-transform duration-300">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-gold/10 flex items-center justify-center">
                <Phone size={18} className="text-gold" strokeWidth={1.5} />
              </div>
              <h3 className="text-xs tracking-widest uppercase font-light">ติดต่อ</h3>
            </div>
            <div className="space-y-5">
              <div>
                <p className="text-[0.6rem] tracking-widest uppercase text-warm-gray mb-1">โทรศัพท์</p>
                <a href="tel:+6635367054" className="font-display text-xl font-light hover:text-gold transition-colors">
                  035-367-054
                </a>
              </div>
              <div>
                <p className="text-[0.6rem] tracking-widest uppercase text-warm-gray mb-1">อีเมล</p>
                <a href="mailto:info@sacit.or.th" className="text-sm font-light hover:text-gold transition-colors flex items-center gap-2">
                  <Mail size={13} strokeWidth={1.5} />
                  info@sacit.or.th
                </a>
              </div>
              <div>
                <p className="text-[0.6rem] tracking-widest uppercase text-warm-gray mb-1">เว็บไซต์</p>
                <a
                  href="https://www.sacit.or.th"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-light hover:text-gold transition-colors flex items-center gap-2"
                >
                  <ExternalLink size={13} strokeWidth={1.5} />
                  www.sacit.or.th
                </a>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ── HIGHLIGHTS ── */}
      <section className="px-6 md:px-16 py-10 pb-20">
        <div className="mb-12">
          <p className="section-tag mb-3">สิ่งที่น่าสนใจ</p>
          <h2 className="section-title">
            สัมผัสประสบการณ์<em>ที่ไม่เหมือนใคร</em>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {highlights.map((item) => (
            <div key={item.title} className="group">
              <div className="relative aspect-[4/3] overflow-hidden mb-5 bg-bone">
                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <h3 className="font-display text-2xl font-light mb-2">{item.title}</h3>
              <p className="text-sm font-light text-warm-gray leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── HOW TO GET THERE ── */}
      <section className="bg-charcoal text-cream py-20 px-6 md:px-16">
        <div className="mb-12">
          <p className="section-tag text-gold mb-3">การเดินทาง</p>
          <h2 className="font-display text-4xl font-light">
            เดินทางมาอย่างไร
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-4xl">

          <div className="flex gap-5">
            <div className="w-12 h-12 border border-gold/40 flex items-center justify-center flex-shrink-0 mt-1">
              <Car size={20} strokeWidth={1.5} className="text-gold" />
            </div>
            <div>
              <h3 className="font-display text-xl font-light mb-3">รถยนต์ส่วนตัว</h3>
              <p className="text-sm font-light text-cream/60 leading-relaxed">
                จากกรุงเทพฯ ใช้ทางหลวงหมายเลข 32 (ถนนสายเอเชีย) มุ่งหน้าพระนครศรีอยุธยา
                ระยะทางประมาณ 70 กม. ใช้เวลาประมาณ 1 ชั่วโมง มีที่จอดรถสำหรับผู้เยี่ยมชมฟรี
              </p>
            </div>
          </div>

          <div className="flex gap-5">
            <div className="w-12 h-12 border border-gold/40 flex items-center justify-center flex-shrink-0 mt-1">
              <Train size={20} strokeWidth={1.5} className="text-gold" />
            </div>
            <div>
              <h3 className="font-display text-xl font-light mb-3">รถโดยสารสาธารณะ</h3>
              <p className="text-sm font-light text-cream/60 leading-relaxed">
                นั่งรถไฟจากสถานีหัวลำโพงหรืออยุธยา หรือรถโดยสารจากหมอชิต
                ลงที่อำเภอบางไทร จากนั้นต่อรถสองแถวหรือแท็กซี่มายังสถาบัน
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* ── MAP EMBED ── */}
      <section className="h-[420px] w-full relative bg-bone">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3868.7!2d100.4889!3d14.2167!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zสถาบันส่งเสริมศิลปหัตถกรรมไทย!5e0!3m2!1sth!2sth!4v1"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="แผนที่สถาบันส่งเสริมศิลปหัตถกรรมไทย"
        />
      </section>

    </div>
  )
}