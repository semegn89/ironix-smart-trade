import Image from 'next/image'
import Link from 'next/link'
import { ChevronRight, Shield, Package, Users, Globe, ArrowRight } from 'lucide-react'
import AnimateIn from '@/components/AnimateIn'

const trustCards = [
  {
    icon: Shield,
    title: 'Romanian Registered Company',
    text: 'IRONIX SMART TRADE S.R.L. operates as a Romanian limited liability company.',
  },
  {
    icon: Package,
    title: 'Automotive Parts Focus',
    text: 'Specialized in wholesale trade of vehicle parts and accessories.',
  },
  {
    icon: Users,
    title: 'B2B Supply Model',
    text: 'Built for companies, workshops, distributors and trade partners.',
  },
  {
    icon: Globe,
    title: 'European Business Approach',
    text: 'Structured communication, documentation and transparent cooperation.',
  },
]

const serviceCards = [
  {
    title: 'Automotive Parts Wholesale',
    text: 'Supply of vehicle parts and accessories for business clients.',
    href: '/services',
  },
  {
    title: 'Trade & Sourcing Support',
    text: 'Assistance with supplier coordination and product availability.',
    href: '/services',
  },
  {
    title: 'B2B Order Handling',
    text: 'Structured order processing for companies and trade partners.',
    href: '/services',
  },
]

export default function HomePage() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=1920&q=80"
            alt="Automotive warehouse"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#020818] via-[#020818]/85 to-[#020818]/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#020818] via-transparent to-[#020818]/40" />
        </div>

        {/* Grid overlay */}
        <div className="absolute inset-0 z-[1] bg-grid-pattern opacity-30" />

        {/* Glow orbs */}
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl z-[1]" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-cyan-500/8 rounded-full blur-3xl z-[1]" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 pt-32 pb-20 w-full">
          <div className="max-w-3xl">
            {/* Badge */}
            <AnimateIn delay={0.1}>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-300 text-xs font-semibold tracking-widest uppercase mb-8">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                Romania-based B2B Automotive Trade Company
              </div>
            </AnimateIn>

            <AnimateIn delay={0.2}>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-white leading-[1.05] mb-6">
                Reliable{' '}
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Automotive
                </span>
                <br />
                Parts Supply
                <br />
                for B2B Clients
              </h1>
            </AnimateIn>

            <AnimateIn delay={0.3}>
              <p className="text-lg md:text-xl text-slate-400 leading-relaxed mb-10 max-w-2xl">
                IRONIX SMART TRADE S.R.L. supports companies with wholesale automotive parts,
                accessories and trade solutions across Romania and the European market.
              </p>
            </AnimateIn>

            <AnimateIn delay={0.4}>
              <div className="flex flex-wrap gap-4">
                <Link href="/contact" className="btn-primary text-base px-8 py-4">
                  Request a Quote
                  <ChevronRight size={16} />
                </Link>
                <Link href="/services" className="btn-secondary text-base px-8 py-4">
                  View Services
                </Link>
              </div>
            </AnimateIn>

            {/* Three bullets */}
            <AnimateIn delay={0.5}>
              <div className="flex flex-wrap gap-6 mt-12 pt-10 border-t border-white/[0.07]">
                {[
                  'Wholesale automotive parts',
                  'EU-focused trade operations',
                  'Clear B2B cooperation model',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                    <span className="text-sm text-slate-400 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </AnimateIn>
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#020818] to-transparent z-[2]" />
      </section>

      {/* ── TRUST INDICATORS ── */}
      <section className="py-24 px-6 md:px-12 bg-[#020818]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {trustCards.map((card, i) => {
              const Icon = card.icon
              return (
                <AnimateIn key={card.title} delay={i * 0.08}>
                  <div className="glass-card p-7 h-full gradient-border hover:bg-white/[0.05] transition-all duration-300 group">
                    <div className="w-11 h-11 rounded-xl bg-blue-500/15 border border-blue-500/20 flex items-center justify-center mb-5 group-hover:bg-blue-500/20 transition-colors">
                      <Icon size={20} className="text-blue-400" />
                    </div>
                    <h3 className="text-sm font-bold text-white mb-3 tracking-wide">{card.title}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed">{card.text}</p>
                  </div>
                </AnimateIn>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── ABOUT PREVIEW ── */}
      <section className="py-24 px-6 md:px-12 relative overflow-hidden">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-80 bg-blue-600/5 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <AnimateIn direction="left">
            <div>
              <p className="text-xs font-semibold tracking-[0.3em] text-blue-400 uppercase mb-4">About the Company</p>
              <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-6 leading-tight">
                Built for Reliable
                <br />
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Automotive Trade
                </span>
              </h2>
              <p className="text-slate-400 leading-relaxed mb-8 text-lg">
                IRONIX SMART TRADE S.R.L. is focused on wholesale automotive parts and accessories,
                supporting business clients with sourcing, supply coordination and commercial trade
                operations. The company works with a practical B2B model designed for long-term
                cooperation.
              </p>
              <Link href="/about" className="btn-primary">
                Learn More
                <ArrowRight size={16} />
              </Link>
            </div>
          </AnimateIn>

          <AnimateIn direction="right">
            <div className="relative h-72 lg:h-96 rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=900&q=80"
                alt="Automotive parts warehouse"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#020818]/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="glass-card px-5 py-4">
                  <p className="text-white font-semibold text-sm">IRONIX SMART TRADE S.R.L.</p>
                  <p className="text-slate-400 text-xs mt-1">CUI: 54264923 · București, Romania</p>
                </div>
              </div>
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* ── SERVICES PREVIEW ── */}
      <section className="py-24 px-6 md:px-12 bg-[#030b1a]">
        <div className="max-w-7xl mx-auto">
          <AnimateIn>
            <div className="text-center mb-14">
              <p className="text-xs font-semibold tracking-[0.3em] text-blue-400 uppercase mb-3">What We Do</p>
              <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">B2B Trade Services</h2>
            </div>
          </AnimateIn>
          <div className="grid md:grid-cols-3 gap-6">
            {serviceCards.map((card, i) => (
              <AnimateIn key={card.title} delay={i * 0.1}>
                <Link href={card.href} className="block glass-card-hover p-8 h-full gradient-border group">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600/30 to-cyan-500/20 mb-6 flex items-center justify-center">
                    <span className="text-blue-400 font-black text-lg">{i + 1}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-3">{card.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-6">{card.text}</p>
                  <div className="flex items-center gap-2 text-blue-400 text-sm font-semibold group-hover:gap-3 transition-all">
                    Learn more <ArrowRight size={14} />
                  </div>
                </Link>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative py-28 px-6 md:px-12 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1624461478419-c30fac734ced?w=1920&q=80"
            alt="Automotive logistics"
            fill
            className="object-cover opacity-15"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#020818] via-[#071535]/90 to-[#020818]" />
        </div>
        <div className="absolute inset-0 z-[1] bg-grid-pattern opacity-20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1/2 h-64 bg-blue-600/10 rounded-full blur-3xl z-[1]" />

        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <AnimateIn>
            <p className="text-xs font-semibold tracking-[0.3em] text-blue-400 uppercase mb-4">
              Start Cooperation
            </p>
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-6">
              Looking for a reliable{' '}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                automotive parts
              </span>{' '}
              supplier?
            </h2>
            <p className="text-lg text-slate-400 mb-10 leading-relaxed">
              Send your request and our team will review the required parts, quantities and
              cooperation format.
            </p>
            <Link href="/contact" className="btn-primary text-base px-10 py-4">
              Contact IRONIX
              <ChevronRight size={16} />
            </Link>
          </AnimateIn>
        </div>
      </section>
    </>
  )
}
