import Image from 'next/image'
import { MapPin, Clock, Phone, Mail, Users, BookOpen, Award, ExternalLink, Car, Train } from 'lucide-react'

export const metadata = {
  title: 'ศูนย์ส่งเสริมและพัฒนาอาชีพ',
  description: 'ข้อมูลการเดินทาง เวลาทำการ และบริการของศูนย์ส่งเสริมและพัฒนาอาชีพ',
}

const services = [
  {
    icon: BookOpen,
    title: 'ฝึกอบรมอาชีพ',
    desc: 'หลักสูตรระยะสั้น–ยาว ครอบคลุมทักษะงานหัตถกรรม งานช่าง และงานสร้างสรรค์ รับรองโดยกรมพัฒนาฝีมือแรงงาน',
  },
  {
    icon: Users,
    title: 'จัดหางานและจับคู่อาชีพ',
    desc: 'เชื่อมโยงผู้ผ่านการฝึกอบรมกับนายจ้างและชุมชนผู้ประกอบการ ทั่วประเทศ',
  },
  {
    icon: Award,
    title: 'รับรองมาตรฐานฝีมือ',
    desc: 'ทดสอบและออกใบรับรองมาตรฐานฝีมือแรงงานแห่งชาติ สาขางานหัตถกรรมและศิลปประยุกต์',
  },
]

const programs = [
  { name: 'ทอผ้าไหมและผ้าฝ้าย', duration: '3 เดือน', fee: 'ฟรี' },
  { name: 'งานจักสานและผลิตภัณฑ์ธรรมชาติ', duration: '2 เดือน', fee: 'ฟรี' },
  { name: 'เครื่องปั้นดินเผาและเซรามิก', duration: '3 เดือน', fee: '500 บาท' },
  { name: 'งานไม้แกะสลัก', duration: '4 เดือน', fee: '800 บาท' },
  { name: 'เย็บปักถักร้อย', duration: '1 เดือน', fee: 'ฟรี' },
  { name: 'ออกแบบผลิตภัณฑ์ชุมชน', duration: '2 เดือน', fee: '1,200 บาท' },
]

const openingHours = [
  { day: 'จันทร์ – ศุกร์', time: '08:30 – 16:30 น.' },
  { day: 'เสาร์', time: '09:00 – 15:00 น.' },
  { day: 'อาทิตย์ / นักขัตฤกษ์', time: 'ปิดทำการ' },
]

export default function CareerCenterVisitPage() {
  return (
    <div className="pt-[80px] bg-cream min-h-screen">

      {/* ── HERO ── */}
      <section className="relative h-[60vh] min-h-[420px] flex items-end overflow-hidden">
        <Image
          src="/image/7.jpg"
          alt="ศูนย์ส่งเสริมและพัฒนาอาชีพ"
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/40 to-transparent" />
        <div className="relative z-10 px-6 md:px-16 pb-14 max-w-3xl">
          <p className="text-[0.65rem] tracking-[0.35em] uppercase text-gold mb-3 animate-fade-up">
            เยี่ยมชมสถานที่
          </p>
          <h1 className="font-display text-4xl md:text-6xl font-light text-cream leading-tight animate-fade-up animate-delay-100">
            ศูนย์ส่งเสริม<br />
            <em className="text-gold-light">และพัฒนาอาชีพ</em>
          </h1>
          <p className="mt-4 text-cream/70 font-light text-sm leading-relaxed animate-fade-up animate-delay-200 max-w-xl">
            ศูนย์เรียนรู้และฝึกทักษะอาชีพด้านหัตถกรรมไทย สร้างโอกาสและรายได้ที่มั่นคงให้กับชุมชน
          </p>
        </div>
      </section>

      {/* ── INFO CARDS ── */}
      <section className="px-6 md:px-16 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Address */}
          <div className="bg-white p-8 border-t-2 border-gold hover:-translate-y-1 transition-transform duration-300">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-gold/10 flex items-center justify-center">
                <MapPin size={18} className="text-gold" strokeWidth={1.5} />
              </div>
              <h3 className="text-xs tracking-widest uppercase font-light">ที่ตั้ง</h3>
            </div>
            <p className="font-display text-xl font-light leading-relaxed text-charcoal mb-4">
              ศูนย์ส่งเสริมและ<br />พัฒนาอาชีพ
            </p>
            <p className="text-sm font-light text-warm-gray leading-relaxed">
              59/9 หมู่ 4 ต.ช้างใหญ่<br />
              อ.บางไทร จ.พระนครศรีอยุธยา<br />
              13290
            </p>
            <a
              href="https://maps.google.com/?q=ศูนย์ส่งเสริมและพัฒนาอาชีพ+อยุธยา"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-5 text-xs tracking-widest uppercase text-gold hover:text-charcoal transition-colors"
            >
              ดูแผนที่ <ExternalLink size={12} />
            </a>
          </div>

          {/* Hours */}
          <div className="bg-white p-8 border-t-2 border-gold hover:-translate-y-1 transition-transform duration-300">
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
          <div className="bg-white p-8 border-t-2 border-gold hover:-translate-y-1 transition-transform duration-300">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-gold/10 flex items-center justify-center">
                <Phone size={18} className="text-gold" strokeWidth={1.5} />
              </div>
              <h3 className="text-xs tracking-widest uppercase font-light">ติดต่อ</h3>
            </div>
            <div className="space-y-5">
              <div>
                <p className="text-[0.6rem] tracking-widest uppercase text-warm-gray mb-1">โทรศัพท์</p>
                <a href="tel:+6635367055" className="font-display text-xl font-light hover:text-gold transition-colors">
                  035-367-055
                </a>
              </div>
              <div>
                <p className="text-[0.6rem] tracking-widest uppercase text-warm-gray mb-1">อีเมล</p>
                <a href="mailto:career@sacit.or.th" className="text-sm font-light hover:text-gold transition-colors flex items-center gap-2">
                  <Mail size={13} strokeWidth={1.5} />
                  career@sacit.or.th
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

      {/* ── SERVICES ── */}
      <section className="px-6 md:px-16 py-10 pb-20 bg-bone">
        <div className="mb-12">
          <p className="section-tag mb-3">บริการของเรา</p>
          <h2 className="section-title">
            พัฒนาทักษะ<em>สร้างอาชีพที่ยั่งยืน</em>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((item) => {
            const Icon = item.icon
            return (
              <div key={item.title} className="bg-white p-8 group hover:-translate-y-1 transition-transform duration-300">
                <div className="w-12 h-12 bg-gold/10 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors">
                  <Icon size={22} className="text-gold" strokeWidth={1.5} />
                </div>
                <h3 className="font-display text-2xl font-light mb-3">{item.title}</h3>
                <p className="text-sm font-light text-warm-gray leading-relaxed">{item.desc}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* ── PROGRAMS ── */}
      <section className="px-6 md:px-16 py-20">
        <div className="mb-12">
          <p className="section-tag mb-3">หลักสูตรฝึกอบรม</p>
          <h2 className="section-title">
            โปรแกรมที่<em>เปิดรับสมัคร</em>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl">
          {programs.map((prog) => (
            <div key={prog.name} className="flex items-center justify-between p-5 border border-bone hover:border-gold transition-colors duration-300 group">
              <div>
                <h4 className="font-display text-lg font-light group-hover:text-gold transition-colors">{prog.name}</h4>
                <p className="text-xs text-warm-gray font-light mt-1">ระยะเวลา {prog.duration}</p>
              </div>
              <div className="text-right flex-shrink-0 ml-4">
                <span className={`text-xs tracking-widest uppercase px-3 py-1 font-light ${
                  prog.fee === 'ฟรี'
                    ? 'bg-gold/10 text-gold'
                    : 'bg-bone text-warm-gray'
                }`}>
                  {prog.fee}
                </span>
              </div>
            </div>
          ))}
        </div>

        <p className="text-xs text-warm-gray font-light mt-6">
          * หลักสูตรและค่าใช้จ่ายอาจเปลี่ยนแปลงตามรอบการฝึกอบรม กรุณาติดต่อสอบถามก่อนสมัคร
        </p>
      </section>

      {/* ── HOW TO GET THERE ── */}
      <section className="bg-charcoal text-cream py-20 px-6 md:px-16">
        <div className="mb-12">
          <p className="section-tag text-gold mb-3">การเดินทาง</p>
          <h2 className="font-display text-4xl font-light">เดินทางมาอย่างไร</h2>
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
                ระยะทางประมาณ 70 กม. ใช้เวลาประมาณ 1 ชั่วโมง มีที่จอดรถสำหรับผู้มาติดต่อฟรี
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
                ลงที่อำเภอบางไทร จากนั้นต่อรถสองแถวหรือแท็กซี่มายังศูนย์
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── MAP ── */}
      <section className="h-[420px] w-full">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3868.7!2d100.4889!3d14.2167!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zศูนย์ส่งเสริมและพัฒนาอาชีพ!5e0!3m2!1sth!2sth!4v1"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="แผนที่ศูนย์ส่งเสริมและพัฒนาอาชีพ"
        />
      </section>

    </div>
  )
}