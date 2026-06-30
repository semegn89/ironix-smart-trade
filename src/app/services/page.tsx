import Image from 'next/image'
import Link from 'next/link'
import {
  Package,
  Car,
  Network,
  ClipboardList,
  FileText,
  Globe,
  ChevronRight,
} from 'lucide-react'
import AnimateIn from '@/components/AnimateIn'

const services = [
  {
    icon: Package,
    title: 'Wholesale Automotive Parts',
    text: 'Supply of motor vehicle parts and accessories for companies, distributors, workshops and trade clients.',
  },
  {
    icon: Car,
    title: 'Automotive Accessories Supply',
    text: 'Commercial supply of accessories and related automotive products for B2B buyers.',
  },
  {
    icon: Network,
    title: 'Supplier Coordination',
    text: 'Support in coordinating product availability, commercial terms and order details with suppliers and partners.',
  },
  {
    icon: ClipboardList,
    title: 'Order Processing',
    text: 'Structured handling of B2B purchase requests, product lists, quantities and delivery requirements.',
  },
  {
    icon: FileText,
    title: 'Trade Documentation Support',
    text: 'Preparation and coordination of basic commercial documentation related to orders, invoices and supply operations.',
  },
  {
    icon: Globe,
    title: 'EU Market Cooperation',
    text: 'Support for trade cooperation with clients and partners across Romania and the wider European market.',
  },
]

const clients = [
  'Auto parts distributors',
  'Vehicle service companies',
  'Repair workshops',
  'Fleet operators',
  'Trading companies',
  'Import / export partners',
  'B2B procurement teams',
]

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-40 pb-24 px-6 md:px-12 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1920&q=80"
            alt="Automotive services"
            fill
            className="object-cover opacity-8"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#020818]/95 to-[#020818]" />
        </div>
        <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl z-[1]" />
        <div className="absolute inset-0 z-[1] bg-grid-pattern opacity-20" />

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <AnimateIn>
            <p className="text-xs font-semibold tracking-[0.3em] text-blue-400 uppercase mb-4">What We Offer</p>
            <h1 className="text-5xl md:text-6xl font-black text-white tracking-tight mb-6 leading-tight">
              B2B Automotive
              <br />
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Trade Services
              </span>
            </h1>
            <p className="text-xl text-slate-400 leading-relaxed max-w-2xl mx-auto">
              Practical supply and trade support for companies working with automotive parts and
              accessories.
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Service cards */}
      <section className="py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => {
              const Icon = s.icon
              return (
                <AnimateIn key={s.title} delay={i * 0.07}>
                  <div className="glass-card-hover gradient-border p-8 h-full group">
                    <div className="w-12 h-12 rounded-xl bg-blue-500/15 border border-blue-500/20 flex items-center justify-center mb-6 group-hover:bg-blue-500/25 transition-colors">
                      <Icon size={22} className="text-blue-400" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-3 tracking-tight">{s.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">{s.text}</p>
                  </div>
                </AnimateIn>
              )
            })}
          </div>
        </div>
      </section>

      {/* Who we work with */}
      <section className="py-20 px-6 md:px-12 bg-[#030b1a]">
        <div className="max-w-7xl mx-auto">
          <AnimateIn>
            <div className="text-center mb-14">
              <p className="text-xs font-semibold tracking-[0.3em] text-blue-400 uppercase mb-3">Clients & Partners</p>
              <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">Who We Work With</h2>
            </div>
          </AnimateIn>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {clients.map((client, i) => (
              <AnimateIn key={client} delay={i * 0.06}>
                <div className="glass-card gradient-border px-5 py-5 hover:bg-white/[0.05] transition-all duration-200">
                  <div className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                    <span className="text-slate-300 text-sm font-medium">{client}</span>
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 md:px-12">
        <div className="max-w-3xl mx-auto text-center">
          <AnimateIn>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-5">
              Ready to discuss your requirements?
            </h2>
            <p className="text-slate-400 mb-8 text-lg">
              Send your product list and we will review availability and cooperation terms.
            </p>
            <Link href="/contact" className="btn-primary text-base px-9 py-4">
              Submit a Request
              <ChevronRight size={16} />
            </Link>
          </AnimateIn>
        </div>
      </section>
    </>
  )
}
