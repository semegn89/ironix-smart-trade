import Image from 'next/image'
import Link from 'next/link'
import { Cpu, Zap, Filter, Shield, Bike, MessageSquare, ChevronRight, AlertCircle } from 'lucide-react'
import AnimateIn from '@/components/AnimateIn'

const categories = [
  {
    icon: Cpu,
    title: 'Engine & Technical Components',
    text: 'Parts and technical components required for vehicle maintenance and repair supply chains.',
    img: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=600&q=75',
  },
  {
    icon: Zap,
    title: 'Electrical & Lighting Components',
    text: 'Automotive electrical parts, lighting elements and related accessories for business clients.',
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=75',
  },
  {
    icon: Filter,
    title: 'Filters & Consumables',
    text: 'Filters, consumables and maintenance-related products for regular automotive service needs.',
    img: 'https://images.unsplash.com/photo-1609349093793-5e7b0e5eb33c?w=600&q=75',
  },
  {
    icon: Shield,
    title: 'Body & Exterior Accessories',
    text: 'Selected exterior accessories and vehicle-related components for commercial supply.',
    img: 'https://images.unsplash.com/photo-1562426509-5e462f550d9e?w=600&q=75',
  },
  {
    icon: Bike,
    title: 'Motorcycle Parts & Accessories',
    text: "Support for trade in motorcycle parts and accessories according to the company's authorized activity.",
    img: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&q=75',
  },
  {
    icon: MessageSquare,
    title: 'Custom B2B Requests',
    text: 'Clients may send specific product lists, quantities or technical requirements for review.',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=75',
  },
]

export default function ProductsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-40 pb-24 px-6 md:px-12 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=1920&q=80"
            alt="Automotive parts"
            fill
            className="object-cover opacity-10"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#020818]/95 to-[#020818]" />
        </div>
        <div className="absolute inset-0 z-[1] bg-grid-pattern opacity-20" />
        <div className="absolute bottom-0 left-1/3 w-96 h-64 bg-cyan-500/8 rounded-full blur-3xl z-[1]" />

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <AnimateIn>
            <p className="text-xs font-semibold tracking-[0.3em] text-blue-400 uppercase mb-4">Product Range</p>
            <h1 className="text-5xl md:text-6xl font-black text-white tracking-tight mb-6 leading-tight">
              Automotive Parts
              <br />
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                & Accessories
              </span>
            </h1>
            <p className="text-xl text-slate-400 leading-relaxed max-w-2xl mx-auto">
              A focused product direction for B2B automotive supply.
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Product categories */}
      <section className="py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat, i) => {
              const Icon = cat.icon
              return (
                <AnimateIn key={cat.title} delay={i * 0.08}>
                  <div className="glass-card-hover gradient-border overflow-hidden h-full group">
                    <div className="relative h-44 overflow-hidden">
                      <Image
                        src={cat.img}
                        alt={cat.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#020818]/40 to-[#020818]/90" />
                      <div className="absolute bottom-4 left-4">
                        <div className="w-9 h-9 rounded-lg bg-blue-500/25 border border-blue-500/30 flex items-center justify-center backdrop-blur-sm">
                          <Icon size={17} className="text-blue-400" />
                        </div>
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-base font-bold text-white mb-2">{cat.title}</h3>
                      <p className="text-slate-500 text-sm leading-relaxed">{cat.text}</p>
                    </div>
                  </div>
                </AnimateIn>
              )
            })}
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="pb-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <AnimateIn>
            <div className="glass-card border border-amber-500/15 bg-amber-500/5 px-7 py-5 flex gap-4 items-start rounded-xl">
              <AlertCircle size={18} className="text-amber-400 shrink-0 mt-0.5" />
              <p className="text-slate-400 text-sm leading-relaxed">
                Product availability depends on supplier stock, order volume and commercial terms.
                Final offers are provided after request review.
              </p>
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6 md:px-12 bg-[#030b1a]">
        <div className="max-w-3xl mx-auto text-center">
          <AnimateIn>
            <h2 className="text-3xl font-black text-white mb-5">Have a specific product list?</h2>
            <p className="text-slate-400 mb-8">
              Send us your requirements — quantities, specifications and target market — and we will
              review the availability.
            </p>
            <Link href="/contact" className="btn-primary px-9 py-4 text-base">
              Send Your Request
              <ChevronRight size={16} />
            </Link>
          </AnimateIn>
        </div>
      </section>
    </>
  )
}
